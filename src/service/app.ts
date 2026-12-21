// The service's routes and what they do. `createApp` takes everything outside the process (the host, the disk,
// Linear) as arguments, so tests drive it with fakes. The service never writes to Linear, and never posts a
// comment: a draft is posted by a click in a frame.
import {
  MENTIONS_RESOLVE_PATH, MENTIONS_SEARCH_PATH, readSessionEventRequest, SESSION_EVENTS_PATH,
  type GuestSessionEventRequest, type MentionsResolveRequest, type MentionsSearchRequest, type ServiceHost,
} from '@openchamber/sdk';
import type { Choices } from './choices.ts';
import { finishChoice, postPlanChoice } from '../shared/folder-settings.ts';
import { CLAIM_STALE_MS, parseExtraIssues, parsePlanExtras, type ExtrasState } from '../shared/plan-extras.ts';
import { parseWorkflowAssessment, type WorkflowAssessment } from '../shared/workflow-fit.ts';
import { issueOfBranch, readBranch, resolveMapped, trimDir, type ReadText } from './directories.ts';
import { buildDraft, handoffId, HANDOFFS_MAX, linearIssuesOf, looksLikePlan, PLANS_KEPT, upsertDraft, upsertHandoff, withoutBlocks } from './events.ts';
import { handoffPrompt, leadBuildPrompt, leadPlanPrompt, PLAN_LIMIT, planPrompt, reviewChoice, sessionChoice, coordinationPrompt, syncPlansPrompt, type CoordinatorChild, type CoordinatorMode } from './handoff.ts';
import { buildInstructions } from './instructions.ts';
import { fetchBranchIssue, fetchDocText, fetchIssueText, fetchProjectText, refreshFromLinear, searchMentionIssues, type Gql } from './linear-node.ts';
import { docMarkdown, issueMarkdown, keyOf, locate, locateIssue, mentionRows, projectMarkdown } from './mentions.ts';
import { knownTeamKeys, mergePush, mergeRecent, readConfig, readPush, touchesRecent } from './snapshot.ts';
import type { Store } from './store.ts';
import type { BuildSession, Config, Draft, Handoff, MappingConfig, RecentIssues, SnapIssue, SnapshotStore, TitledWorktree } from './types.ts';
import type { TitleResult, TitleWorktree } from './worktree-title.ts';

export type Reply = { status?: number; body: unknown; after?: () => void };

export type Deps = {
  host: Pick<ServiceHost, 'setInstructions' | 'readSettings' | 'sessions' | 'notify'>;
  store: Store;
  read: ReadText;
  now: () => number;
  /** Linear with a personal API key. */
  gqlFor: (key: string) => Gql;
  /** The agents and models OpenCode offers, for Settings. */
  choices?: (directory: string | null) => Choices;
  /** Writes a worktree's title into git config, which the sidebar shows. Absent in tests and older hosts. */
  titleWorktree?: TitleWorktree;
  /** Reads a repository's remote for a project whose folder is not open. Absent in tests. */
  readRemote?: (directory: string) => Promise<string | null>;
  /** Whether a repository already has a local branch, so a new worktree on that name would be refused. */
  branchExists?: (directory: string, branch: string) => Promise<boolean>;
  log?: (line: string) => void;
};

const INSTRUCTIONS_STALE_MS = 5 * 60_000;
const CACHE_STALE_MS = 10 * 60_000;
const KEY_TTL_MS = 60_000;
/** The host gives an `@` search two seconds; Linear gets this much of it, and the cache answers the rest. */
const LIVE_SEARCH_MS = 1_200;
const SEEN_MAX = 50;
/** Worktree titles remembered for later renames; one per issue. */
const TITLES_MAX = 200;
const DEBUG_FLAG = 'debug-events';
export const NOT_A_PLAN = 'The last reply in that session is not a plan. Ask the session to repeat the final plan in full, then try again.';
const IDENTIFIER = /^[A-Za-z][A-Za-z0-9]{0,6}-\d{1,9}$/;

/** `plans` keeps the latest reply of each planning session that read like a plan, for when a later chat message is the last reply. */
type Handoffs = {
  pending: Handoff[];
  builds: Record<string, BuildSession>;
  plans?: Record<string, { text: string; at: number }>;
  /** The estimate and split-out issues of each planning session, by session id, and how far a frame got writing them. */
  extras?: Record<string, ExtrasState>;
  /** The checked execution recommendation of each planning session. */
  workflow?: Record<string, WorkflowAssessment>;
};

/** One adopted child session a coordinator follows. */
type CoordinatorWatch = { coordinator: string; identifier: string; parent: string; directory: string; at: number };
const WATCH_MAX = 100;
const WATCH_TTL_MS = 14 * 24 * 60 * 60_000;

const EXTRAS_KEPT = 40;
const EXTRAS_SHOWN_MS = 14 * 24 * 60 * 60_000;

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value);
const parse = (raw: string): Record<string, unknown> => {
  try {
    const value: unknown = raw ? JSON.parse(raw) : {};
    return isObject(value) ? value : {};
  } catch {
    return {};
  }
};
const fail = (error: string, status = 200): Reply => ({ status, body: { ok: false, error } });
const message = (error: unknown): string => (error instanceof Error ? error.message : String(error)).slice(0, 300);

export const createApp = (deps: Deps) => {
  const { host, store, read, now } = deps;
  const log = deps.log ?? (() => undefined);

  let config = store.load<Config>('config.json', { directories: {} });
  let snapshots = store.load<SnapshotStore>('snapshot.json', {});
  let recent = store.load<RecentIssues | null>('issues.json', null);
  let drafts = store.load<{ drafts: Draft[] }>('drafts.json', { drafts: [] }).drafts;
  let handoffs = store.load<Handoffs>('handoffs.json', { pending: [], builds: {} });
  /** Worktree directories seen in events, to the mapped folder they belong to. They get their own instructions. */
  let worktrees = store.load<Record<string, { mapped: string; at: number }>>('worktrees.json', {});
  /** The worktree titles this service wrote, by issue identifier, so an issue rename can rewrite them. */
  let titles = store.load<Record<string, TitledWorktree>>('titles.json', {});
  /** Adopted child sessions a coordinator owns: when one finishes a turn, the coordinator is woken to report it. */
  let watches = store.load<Record<string, CoordinatorWatch>>('coordinators.json', {});
  const refreshed = new Map<string, number>();
  /** The last text sent for a directory, so an unchanged text is not sent again. */
  const texts = new Map<string, string>();
  const branchIssues = new Map<string, SnapIssue>();
  const seenEvents: string[] = [];
  const starting = new Set<string>();
  let key: { value: string | null; at: number } | null = null;

  const mapped = () => Object.keys(config.directories);
  const mappedFor = (directory: string | null | undefined) => resolveMapped(directory, mapped(), read);

  const saveConfig = () => store.save('config.json', config);
  const saveSnapshots = () => store.save('snapshot.json', snapshots);
  const saveRecent = () => store.save('issues.json', recent);
  const saveDrafts = () => store.save('drafts.json', { drafts });
  const saveHandoffs = () => store.save('handoffs.json', handoffs);
  const saveWorktrees = () => store.save('worktrees.json', worktrees);
  const saveTitles = () => store.save('titles.json', titles);
  const saveWatches = () => store.save('coordinators.json', watches);

  /**
   * Writes the issue's title onto the worktree checked out at `directory`: that title is the name the sidebar
   * shows for a worktree. Keeps what it wrote, so a later Linear title change can rewrite it, and forgets the
   * worktree once a person's own title is there instead.
   */
  const titleWorktreeAt = async (directory: string, identifier: string, title: string, sessionId?: string | null, force = false): Promise<TitleResult | null> => {
    const write = deps.titleWorktree;
    if (!write || !title.trim()) return null;
    let result: TitleResult;
    try {
      result = await write(directory, { identifier, title: title.trim(), ...(sessionId ? { sessionId } : {}), ...(force ? { force: true } : {}) });
    } catch (error) {
      log(`worktree title failed for ${identifier}: ${message(error)}`);
      return null;
    }
    if (result.changed) {
      titles[identifier] = { identifier, directory: trimDir(directory), mapped: mappedFor(directory) ?? '', title: title.trim(), at: now(), ...(sessionId ? { sessionId } : {}) };
      const entries = Object.entries(titles);
      if (entries.length > TITLES_MAX) titles = Object.fromEntries(entries.sort((a, b) => b[1].at - a[1].at).slice(0, TITLES_MAX));
      saveTitles();
    } else if (result.reason === 'manual' || result.reason === 'detached' || result.reason === 'missing') {
      if (titles[identifier]) { delete titles[identifier]; saveTitles(); }
    }
    return result;
  };

  /**
   * Where to write an issue's title when the caller knows only the issue: a worktree this service titled
   * before, one seen in a session, or the folder's own checkout, each only while its branch carries the
   * identifier, so a reused branch or folder is never renamed for the wrong issue.
   */
  const titledDirectory = (identifier: string): string | null => {
    const candidates = [titles[identifier]?.directory, ...Object.keys(worktrees), ...mapped()].filter((dir): dir is string => Boolean(dir));
    for (const dir of candidates) if (issueOfBranch(readBranch(dir, read)) === identifier) return dir;
    return null;
  };

  /** Keeps the worktree titles this service wrote in step with the issue titles in one folder's snapshot. */
  const syncTitles = async (folder: string): Promise<void> => {
    const snapshot = snapshots[folder];
    if (!snapshot || Object.keys(titles).length === 0) return;
    const issues = [snapshot.branchIssue, ...(snapshot.myIssues ?? [])];
    for (const [identifier, titled] of Object.entries(titles)) {
      if (titled.mapped !== folder) continue;
      const issue = issues.find((i) => i?.identifier === identifier);
      if (!issue?.title || issue.title === titled.title) continue;
      await titleWorktreeAt(titled.directory, identifier, issue.title, titled.sessionId);
    }
  };

  /** The personal API key, read from the host at most once a minute. A missing key is the normal case. */
  const apiKey = async (): Promise<string | null> => {
    if (key && now() - key.at < KEY_TTL_MS) return key.value;
    try {
      const value = (await host.readSettings())['api-key']?.trim() || null;
      key = { value, at: now() };
    } catch {
      key = { value: null, at: now() };
    }
    return key.value;
  };
  /** For the `@` search, which has two seconds: whatever was last read, and a read in the background. */
  const peekKey = (): string | null => {
    if (!key || now() - key.at >= KEY_TTL_MS) void apiKey();
    return key?.value ?? null;
  };

  const refreshCache = async (folder: string, branch: string | null): Promise<void> => {
    const value = await apiKey();
    const mapping = config.directories[folder];
    if (!value || !mapping) return;
    try {
      snapshots[folder] = await refreshFromLinear(deps.gqlFor(value), mapping, branch, now());
      saveSnapshots();
    } catch (error) {
      log(`cache refresh failed for ${folder}: ${message(error)}`);
    }
  };

  const branchIssueFor = async (folder: string, branch: string | null): Promise<SnapIssue | null> => {
    const identifier = issueOfBranch(branch);
    if (!identifier) return null;
    const snapshot = snapshots[folder];
    const keys = knownTeamKeys(snapshot);
    const prefix = identifier.split('-')[0]!;
    if (!keys.includes(prefix)) return null;
    const known = [snapshot?.branchIssue, ...(snapshot?.myIssues ?? [])].find((i) => i?.identifier === identifier) ?? branchIssues.get(identifier);
    if (known) return known;
    const value = await apiKey();
    if (value) {
      try {
        const found = await fetchBranchIssue(deps.gqlFor(value), identifier);
        if (found) {
          branchIssues.set(identifier, found);
          return found;
        }
      } catch (error) {
        log(`branch issue ${identifier} failed: ${message(error)}`);
      }
    }
    return { identifier, title: '', state: '' };
  };

  /** Sets the agent text for one directory of a mapped folder (the folder itself, or a worktree of it). */
  const setText = async (directory: string, folder: string): Promise<void> => {
    const mapping = config.directories[folder];
    if (!mapping) return;
    const snapshot = snapshots[folder];
    const branch = readBranch(directory, read);
    const branchIssue = await branchIssueFor(folder, branch);
    const text = buildInstructions({
      projects: (snapshot?.projects ?? [])
        .filter((p) => mapping.linearProjectIds.includes(p.id))
        .slice(0, 3)
        .map((p) => ({ name: p.name, url: p.url })),
      teamKeys: (snapshot?.teams ?? []).map((t) => t.key),
      branchIssue,
      mine: snapshot?.myIssues ?? [],
    });
    refreshed.set(directory, now());
    if (texts.get(directory) === text) return;
    try {
      await host.setInstructions(directory, text);
      texts.set(directory, text);
    } catch (error) {
      log(`setInstructions failed for ${directory}: ${message(error)}`);
    }
  };

  const clearText = async (directory: string): Promise<void> => {
    try {
      await host.setInstructions(directory, '');
    } catch (error) {
      log(`clearing instructions failed for ${directory}: ${message(error)}`);
    }
    refreshed.delete(directory);
    texts.delete(directory);
  };

  const refreshFolder = async (folder: string, fetchFresh: boolean): Promise<void> => {
    if (fetchFresh) {
      await refreshCache(folder, readBranch(folder, read));
      await syncTitles(folder).catch((error) => log(`worktree title sync failed for ${folder}: ${message(error)}`));
    }
    await setText(folder, folder);
    for (const [dir, info] of Object.entries(worktrees)) if (info.mapped === folder) await setText(dir, folder);
  };

  const rememberWorktree = (directory: string, folder: string) => {
    if (trimDir(directory) === trimDir(folder) || worktrees[directory]) return;
    worktrees[directory] = { mapped: folder, at: now() };
    const entries = Object.entries(worktrees);
    if (entries.length > SEEN_MAX) worktrees = Object.fromEntries(entries.sort((a, b) => b[1].at - a[1].at).slice(0, SEEN_MAX));
    saveWorktrees();
  };

  /** Service start: every mapped folder gets its text, with fresh data when a key is set. */
  const start = async (): Promise<void> => {
    for (const folder of mapped()) {
      try {
        await refreshFolder(folder, true);
      } catch (error) {
        log(`start refresh failed for ${folder}: ${message(error)}`);
      }
    }
  };

  const putConfig = async (raw: string): Promise<Reply> => {
    const next = readConfig(parse(raw));
    if (!next) return fail('Expected { directories: { <folder>: <mapping> } }.', 400);
    const before = config;
    config = next;
    saveConfig();
    const removed = Object.keys(before.directories).filter((d) => !next.directories[d]);
    const changed = Object.keys(next.directories).filter((d) => JSON.stringify(before.directories[d]) !== JSON.stringify(next.directories[d]));
    return {
      body: { hasKey: Boolean(await apiKey()), directories: config.directories },
      after: () => {
        void (async () => {
          for (const folder of removed) {
            await clearText(folder);
            for (const [dir, info] of Object.entries(worktrees)) {
              if (info.mapped !== folder) continue;
              await clearText(dir);
              delete worktrees[dir];
            }
            delete snapshots[folder];
          }
          if (removed.length) { saveWorktrees(); saveSnapshots(); }
          for (const folder of changed) await refreshFolder(folder, true);
        })().catch((error) => log(`config refresh failed: ${message(error)}`));
      },
    };
  };

  const postSnapshot = async (raw: string): Promise<Reply> => {
    const push = readPush(parse(raw));
    if (!push) return fail('Expected a snapshot with a directory.', 400);
    // Opened and assigned issues serve the `@` menu in every folder, mapped or not.
    if (touchesRecent(push)) {
      recent = mergeRecent(recent ?? undefined, push, now());
      saveRecent();
    }
    const folder = mappedFor(push.directory);
    if (!folder) return { body: { ok: true, mapped: false } };
    snapshots[folder] = mergePush(snapshots[folder], push, now());
    saveSnapshots();
    if (trimDir(push.directory) !== trimDir(folder)) rememberWorktree(push.directory, folder);
    try {
      await syncTitles(folder);
    } catch (error) {
      log(`worktree title sync failed for ${folder}: ${message(error)}`);
    }
    try {
      await setText(folder, folder);
      if (trimDir(push.directory) !== trimDir(folder)) await setText(push.directory, folder);
    } catch (error) {
      log(`snapshot refresh failed: ${message(error)}`);
    }
    return { body: { ok: true, mapped: true } };
  };

  /** The git remote of a project directory, so a project need not be open for its repository to be known. */
  const postRepoRemote = async (raw: string): Promise<Reply> => {
    const body = parse(raw);
    const directory = typeof body.directory === 'string' ? body.directory.trim() : '';
    if (!directory.startsWith('/')) return fail('Expected { directory }.', 400);
    if (!deps.readRemote) return fail('This service cannot read git remotes.', 501);
    try {
      const url = await deps.readRemote(directory);
      return { body: { ok: true, url } };
    } catch (error) {
      log(`remote read failed for ${directory}: ${message(error)}`);
      return { body: { ok: true, url: null } };
    }
  };

  /** Whether the repository at `directory` already has a local branch named `branch`. */
  const postBranchExists = async (raw: string): Promise<Reply> => {
    const body = parse(raw);
    const directory = typeof body.directory === 'string' ? body.directory.trim() : '';
    const branch = typeof body.branch === 'string' ? body.branch.trim().slice(0, 200) : '';
    if (!directory.startsWith('/') || !branch) return fail('Expected { directory, branch }.', 400);
    if (!deps.branchExists) return fail('This service cannot read git branches.', 501);
    try {
      return { body: { ok: true, exists: await deps.branchExists(directory, branch) } };
    } catch {
      return { body: { ok: true, exists: false } };
    }
  };

  // ---- worktree titles

  /** Names an issue's worktree after it: `directory` when a frame has it, else the worktree its branch is in. */
  const postWorktreeTitle = async (raw: string): Promise<Reply> => {
    const body = parse(raw);
    const identifier = typeof body.identifier === 'string' ? body.identifier.trim().toUpperCase() : '';
    if (!IDENTIFIER.test(identifier)) return fail('Expected { identifier, title }.', 400);
    const title = typeof body.title === 'string' ? body.title.trim().slice(0, 200) : '';
    if (!title) return fail('Expected { identifier, title }.', 400);
    const sessionId = typeof body.sessionId === 'string' && body.sessionId.trim() ? body.sessionId.trim().slice(0, 120) : null;
    const known = typeof body.directory === 'string' && body.directory.startsWith('/') ? trimDir(body.directory) : null;
    const directory = known ?? titledDirectory(identifier);
    if (!directory) return fail(`No worktree is checked out on a ${identifier} branch.`, 404);
    const result = await titleWorktreeAt(directory, identifier, title, sessionId, body.force === true);
    if (!result) return fail('This service cannot name worktrees.', 501);
    return { body: { ok: true, directory, ...result } };
  };

  // ---- drafts

  const draftsFor = (directory: string | null): Draft[] => {
    if (!directory) return drafts;
    const folder = mappedFor(directory);
    return folder ? drafts.filter((d) => d.directory === folder) : [];
  };

  const postDraft = (raw: string): Reply => {
    const body = parse(raw);
    const id = typeof body.id === 'string' ? body.id : '';
    if (!id || (body.action !== 'posted' && body.action !== 'discard')) return fail("Expected { id, action: 'posted' | 'discard' }.", 400);
    const before = drafts.length;
    drafts = drafts.filter((d) => d.id !== id);
    if (drafts.length !== before) saveDrafts();
    return { body: { ok: true, removed: drafts.length !== before } };
  };

  // ---- handoffs

  const withSetting = (list: Handoff[]): Handoff[] => list.map((h) => ({ ...h, postPlan: postPlanChoice(config.directories[h.directory], config.defaults) }));

  const handoffsFor = (directory: string | null): Handoff[] => {
    if (!directory) return withSetting(handoffs.pending);
    const folder = mappedFor(directory);
    return folder ? withSetting(handoffs.pending.filter((h) => h.directory === folder)) : [];
  };

  const postHandoffs = (raw: string): Reply => {
    const body = parse(raw);
    if (typeof body.action === 'string' && body.action.endsWith('-extras') || body.action === 'extras-done' || body.action === 'extras-failed') return postExtras(body);
    const id = typeof body.id === 'string' ? body.id : '';
    if (!id || body.action !== 'dismiss') return fail("Expected { id, action: 'dismiss' }.", 400);
    const before = handoffs.pending.length;
    handoffs.pending = handoffs.pending.filter((h) => h.id !== id);
    if (handoffs.pending.length !== before) saveHandoffs();
    return { body: { ok: true } };
  };

  // ---- plan extras: written to Linear by a frame, once per planning session

  const extrasFor = (directory: string | null): ExtrasState[] => {
    const folder = directory ? mappedFor(directory) : null;
    if (directory && !folder) return [];
    return Object.values(handoffs.extras ?? {})
      .filter((x) => (!folder || x.directory === folder) && now() - x.at < EXTRAS_SHOWN_MS)
      .sort((a, b) => b.at - a.at)
      .slice(0, 20);
  };

  const keepExtras = (state: ExtrasState) => {
    const all = { ...(handoffs.extras ?? {}), [state.sessionId]: state };
    handoffs.extras = Object.fromEntries(Object.entries(all).sort((x, y) => y[1].at - x[1].at).slice(0, EXTRAS_KEPT));
    saveHandoffs();
  };

  const strings = (value: unknown): string[] => (Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string' && IDENTIFIER.test(v)).slice(0, 20) : []);

  /** `claim-extras` lets one frame write; `extras-done` and `extras-failed` record what it wrote; `retry-extras` lets a failed one run again. */
  const postExtras = (body: Record<string, unknown>): Reply => {
    const sessionId = typeof body.sessionId === 'string' ? body.sessionId : '';
    const current = handoffs.extras?.[sessionId];
    if (!current) return fail('No plan extras for that session.');
    if (body.action === 'update-extras') {
      const reviewable = current.state === 'pending' || (current.state === 'claimed' && now() - (current.claimedAt ?? 0) > CLAIM_STALE_MS);
      if (!reviewable || (current.created?.length ?? 0) > 0) return fail('Only unwritten work items can be reviewed.');
      const next: ExtrasState = { ...current, extras: { ...current.extras, issues: parseExtraIssues(body.issues) } };
      keepExtras(next);
      return { body: { ok: true, state: next } };
    }
    if (body.action === 'claim-extras') {
      const free = current.state === 'pending' || (current.state === 'claimed' && now() - (current.claimedAt ?? 0) > CLAIM_STALE_MS);
      if (!free) return { body: { ok: false, claimed: false, state: current } };
      const claimed: ExtrasState = { ...current, state: 'claimed', claimedAt: now() };
      keepExtras(claimed);
      return { body: { ok: true, claimed: true, state: claimed } };
    }
    if (body.action === 'extras-done' || body.action === 'extras-failed') {
      if (current.state !== 'claimed') return fail('Those extras are not being written.');
      const next: ExtrasState = {
        ...current,
        state: body.action === 'extras-done' ? 'done' : 'failed',
        estimateDone: body.estimateDone === true,
        estimateSet: typeof body.estimateSet === 'number' ? body.estimateSet : null,
        created: strings(body.created),
        ...(body.action === 'extras-failed' ? { error: typeof body.error === 'string' ? body.error.slice(0, 300) : 'Linear refused a write.' } : {}),
      };
      if (body.action === 'extras-done') delete next.error;
      delete next.claimedAt;
      keepExtras(next);
      return { body: { ok: true, state: next } };
    }
    if (body.action === 'retry-extras') {
      if (current.state !== 'failed') return fail('Only extras that failed can run again.');
      const next: ExtrasState = { ...current, state: 'pending' };
      delete next.error;
      keepExtras(next);
      return { body: { ok: true, state: next } };
    }
    return fail('Unknown action.', 400);
  };

  const rememberSession = (sessionId: string, entry: BuildSession) => {
    handoffs.builds[sessionId] = entry;
    const keep = Object.entries(handoffs.builds).sort((x, y) => y[1].createdAt - x[1].createdAt).slice(0, 100);
    handoffs.builds = Object.fromEntries(keep);
  };

  /**
   * The plan of a planning session: its last reply when that reads like a plan, else the latest plan-like reply kept
   * from an earlier turn (the last message may be a chat answer, such as the card for the issue), else the last reply.
   * Display blocks are taken out. Or why there is none.
   */
  const readPlan = async (sessionId: string): Promise<{ plan: string; earlier: boolean; isPlan: boolean; workflow: WorkflowAssessment | null } | { error: string }> => {
    const status = await host.sessions.status(sessionId);
    if (status.status === 'busy') return { error: 'The planning session is still working. Start the build when it has finished.' };
    if (status.status === 'waiting') return { error: 'The planning session is waiting for your answer. Answer it first.' };
    const { reply } = await host.sessions.lastReply(sessionId);
    const last = withoutBlocks(reply ?? '');
    const workflow = handoffs.workflow?.[sessionId] ?? null;
    if (last && looksLikePlan(last)) return { plan: last, earlier: false, isPlan: true, workflow };
    const kept = handoffs.plans?.[sessionId];
    if (kept && looksLikePlan(withoutBlocks(kept.text))) return { plan: withoutBlocks(kept.text), earlier: true, isPlan: true, workflow };
    if (!last) return { error: 'The planning session has no reply to build from.' };
    return { plan: last, earlier: false, isPlan: false, workflow };
  };

  /**
   * Starts the build session from a planning session's last reply, or with `mode: 'preview'` only reads the plan
   * (and the folder's post-the-plan setting), so a frame can show it and post it before anything starts. The
   * frame moves the issue and opens the session.
   */
  const startBuild = async (raw: string): Promise<Reply> => {
    const body = parse(raw);
    const sessionId = typeof body.sessionId === 'string' ? body.sessionId.trim().slice(0, 120) : '';
    const identifier = typeof body.identifier === 'string' ? body.identifier.trim().toUpperCase() : '';
    if (!sessionId || !IDENTIFIER.test(identifier)) return fail('Expected { sessionId, identifier }.', 400);
    const pending = handoffs.pending.find((h) => h.sessionId === sessionId);
    const sessionDirectory = pending?.sessionDirectory ?? handoffs.builds[sessionId]?.sessionDirectory ?? (typeof body.sessionDirectory === 'string' ? body.sessionDirectory.trim() : '');
    if (!sessionDirectory.startsWith('/')) return fail('The planning session has no folder the service can start a build in.');
    const folder = mappedFor(sessionDirectory);
    const mapping = folder ? config.directories[folder] : undefined;
    // A message action or the session's plan picker supplies the exact reply, not whichever reply came last.
    const selectedText = typeof body.planText === 'string' ? body.planText : '';
    const selected = selectedText.trim() ? withoutBlocks(selectedText).slice(0, PLAN_LIMIT) : null;
    const selectedWorkflow = selectedText ? parseWorkflowAssessment(selectedText) : null;
    const choose = (got: Awaited<ReturnType<typeof readPlan>>): Awaited<ReturnType<typeof readPlan>> =>
      selected && !('error' in got) ? { plan: selected, earlier: true, isPlan: looksLikePlan(selected), workflow: selectedWorkflow ?? got.workflow } : got;
    if (body.mode === 'preview') {
      try {
        const got = choose(await readPlan(sessionId));
        return { body: 'error' in got ? { ok: false, error: got.error } : { ok: true, plan: got.plan.slice(0, PLAN_LIMIT), postPlan: postPlanChoice(mapping, config.defaults), earlier: got.earlier, isPlan: got.isPlan, lead: handoffs.builds[sessionId]?.role === 'lead', workflow: got.workflow } };
      } catch (error) {
        log(`plan preview failed: ${message(error)}`);
        return fail(message(error));
      }
    }
    if (starting.has(sessionId)) return fail('A build is already starting from that session.');
    starting.add(sessionId);
    try {
      const got = choose(await readPlan(sessionId));
      if ('error' in got) return fail(got.error);
      // A chat answer is not a plan: building from it starts the wrong work. The frame can say "use it anyway".
      if (!got.isPlan && body.force !== true) return fail(NOT_A_PLAN);
      const input = {
        identifier,
        issueTitle: typeof body.issueTitle === 'string' ? body.issueTitle : null,
        branch: readBranch(sessionDirectory, read),
        directory: sessionDirectory,
        planSessionTitle: typeof body.sessionTitle === 'string' ? body.sessionTitle : pending?.sessionTitle ?? null,
        plan: got.plan,
        review: reviewChoice(mapping, config.defaults),
        splitOut: handoffs.extras?.[sessionId]?.extras.issues.map((i) => i.title) ?? [],
        workflow: got.workflow,
      };
      const choice = sessionChoice('build', mapping, config.defaults, { model: body.model, variant: body.variant });
      const lead = handoffs.builds[sessionId];
      if (lead?.role === 'lead') {
        // The lead hands the build to a child of its own; the lead stays the session to open.
        await host.sessions.send(sessionId, leadBuildPrompt({ ...input, choice }));
        rememberSession(sessionId, { ...lead, building: true });
        await titleWorktreeAt(lead.sessionDirectory ?? sessionDirectory, identifier, input.issueTitle ?? '', sessionId);
        handoffs.pending = handoffs.pending.filter((h) => h.sessionId !== sessionId);
        saveHandoffs();
        return { body: { ok: true, sessionId, directory: sessionDirectory, lead: true } };
      }
      const started = await host.sessions.start({
        prompt: handoffPrompt(input),
        directory: sessionDirectory,
        title: `${identifier} build`,
        ...choice,
      });
      rememberSession(started.sessionId, { identifier, directory: folder ?? sessionDirectory, createdAt: now(), role: 'build', sessionDirectory, title: `${identifier} build` });
      await titleWorktreeAt(started.directory ?? sessionDirectory, identifier, input.issueTitle ?? '', started.sessionId);
      handoffs.pending = handoffs.pending.filter((h) => h.sessionId !== sessionId);
      saveHandoffs();
      return { body: { ok: true, sessionId: started.sessionId, directory: started.directory ?? sessionDirectory } };
    } catch (error) {
      log(`handoff failed: ${message(error)}`);
      return fail(message(error));
    } finally {
      starting.delete(sessionId);
    }
  };

  /**
   * Starts the plan session for an issue in a folder the frame has already made (the issue's worktree), with the
   * folder's plan agent and model. A frame cannot choose an agent or model for a session it starts, so this is
   * the service's part of Start plan.
   *
   * With `lead`, the plan goes to a lead instead: `lead` names the session the frame made with the worktree, or is
   * `true` for a new one here. The lead starts the plan as a child session of its own on the plan agent and model.
   */
  const startPlan = async (raw: string): Promise<Reply> => {
    const body = parse(raw);
    const identifier = typeof body.identifier === 'string' ? body.identifier.trim().toUpperCase() : '';
    const directory = typeof body.directory === 'string' ? body.directory.trim() : '';
    if (!IDENTIFIER.test(identifier) || !directory.startsWith('/')) return fail('Expected { identifier, directory }.', 400);
    const lead = typeof body.lead === 'string' && body.lead.trim() ? body.lead.trim().slice(0, 120) : body.lead === true;
    const reuseSessionId = typeof body.sessionId === 'string' && /^ses_[A-Za-z0-9]+$/.test(body.sessionId) ? body.sessionId : null;
    if (reuseSessionId && lead) return fail('A reused plan session cannot also be a lead.', 400);
    const key = `plan:${directory}:${identifier}`;
    if (starting.has(key)) return fail('A plan is already starting for that issue.');
    starting.add(key);
    try {
      const folder = mappedFor(directory);
      const mapping = folder ? config.directories[folder] : undefined;
      const repositories = (Array.isArray(body.repositories) ? body.repositories : []).flatMap((repo) =>
        isObject(repo) && typeof repo.name === 'string' && repo.name.trim()
          ? [{ name: repo.name.trim().slice(0, 300), confirmed: repo.confirmed === true }]
          : []).slice(0, 12);
      const input = {
        identifier,
        issueTitle: typeof body.issueTitle === 'string' ? body.issueTitle : null,
        branch: readBranch(directory, read),
        directory,
        context: typeof body.context === 'string' ? body.context : '',
        repositories,
        scale: typeof body.scale === 'string' ? body.scale : null,
      };
      const choice = sessionChoice('plan', mapping, config.defaults, { model: body.model, variant: body.variant });
      if (reuseSessionId) {
        // The empty session that made a prepared worktree can carry the plan itself. The host keeps that session's
        // current agent and model on send; only a newly started session can take the folder's plan choice.
        const status = await host.sessions.status(reuseSessionId);
        if (status.status !== 'idle') return fail('That plan session is running or waiting for an answer. Refresh its state instead of starting another.');
        await host.sessions.send(reuseSessionId, planPrompt(input));
        rememberSession(reuseSessionId, { identifier, directory: folder ?? directory, createdAt: now(), role: 'plan', sessionDirectory: directory, title: `${identifier} plan` });
        await titleWorktreeAt(directory, identifier, input.issueTitle ?? '', reuseSessionId);
        saveHandoffs();
        return { body: { ok: true, sessionId: reuseSessionId, directory, reused: true } };
      }
      if (lead) {
        const prompt = leadPlanPrompt({ ...input, choice });
        const title = typeof body.leadTitle === 'string' && body.leadTitle.trim() ? body.leadTitle.trim().slice(0, 200) : `${identifier} lead`;
        let sessionId: string;
        let sessionDirectory = directory;
        if (typeof lead === 'string') {
          await host.sessions.send(lead, prompt);
          sessionId = lead;
        } else {
          const started = await host.sessions.start({ prompt, directory, title });
          sessionId = started.sessionId;
          sessionDirectory = started.directory ?? directory;
        }
        rememberSession(sessionId, { identifier, directory: folder ?? directory, createdAt: now(), role: 'lead', sessionDirectory, title });
        await titleWorktreeAt(sessionDirectory, identifier, input.issueTitle ?? '', sessionId);
        saveHandoffs();
        return { body: { ok: true, sessionId, directory: sessionDirectory, lead: true } };
      }
      const started = await host.sessions.start({
        prompt: planPrompt(input),
        directory,
        title: `${identifier} plan`,
        ...choice,
      });
      rememberSession(started.sessionId, { identifier, directory: folder ?? directory, createdAt: now(), role: 'plan', sessionDirectory: directory, title: `${identifier} plan` });
      await titleWorktreeAt(started.directory ?? directory, identifier, input.issueTitle ?? '', started.sessionId);
      saveHandoffs();
      return { body: { ok: true, sessionId: started.sessionId, directory: started.directory ?? directory } };
    } catch (error) {
      log(`plan failed: ${message(error)}`);
      return fail(message(error));
    } finally {
      starting.delete(key);
    }
  };

  /** Sends the Write plans to Linear instruction to the coordinator that owns the run. */
  const postSyncPlans = async (raw: string): Promise<Reply> => {
    const body = parse(raw);
    const identifier = typeof body.identifier === 'string' ? body.identifier.trim().toUpperCase() : '';
    const sessionId = typeof body.sessionId === 'string' ? body.sessionId : '';
    if (!IDENTIFIER.test(identifier) || !/^ses_[A-Za-z0-9]+$/.test(sessionId)) return fail('Expected { identifier, sessionId }.', 400);
    try {
      await host.sessions.send(sessionId, syncPlansPrompt(identifier));
      return { body: { ok: true } };
    } catch (error) {
      log(`plan sync failed for ${identifier}: ${message(error)}`);
      return fail(message(error));
    }
  };

  /**
   * Starts one coordinator session that owns the child issues: it starts their plan and build sessions in their
   * worktrees, relays their questions to the user, and reports each result in one chat.
   */
  const startCoordinate = async (raw: string): Promise<Reply> => {
    const body = parse(raw);
    const parent = isObject(body.parent) ? body.parent : {};
    const identifier = typeof parent.identifier === 'string' ? parent.identifier.trim().toUpperCase() : '';
    const directory = typeof parent.directory === 'string' ? parent.directory.trim() : '';
    if (!IDENTIFIER.test(identifier) || !directory.startsWith('/')) return fail('Expected { parent: { identifier, directory }, mode, children }.', 400);
    const mode: CoordinatorMode = body.mode === 'plan' || body.mode === 'build' ? body.mode : 'auto';
    const planBudget = Math.min(8_000, Math.floor(40_000 / Math.max(1, Array.isArray(body.children) ? body.children.length : 1)));
    const entries = Array.isArray(body.children) ? body.children : [];
    // Twelve leaf issues plus the optional parent self step. More are rejected, never silently dropped.
    if (entries.length > 13) return fail('One coordinator accepts at most 12 child issues plus the parent step.', 400);
    const children: CoordinatorChild[] = [];
    for (const value of entries) {
      if (!isObject(value)) continue;
      const childIdentifier = typeof value.identifier === 'string' ? value.identifier.trim().toUpperCase() : '';
      const childDirectory = typeof value.directory === 'string' ? value.directory.trim() : '';
      if (!IDENTIFIER.test(childIdentifier) || !childDirectory.startsWith('/')) continue;
      const title = typeof value.issueTitle === 'string' ? value.issueTitle.trim().slice(0, 200) : '';
      const branch = typeof value.branch === 'string' ? value.branch.trim().slice(0, 200) : null;
      const dependsOn = (Array.isArray(value.dependsOn) ? value.dependsOn : [])
        .flatMap((dependency) => typeof dependency === 'string' ? [dependency.trim().toUpperCase()] : [])
        .filter((dependency) => IDENTIFIER.test(dependency) && dependency !== childIdentifier)
        .slice(0, 12);
      const planSessionId = typeof value.planSessionId === 'string' && /^ses_[A-Za-z0-9]+$/.test(value.planSessionId) ? value.planSessionId : null;
      const planSessionTitle = typeof value.planSessionTitle === 'string' ? value.planSessionTitle.trim().slice(0, 200) : null;
      const pendingPlanSessionId = !planSessionId && typeof value.pendingPlanSessionId === 'string' && /^ses_[A-Za-z0-9]+$/.test(value.pendingPlanSessionId) ? value.pendingPlanSessionId : null;
      const buildSessionId = typeof value.buildSessionId === 'string' && /^ses_[A-Za-z0-9]+$/.test(value.buildSessionId) ? value.buildSessionId : null;
      const buildState = typeof value.buildState === 'string' ? value.buildState.trim().slice(0, 20) : null;
      const folder = mappedFor(childDirectory);
      const mapping = folder ? config.directories[folder] : undefined;
      const planChoice = sessionChoice('plan', mapping, config.defaults);
      const buildChoice = sessionChoice('build', mapping, config.defaults);
      const planText = mode !== 'build' && !planSessionId
        ? (typeof value.planPrompt === 'string' && value.planPrompt.trim()
          ? value.planPrompt.trim().slice(0, planBudget)
          : planPrompt({ identifier: childIdentifier, issueTitle: title, branch, directory: childDirectory, context: `Linear issue ${childIdentifier}${title ? ` (${title})` : ''}.`, child: true }).slice(0, planBudget))
        : null;
      const buildPrompt = mode !== 'plan' && !buildSessionId && (planSessionId || planText)
        ? handoffPrompt({
          identifier: childIdentifier, issueTitle: title, branch, directory: childDirectory, planSessionTitle,
          // The coordinator replaces this with the plan it received, word for word.
          plan: '{{PLAN}}',
          review: reviewChoice(mapping, config.defaults),
        })
        : null;
      children.push({
        identifier: childIdentifier, issueTitle: title, self: value.self === true, directory: childDirectory, branch, dependsOn,
        planSessionId, planSessionTitle, pendingPlanSessionId, planPrompt: planText, buildPrompt, buildSessionId, buildState, planChoice, buildChoice,
      });
    }
    if (children.length === 0) return fail('No child issue had a worktree directory to coordinate.');
    if (mode === 'build' && !children.some((child) => child.planSessionId || child.buildSessionId)) return fail('No child has a ready plan or a build to continue.');
    const prompt = coordinationPrompt({ parent: { identifier, issueTitle: typeof parent.issueTitle === 'string' ? parent.issueTitle : null, directory }, mode, children });
    if (prompt.length > 80_000) return fail('Too many children for one coordinator; coordinate them in smaller groups.');
    const parentFolder = mappedFor(directory);
    const choice = sessionChoice('build', parentFolder ? config.directories[parentFolder] : undefined, config.defaults);
    try {
      const started = await host.sessions.start({
        prompt,
        directory,
        title: `${identifier} coordinator`,
        ...choice,
      });
      // Adopted builds are not children of the coordinator, so their answers never reach it. Wake it when one
      // finishes a turn instead.
      for (const child of children) {
        if (!child.buildSessionId) continue;
        watches[child.buildSessionId] = { coordinator: started.sessionId, identifier: child.identifier, parent: identifier, directory: child.directory, at: now() };
      }
      const live = Object.entries(watches).filter(([, watch]) => now() - watch.at < WATCH_TTL_MS).sort((a, b) => b[1].at - a[1].at).slice(0, WATCH_MAX);
      watches = Object.fromEntries(live);
      saveWatches();
      return { body: { ok: true, sessionId: started.sessionId, directory: started.directory ?? directory } };
    } catch (error) {
      log(`coordinator failed: ${message(error)}`);
      return fail(message(error));
    }
  };

  /** Plan and lead sessions this service started, newest first, for one issue or one session. Plan sessions carry no link the host shows. */  const plansFor = (identifier: string | null, sessionId: string | null): { sessionId: string; identifier: string; directory: string; sessionDirectory: string; title: string; createdAt: number }[] =>
    Object.entries(handoffs.builds)
      .filter(([id, b]) => (b.role === 'plan' || b.role === 'lead') && (!identifier || b.identifier === identifier.toUpperCase()) && (!sessionId || id === sessionId))
      .map(([id, b]) => ({ sessionId: id, identifier: b.identifier, directory: b.directory, sessionDirectory: b.sessionDirectory ?? b.directory, title: b.title ?? `${b.identifier} plan`, createdAt: b.createdAt }))
      .sort((x, y) => y.createdAt - x.createdAt);

  // ---- mentions

  const snapshotRows = (directory: string | null) => {
    const folder = mappedFor(directory);
    return Object.entries(snapshots).map(([dir, snapshot]) => ({ snapshot, preferred: dir === folder }));
  };

  /** With the API key: Linear's issues for the query, or nothing once the time for it is up. */
  const liveIssues = async (value: string, query: string): Promise<SnapIssue[]> => {
    const key = keyOf(query);
    if (!key && query.trim().length < 2) return [];
    let timer: ReturnType<typeof setTimeout> | undefined;
    const late = new Promise<SnapIssue[]>((done) => { timer = setTimeout(() => done([]), LIVE_SEARCH_MS); });
    try {
      return await Promise.race([searchMentionIssues(deps.gqlFor(value), query, key).catch((error: unknown) => {
        log(`@ search failed, using the cache: ${message(error)}`);
        return [];
      }), late]);
    } finally {
      clearTimeout(timer);
    }
  };

  const search = async (raw: string): Promise<Reply> => {
    const request = parse(raw) as Partial<MentionsSearchRequest>;
    const directory = typeof request.directory === 'string' ? request.directory : null;
    const query = typeof request.query === 'string' ? request.query : '';
    const folder = mappedFor(directory);
    // The first search waits for the settings once (a local read); later ones take what was last read.
    const value = key ? peekKey() : await apiKey();
    // A stale cache refreshes in the background while this answer comes from what is held.
    if (folder && value && now() - (snapshots[folder]?.at ?? 0) > CACHE_STALE_MS) void refreshCache(folder, readBranch(folder, read));
    const live = value ? await liveIssues(value, query) : [];
    return { body: { items: mentionRows(query, snapshotRows(directory), recent, live) } };
  };

  const resolve = async (raw: string): Promise<Reply> => {
    const request = parse(raw) as Partial<MentionsResolveRequest>;
    const id = typeof request.id === 'string' ? request.id : '';
    const cached = locate(id, Object.values(snapshots));
    const issueKey = id.startsWith('issue:') ? keyOf(id.slice(6)) : null;
    const value = await apiKey();
    if (value) {
      try {
        const gql = deps.gqlFor(value);
        if (issueKey) return { body: { text: await fetchIssueText(gql, issueKey) } };
        if (id.startsWith('project:')) return { body: { text: await fetchProjectText(gql, id.slice(8)) } };
        if (id.startsWith('doc:')) return { body: { text: await fetchDocText(gql, id.slice(4)) } };
      } catch (error) {
        log(`resolve ${id} failed, using the cache: ${message(error)}`);
      }
    }
    if (cached?.kind === 'project') return { body: { text: projectMarkdown(cached.project, cached.at) } };
    if (cached?.kind === 'doc') return { body: { text: docMarkdown(cached.doc, cached.at) } };
    if (issueKey) {
      // An issue known only by the key typed still gives the agent the key and its link to read it by.
      const known = locateIssue(issueKey, Object.values(snapshots), recent);
      const issue = known?.issue ?? { identifier: issueKey, title: '', state: '' };
      return { body: { text: issueMarkdown(issue, known?.at ?? null, recent?.orgKey) } };
    }
    return { status: 404, body: { message: 'That Linear item is not cached. Open the Linear+ dashboard once so it is, or add a personal API key in Settings, Integrations.' } };
  };

  // ---- session events

  const debugOn = () => store.exists(DEBUG_FLAG);

  /** A host notification for plan/build/turn events, when the user enabled them for Linear+. Never throws. */
  const notify = async (title: string, body?: string | null, tag?: string) => {
    try {
      await host.notify({
        title: title.slice(0, 120),
        ...(body && body.trim() ? { body: body.trim().slice(0, 500) } : {}),
        ...(tag ? { tag: tag.slice(0, 128) } : {}),
        showWhenFocused: false,
      });
    } catch {
      // Notifications are best effort: a refused grant or host error must not break the event handler.
    }
  };

  const handleEvent = async (request: GuestSessionEventRequest): Promise<void> => {
    const { event, content } = request;
    if (debugOn()) {
      store.append('debug.log', JSON.stringify({ at: now(), type: event.type, session: event.session, directory: event.project.directory, linked: event.linked }));
    }
    if (seenEvents.includes(event.id)) return;
    const watch = watches[event.session.id];
    if (watch && event.type === 'turn-finished') {
      delete watches[event.session.id];
      saveWatches();
      try {
        await host.sessions.send(watch.coordinator, `${watch.identifier} finished a turn in ${watch.directory}. Read its last reply with the openchamber tool (session.messages, lastAssistant true), check it against its plan, and report what changed, the tests and the merge request link. If it left work undone, send it back.`);
      } catch (error) {
        log(`could not wake the ${watch.parent} coordinator: ${message(error)}`);
      }
    }
    if (event.session.parentId) return;
    seenEvents.push(event.id);
    if (seenEvents.length > SEEN_MAX) seenEvents.shift();
    const directory = event.project.directory;
    const folder = mappedFor(directory);
    if (!directory || !folder) return;
    const mapping: MappingConfig | undefined = config.directories[folder];
    if (!mapping) return;

    const sessionBuild = handoffs.builds[event.session.id];
    const sessionIssues = [...linearIssuesOf(event.linked)];
    if (sessionBuild && !sessionIssues.includes(sessionBuild.identifier)) sessionIssues.push(sessionBuild.identifier);
    const sessionIdentifier = sessionBuild?.identifier ?? sessionIssues[sessionIssues.length - 1] ?? null;
    if (event.type === 'permission-asked' || event.type === 'question-asked' || event.type === 'turn-failed') {
      if (sessionIdentifier) {
        if (event.type === 'permission-asked' && content?.type === 'permission-asked') {
          await notify(`${sessionIdentifier} needs permission`, content.message ?? content.action ?? content.sessionTitle, `linear-plus:${sessionIdentifier}`);
        } else if (event.type === 'question-asked' && content?.type === 'question-asked') {
          await notify(`${sessionIdentifier} has a question`, content.ask.title ?? content.sessionTitle, `linear-plus:${sessionIdentifier}`);
        } else if (event.type === 'turn-failed' && content?.type === 'turn-failed') {
          await notify(`${sessionIdentifier} stopped with an error`, content.error.message ?? content.sessionTitle, `linear-plus:${sessionIdentifier}`);
        }
      }
      return;
    }

    if (event.type === 'session-created' || event.type === 'turn-started') {
      rememberWorktree(directory, folder);
      if (now() - (refreshed.get(directory) ?? 0) > INSTRUCTIONS_STALE_MS) {
        if (now() - (snapshots[folder]?.at ?? 0) > CACHE_STALE_MS) await refreshCache(folder, readBranch(directory, read));
        await setText(directory, folder);
      }
      return;
    }
    if (event.type !== 'turn-finished') return;

    const build = handoffs.builds[event.session.id];
    // A lead's replies are plans until it hands out the build, and build reports after; only a plan-like one is a plan.
    const role = build?.role === 'lead' ? (build.building ? 'build' : 'lead') : build?.role;
    const issues = [...linearIssuesOf(event.linked)];
    if (build && !issues.includes(build.identifier)) issues.push(build.identifier);
    if (!issues.length) return;
    const reply = content?.type === 'turn-finished' ? withoutBlocks(content.reply) : '';
    const title = content?.sessionTitle ?? null;
    if (role === 'build') {
      const firstLine = reply.split('\n').map((line) => line.trim()).find(Boolean) ?? title ?? '';
      await notify(`${issues[issues.length - 1]} build finished a turn`, firstLine, `linear-plus:${issues[issues.length - 1]}:build`);
    }
    const workflow = role !== 'build' && content?.type === 'turn-finished' ? parseWorkflowAssessment(content.reply) : null;
    if (workflow) {
      handoffs.workflow = Object.fromEntries(Object.entries({ ...(handoffs.workflow ?? {}), [event.session.id]: workflow }).slice(-100));
      saveHandoffs();
    } else if (role !== 'build' && looksLikePlan(reply) && handoffs.workflow?.[event.session.id]) {
      // A revised plan without the required evidence must not inherit the earlier plan's recommendation.
      delete handoffs.workflow[event.session.id];
      saveHandoffs();
    }

    if (finishChoice(mapping, config.defaults) === 'draft') {
      for (const identifier of issues) {
        const draft = buildDraft({ directory: folder, sessionId: event.session.id, identifier, title, reply, now: now() });
        if (draft) drafts = upsertDraft(drafts, draft, now());
      }
      saveDrafts();
    }

    if (reply.trim() && looksLikePlan(reply) && role !== 'build') {
      const kept = { ...(handoffs.plans ?? {}), [event.session.id]: { text: reply.slice(0, PLAN_LIMIT + 2000), at: now() } };
      handoffs.plans = Object.fromEntries(Object.entries(kept).sort((x, y) => y[1].at - x[1].at).slice(0, PLANS_KEPT));
      saveHandoffs();
    }

    // The first estimate and split-out list of a planning session is kept for a frame to write. A later turn replaces
    // it only while nobody has started writing it. Once that write is done, only newly named split-outs go back to
    // pending: the first plan's estimate or issues are never written twice, but a revision can add work.
    const raw = content?.type === 'turn-finished' ? content.reply : '';
    const extras = role !== 'build' && raw ? parsePlanExtras(raw) : null;
    if (extras && (role === 'plan' || looksLikePlan(reply))) {
      const before = handoffs.extras?.[event.session.id];
      if (!before || before.state === 'pending') {
        keepExtras({
          sessionId: event.session.id,
          identifier: build?.identifier ?? issues[issues.length - 1]!,
          directory: folder,
          sessionTitle: title?.trim() || 'Untitled session',
          extras,
          state: 'pending',
          at: now(),
        });
      } else if (before.state === 'done') {
        const known = new Set(before.extras.issues.map((issue) => issue.title.replace(/\s+/g, ' ').trim().toLowerCase()));
        const added = extras.issues.filter((issue) => !known.has(issue.title.replace(/\s+/g, ' ').trim().toLowerCase()));
        if (added.length) {
          keepExtras({
            ...before,
            sessionTitle: title?.trim() || before.sessionTitle,
            extras: { ...extras, issues: added },
            state: 'pending',
            created: [],
            at: now(),
          });
        }
      }
    }

    if (role !== 'build' && reply.trim() && (role !== 'lead' || looksLikePlan(reply))) {
      const identifier = issues[issues.length - 1]!;
      if (looksLikePlan(reply)) await notify(`Plan ready for ${identifier}`, title ?? `Open the plan in Linear+`, `linear-plus:${identifier}:plan`);
      const handoff: Handoff = {
        id: handoffId(event.session.id, identifier),
        directory: folder,
        sessionDirectory: directory,
        sessionId: event.session.id,
        identifier,
        sessionTitle: title?.trim() || 'Untitled session',
        plan: role === 'plan' || looksLikePlan(reply),
        createdAt: now(),
      };
      // One plan row per issue and folder: a newer planning session for the same issue replaces an older one.
      handoffs.pending = upsertHandoff(handoffs.pending.filter((h) => h.sessionId !== event.session.id && !(h.identifier === identifier && h.directory === folder)), handoff).slice(-HANDOFFS_MAX);
      saveHandoffs();
    }
  };

  const sessionEvent = (raw: string): Reply => {
    const request = readSessionEventRequest(raw);
    if (!request) return { status: 400, body: { ok: false, error: 'Not a session event this service understands.' } };
    return {
      body: { ok: true },
      after: () => { void handleEvent(request).catch((error) => log(`event ${request.event.type} failed: ${message(error)}`)); },
    };
  };

  const route = async (method: string, path: string, query: URLSearchParams, raw: string): Promise<Reply | null> => {
    try {
      if (path === '/health') return { body: {} };
      if (path === SESSION_EVENTS_PATH) return sessionEvent(raw);
      if (path === MENTIONS_SEARCH_PATH) return await search(raw);
      if (path === MENTIONS_RESOLVE_PATH) return await resolve(raw);
      if (path === '/config') {
        if (method === 'PUT') return await putConfig(raw);
        return { body: { hasKey: Boolean(await apiKey()), directories: config.directories } };
      }
      if (path === '/snapshot' && method === 'POST') return await postSnapshot(raw);
      if (path === '/worktree-title' && method === 'POST') return await postWorktreeTitle(raw);
      if (path === '/drafts') {
        if (method === 'POST') return postDraft(raw);
        return { body: { drafts: draftsFor(query.get('directory')) } };
      }
      if (path === '/handoffs') {
        if (method === 'POST') return postHandoffs(raw);
        return { body: { handoffs: handoffsFor(query.get('directory')), extras: extrasFor(query.get('directory')) } };
      }
      if (path === '/extras') {
        const id = query.get('sessionId') ?? '';
        return { body: { extras: handoffs.extras?.[id] ?? null } };
      }
      if (path === '/handoff' && method === 'POST') return await startBuild(raw);
      if (path === '/plan' && method === 'POST') return await startPlan(raw);
      if (path === '/coordinate' && method === 'POST') return await startCoordinate(raw);
      if (path === '/sync-plans' && method === 'POST') return await postSyncPlans(raw);
      if (path === '/repo-remote' && method === 'POST') return await postRepoRemote(raw);
      if (path === '/branch-exists' && method === 'POST') return await postBranchExists(raw);
      if (path === '/plans') return { body: { sessions: plansFor(query.get('identifier'), query.get('sessionId')) } };
      if (path === '/choices') {
        const folder = mappedFor(query.get('directory'));
        const mapping = folder ? config.directories[folder] : undefined;
        // What a plan or build started here would use with no override: the folder's choice, else every folder's.
        const current = { plan: sessionChoice('plan', mapping, config.defaults), build: sessionChoice('build', mapping, config.defaults) };
        return { body: deps.choices ? { ok: true, ...deps.choices(folder ?? query.get('directory')), current } : { ok: false, error: 'This service cannot read the agent and model lists.', current } };
      }
      return null;
    } catch (error) {
      log(`${method} ${path} failed: ${message(error)}`);
      return fail(message(error));
    }
  };

  return { route, start };
};

export type App = ReturnType<typeof createApp>;

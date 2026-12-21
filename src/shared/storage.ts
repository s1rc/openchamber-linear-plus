// Extension storage: folder mappings and the last view per folder.
import { api } from '@openchamber-ext/shared-ui';
import { host } from './host.ts';
import type { ScopePreference } from './planning-scope.ts';
import type { CoordinationState } from './coordinated-builds.ts';
import type { CoordinationScope } from './coordination-tree.ts';

export type FinishComments = 'off' | 'draft';

/** What the build does after the code is written. */
export type ReviewMode = 'off' | 'mr' | 'auto';

export type Mapping = {
  /** The folder this mapping was made for (the OpenChamber project's directory). */
  directory: string;
  linearProjectIds: string[];
  teamIds: string[];
  /** The team or project id shown first, or 'all' for every mapped one. */
  activeProjectId: string;
  finishComments: FinishComments;
  /** `finishComments` is the folder's own choice, not the 'off' every mapping starts with. See `folderFinish`. */
  finishSet?: boolean;
  /** The agent the plan to build handoff starts; empty means `build`. */
  buildAgent?: string;
  /** `provider/model` for the build session; empty means the host's default. */
  buildModel?: string;
  /** Effort level for the build session; empty means the model's default. */
  buildEffort?: string;
  /** The agent Start plan starts; empty means `plan`. */
  planAgent?: string;
  /** `provider/model` for the plan session; empty means the host's default. */
  planModel?: string;
  /** Effort level for the plan session; empty means the model's default. */
  planEffort?: string;
  /** Start build adds the plan to the issue's description first. Empty follows the setting for every folder. */
  postPlan?: boolean;
  /**
   * What the build does after the code is written: `mr` (usual options, then AI review), `auto` (all of it), or `off`.
   * Empty follows the setting for every folder.
   */
  reviewMode?: ReviewMode;
  /** The AI reviewers whose comments the build handles, comma separated; empty follows every folder's, then CodeRabbit. */
  aiReviewers?: string;
  updatedAt: number;
};

const get = async <T,>(key: string): Promise<T | null> => {
  try {
    const value = await host.storage.get(key);
    return value === undefined || value === null ? null : (value as T);
  } catch {
    return null;
  }
};

const set = async (key: string, value: unknown): Promise<boolean> => {
  try {
    await host.storage.set(key, value as never);
    return true;
  } catch {
    return false;
  }
};

const isMapping = (value: unknown): value is Mapping =>
  typeof value === 'object' && value !== null && Array.isArray((value as Mapping).linearProjectIds) && Array.isArray((value as Mapping).teamIds);

export const getMapping = async (placeKey: string): Promise<Mapping | null> => {
  const value = await get<unknown>(`map:${placeKey}`);
  return isMapping(value) ? value : null;
};

export const setMapping = async (placeKey: string, mapping: Mapping): Promise<boolean> => {
  const saved = await set(`map:${placeKey}`, mapping);
  // Awaited, so a frame that reads the service's choices right after sees this mapping.
  await syncMappingsToService();
  return saved;
};

export const deleteMapping = async (placeKey: string): Promise<void> => {
  try { await host.storage.delete(`map:${placeKey}`); } catch { /* nothing stored */ }
  void syncMappingsToService();
};

export type StoredRepo = { host: string; path: string };

/** The git remote the main checkout reported, for worktrees whose `.git/config` cannot be read. */
export const getRepo = async (placeKey: string): Promise<StoredRepo | null> => {
  const value = await get<StoredRepo>(`repo:${placeKey}`);
  return value && typeof value.host === 'string' && typeof value.path === 'string' ? value : null;
};

export const setRepo = async (placeKey: string, repo: StoredRepo): Promise<void> => {
  const current = await getRepo(placeKey);
  if (current?.host !== repo.host || current.path !== repo.path) await set(`repo:${placeKey}`, repo);
};

const EMPTY_SCOPE: ScopePreference = { confirmed: [], removed: [], added: [] };

/** The user's repository-scope choices for one issue. Local only; nothing is written to Linear. */
export const getScopePreference = async (identifier: string): Promise<ScopePreference> => {
  const value = await get<Partial<ScopePreference>>(`scope:${identifier.toUpperCase()}`);
  if (!value) return EMPTY_SCOPE;
  const names = (input: unknown) => Array.isArray(input) ? input.filter((name): name is string => typeof name === 'string').slice(0, 25) : [];
  const added = Array.isArray(value.added)
    ? value.added.filter((repo): repo is StoredRepo => typeof repo === 'object' && repo !== null && typeof repo.host === 'string' && typeof repo.path === 'string').slice(0, 12)
    : [];
  return { confirmed: names(value.confirmed), removed: names(value.removed), added };
};

export const setScopePreference = (identifier: string, preference: ScopePreference): Promise<boolean> =>
  set(`scope:${identifier.toUpperCase()}`, preference);

/** A parent's coordinated progress, stored separately for direct children and a whole subtree. */
const coordinationKey = (identifier: string, scope: CoordinationScope): string =>
  `coordinate:${identifier.toUpperCase()}${scope === 'subtree' ? ':subtree' : ''}`;

const readCoordination = async (identifier: string, scope: CoordinationScope): Promise<CoordinationState | null> => {
  const value = await get<CoordinationState>(coordinationKey(identifier, scope));
  return value && typeof value.identifier === 'string' && Array.isArray(value.children) ? value : null;
};

export const getCoordination = async (identifier: string, scope?: CoordinationScope): Promise<CoordinationState | null> => {
  if (scope) return readCoordination(identifier, scope);
  const states = await Promise.all([readCoordination(identifier, 'direct'), readCoordination(identifier, 'subtree')]);
  return states.filter((state) => state !== null).sort((a, b) => b.updatedAt - a.updatedAt)[0] ?? null;
};

export const setCoordination = (identifier: string, state: CoordinationState): Promise<boolean> => {
  state.updatedAt = Date.now();
  return set(coordinationKey(identifier, state.scope ?? 'direct'), state);
};

/** The coordinator session started for a parent issue, so the card and dialog can follow it. */
export type CoordinatorRun = { sessionId: string; directory: string; mode: string; at: number };

export const getCoordinatorRun = async (identifier: string): Promise<CoordinatorRun | null> => {
  const value = await get<Partial<CoordinatorRun>>(`coordinator:${identifier.toUpperCase()}`);
  return value && typeof value.sessionId === 'string' && value.sessionId && typeof value.directory === 'string' && value.directory.startsWith('/')
    ? { sessionId: value.sessionId, directory: value.directory, mode: typeof value.mode === 'string' ? value.mode : 'auto', at: typeof value.at === 'number' ? value.at : 0 }
    : null;
};

export const setCoordinatorRun = (identifier: string, run: CoordinatorRun): Promise<boolean> =>
  set(`coordinator:${identifier.toUpperCase()}`, run);

export const clearCoordinatorRun = async (identifier: string): Promise<void> => {
  try { await host.storage.delete(`coordinator:${identifier.toUpperCase()}`); } catch { /* nothing stored */ }
};

/**
 * The empty session that made a prepared child worktree. OpenChamber creates a session to make a worktree, so
 * Prepare Worktrees leaves one; a plan started in that worktree adopts it instead of leaving a second session.
 */
export type PreparedWorktree = { directory: string; sessionId: string };

export const getPreparedWorktree = async (identifier: string): Promise<PreparedWorktree | null> => {
  const value = await get<Partial<PreparedWorktree>>(`prepared:${identifier.toUpperCase()}`);
  return value && typeof value.directory === 'string' && value.directory.startsWith('/') && typeof value.sessionId === 'string' && value.sessionId
    ? { directory: value.directory, sessionId: value.sessionId }
    : null;
};

export const setPreparedWorktree = (identifier: string, prepared: PreparedWorktree): Promise<boolean> =>
  set(`prepared:${identifier.toUpperCase()}`, prepared);

export const clearPreparedWorktree = async (identifier: string): Promise<void> => {
  try { await host.storage.delete(`prepared:${identifier.toUpperCase()}`); } catch { /* nothing stored */ }
};

/** Whether Start session also moves the issue to its team's first started status. On unless turned off. */
export const getStartMoves = async (): Promise<boolean> => (await get<boolean>('pref:start-moves')) !== false;
export const setStartMoves = (on: boolean) => set('pref:start-moves', on);

/** Which teams are open in the sidebar, and whether Your teams is. Null before the user toggled anything. */
export type NavOpen = { teams: string[]; yourTeams: boolean };
export const getNavOpen = async (): Promise<NavOpen | null> => {
  const value = await get<NavOpen>('pref:nav-open');
  return value && Array.isArray(value.teams) ? { teams: value.teams.filter((t) => typeof t === 'string'), yourTeams: value.yourTeams !== false } : null;
};
export const setNavOpen = (value: NavOpen) => set('pref:nav-open', value);

/** Whether a new issue starts assigned to you. Off unless turned on in Settings; the create form can change it each time. */
export const getAssignToMe = async (): Promise<boolean> => (await get<boolean>('pref:assign-me')) === true;
export const setAssignToMe = (on: boolean) => set('pref:assign-me', on);

/**
 * Whether Start plan makes one lead session that hands the plan and the build to child sessions of its own, instead
 * of a plan session and a build session side by side. Off unless turned on in Settings.
 */
export const getLeadMode = async (): Promise<boolean> => (await get<boolean>('pref:lead-mode')) === true;
export const setLeadMode = (on: boolean) => set('pref:lead-mode', on);

/** The status Start session moved an issue to last on a team, by name, so the next start offers it first. */
export const getStartState = async (teamId: string): Promise<string | null> => {
  const value = await get<string>(`pref:start-state:${teamId}`);
  return typeof value === 'string' ? value : null;
};
export const setStartState = (teamId: string, name: string) => set(`pref:start-state:${teamId}`, name);

export const getLastView = (placeKey: string) => get<string>(`view:${placeKey}`);

/** Settings for every folder: the plan and build agent and model, the build's last steps, finish comments. A pinned folder's own choice wins over these. */
export type AgentDefaults = {
  planAgent?: string; planModel?: string; planEffort?: string; buildAgent?: string; buildModel?: string; buildEffort?: string;
  reviewMode?: 'mr' | 'auto'; aiReviewers?: string; finishComments?: 'draft'; postPlan?: true;
};

const AGENT_KEYS = ['planAgent', 'planModel', 'planEffort', 'buildAgent', 'buildModel', 'buildEffort', 'aiReviewers'] as const;

export const getAgentDefaults = async (): Promise<AgentDefaults> => {
  const value = await get<Record<string, unknown>>('pref:agents');
  const out: AgentDefaults = {};
  for (const key of AGENT_KEYS) {
    const text = value?.[key];
    if (typeof text === 'string' && text.trim()) out[key] = text.trim();
  }
  if (value?.reviewMode === 'mr' || value?.reviewMode === 'auto') out.reviewMode = value.reviewMode;
  if (value?.finishComments === 'draft') out.finishComments = 'draft';
  if (value?.postPlan === true) out.postPlan = true;
  return out;
};

export const setAgentDefaults = async (defaults: AgentDefaults): Promise<boolean> => {
  const saved = await set('pref:agents', defaults);
  await syncMappingsToService();
  return saved;
};

/** Hands every mapping, and the defaults for every folder, to the service, which acts on them with no window open. Best effort. */
export const syncMappingsToService = async (options: { allowEmpty?: boolean } = {}): Promise<void> => {
  let keys: string[] = [];
  try { keys = (await host.storage.keys()) ?? []; } catch { return; }
  const directories: Record<string, Mapping> = {};
  for (const key of keys.filter((k) => k.startsWith('map:'))) {
    const mapping = await get<unknown>(key);
    if (isMapping(mapping) && mapping.directory) directories[mapping.directory] = mapping;
  }
  const defaults = await getAgentDefaults();
  const hasDefaults = Object.keys(defaults).length > 0;
  // Forgetting the last folder is a change to send; a frame that merely loaded and found none has nothing to say.
  if (options.allowEmpty === false && Object.keys(directories).length === 0 && !hasDefaults) return;
  await api(host, 'PUT', '/config', { body: hasDefaults ? { directories, defaults } : { directories }, name: 'Linear+' });
};

let synced = false;

/** Once per frame load: the service starts empty after an update or a new data folder, so it hears every mapping. */
export const syncMappingsOnce = async (): Promise<void> => {
  if (synced) return;
  synced = true;
  await syncMappingsToService({ allowEmpty: false });
};

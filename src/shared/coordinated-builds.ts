// Coordinates builds for child issues that already have local plans. Each build starts from its own plan
// session and worktree, so a parent can span repositories without asking one session to edit outside its folder.
import { api } from '@openchamber-ext/shared-ui';
import type { GuestSessionRecord } from '@openchamber/sdk';
import { changeOf } from './format.ts';
import type { BuildSource } from './handoff-rules.ts';
import { ISSUE_DETAIL } from './queries.ts';
import type { IssueDetail, IssueDetailResult } from './types.ts';
import type { WorkflowAssessment } from './workflow-fit.ts';
import { discoverCoordinationTree, type CoordinationScope, type CoordinationTree } from './coordination-tree.ts';

export type CoordinationStateName = 'pending' | 'running' | 'waiting' | 'done' | 'failed' | 'blocked';
export type RegisteredProject = { id: string; name: string; directory: string; repository: string | null };
export type CoordinationChange = { title: string; url: string; status: string | null };
export type CoordinationChild = {
  identifier: string;
  title: string;
  directory: string;
  planSessionId: string;
  planSessionTitle: string;
  /** True only when the session's reply was read and is a finished plan, not merely when a session exists. */
  planReady?: boolean;
  /** An idle session with no finished plan can receive the plan prompt. Busy and waiting sessions cannot. */
  planStartable?: boolean;
  postPlan: boolean;
  projectId?: string;
  projectName?: string;
  repository?: string;
  worktreeDirectory?: string;
  worktreeReady?: boolean;
  notice?: string;
  dependsOn: string[];
  state: CoordinationStateName;
  buildSessionId?: string;
  error?: string;
  changes?: CoordinationChange[];
  workflow?: WorkflowAssessment | null;
  /** Set for a leaf discovered through Whole subtree mode. */
  scope?: CoordinationScope;
  /** Umbrella identifiers between the selected root and this child, nearest last. */
  path?: string[];
  depth?: number;
};
export type CoordinationState = {
  identifier: string;
  createdAt: number;
  updatedAt: number;
  children: CoordinationChild[];
  scope?: CoordinationScope;
  validation: 'pending';
};
export type CoordinationPlan = { candidates: CoordinationCandidate[]; tree: CoordinationTree };

export type CoordinationCandidate = { issue: IssueDetail; source: BuildSource | null; child: CoordinationChild; discoveryComplete?: boolean };

const DONE = new Set(['completed', 'canceled', 'duplicate']);

/**
 * A session linked to an issue is only its plan worktree when it sits in the repository the child targets.
 * A chat about the issue in another project, including this extension's own repository, is not a plan.
 */
export const acceptPlanSource = (sourceProject: RegisteredProject | null, scopeProject: RegisteredProject | null): boolean =>
  !sourceProject || !scopeProject || sourceProject.id === scopeProject.id;

/**
 * Routes one child's plan: a finished plan is read, an unfinished session is continued, and the empty session that
 * made a prepared worktree is used when there is no other. A new session is only for a child with neither.
 */
export const routePlanSession = (input: {
  existingSessionId: string;
  planReady: boolean;
  prepared: { directory: string; sessionId: string } | null;
  directory: string;
  needsPlan: boolean;
}): { planSessionId: string; pendingPlanSessionId: string; adoptPrepared: boolean } => {
  const planSessionId = input.planReady ? input.existingSessionId : '';
  const trim = (path: string) => path.replace(/\/+$/, '');
  const prepared = input.prepared && trim(input.prepared.directory) === trim(input.directory) ? input.prepared : null;
  const pendingPlanSessionId = input.needsPlan && !planSessionId ? (input.existingSessionId || prepared?.sessionId || '') : '';
  return { planSessionId, pendingPlanSessionId, adoptPrepared: Boolean(prepared && pendingPlanSessionId === prepared.sessionId) };
};

/** A child needs one target repository. Confirmed scope wins; one possible entry is usable with a warning. */
export const selectChildRepository = (scope: readonly { name: string; confirmed: boolean }[]): { repository: string | null; error?: string } => {
  const confirmed = scope.filter((repo) => repo.confirmed);
  if (confirmed.length === 1) return { repository: confirmed[0]!.name };
  if (confirmed.length > 1) return { repository: null, error: 'Multiple confirmed repositories. Split the child or leave one confirmed target.' };
  if (scope.length === 1) return { repository: scope[0]!.name };
  if (scope.length > 1) return { repository: null, error: 'Multiple possible repositories. Confirm one target on the child issue.' };
  return { repository: null, error: 'No target repository detected. Add or confirm one on the child issue.' };
};

/** `host/path` in one shape: no scheme, host lowercased, no `.git` suffix or trailing slash. Remotes are typed by hand. */
const repositoryKey = (repository: string): string =>
  repository.trim()
    .replace(/^[a-z+]+:\/\/(?:[^@/]+@)?/i, '')
    .replace(/\.git$/i, '')
    .replace(/\/+$/, '')
    .toLowerCase();

/** A folder or repository's last path segment, which is what people call the project. */
const leafName = (value: string): string => (value.trim().split('/').filter(Boolean).pop() ?? '').replace(/\.git$/i, '').toLowerCase();

export const matchRegisteredProject = (repository: string, projects: readonly RegisteredProject[]): RegisteredProject | null => {
  const key = repositoryKey(repository);
  if (!key) return null;
  const byRepository = projects.find((project) => (project.repository ? repositoryKey(project.repository) === key : false));
  if (byRepository) return byRepository;
  // A project whose remote was never read still names its repository by folder: inflcr-helm in .../inflcr-helm.
  // Only an unambiguous name counts, since two orgs can hold the same repository name.
  const leaf = leafName(key);
  if (!leaf) return null;
  const byName = projects.filter((project) => project.name.trim().toLowerCase() === leaf || leafName(project.directory) === leaf);
  return byName.length === 1 ? byName[0]! : null;
};

/**
 * Registered OpenChamber projects and their known git remotes. Detection stores remotes by project. Only the open
 * project's config is read directly, since the files grant does not allow reading arbitrary other projects.
 */
const PROJECTS_FRESH_MS = 30_000;
let projectsCache: { at: number; value: RegisteredProject[] } | null = null;
let projectsLoading: Promise<RegisteredProject[]> | null = null;

/**
 * Registered projects and their repositories, shared by every caller for 30 seconds. Discovery asks for them
 * once per child and children are read in parallel; without this, one dialog load made dozens of host reads.
 */
export const loadRegisteredProjects = async (force = false): Promise<RegisteredProject[]> => {
  if (!force && projectsCache && Date.now() - projectsCache.at < PROJECTS_FRESH_MS) return projectsCache.value;
  if (projectsLoading) return projectsLoading;
  projectsLoading = (async () => {
    const [{ host, readyNow }, storage, { repoFromConfig }] = await Promise.all([
      import('./host.ts'), import('./storage.ts'), import('./detect.ts'),
    ]);
    const projects = (await host.listProjects())?.projects ?? [];
    const current = readyNow()?.directory ?? null;
    const missing: { id: string; directory: string }[] = [];
    const value = await Promise.all(projects.map(async (project) => {
      let repo = await storage.getRepo(`p:${project.id}`).catch(() => null);
      // The open folder's own config is a free read. A worktree's `.git` is a file, so it only helps at the root.
      if (!repo && current === project.directory) {
        const config = await host.readFile('.git/config').then((result) => result?.content ?? null, () => null);
        repo = repoFromConfig(config);
        if (repo) await storage.setRepo(`p:${project.id}`, repo).catch(() => undefined);
      }
      // Any other project is read in the background: the dialog must not wait on git for every project.
      if (!repo) missing.push({ id: project.id, directory: project.directory });
      return {
        id: project.id,
        name: project.name,
        directory: project.directory,
        repository: repo ? `${repo.host}/${repo.path}` : null,
      };
    }));
    if (missing.length && Date.now() - lastFillAt > FILL_COOLDOWN_MS) {
      lastFillAt = Date.now();
      void fillMissingRemotes(missing.slice(0, FILL_LIMIT));
    }
    return value;
  })().then((value) => {
    projectsCache = { at: Date.now(), value };
    return value;
  }).finally(() => { projectsLoading = null; });
  return projectsLoading;
};

const FILL_COOLDOWN_MS = 60_000;
const FILL_LIMIT = 12;
let lastFillAt = 0;

/** Reads remotes for projects with none stored and saves them for the next load. Never awaited by a caller. */
const fillMissingRemotes = async (missing: readonly { id: string; directory: string }[]): Promise<void> => {
  const [{ host }, storage, { parseRemoteUrl }] = await Promise.all([
    import('./host.ts'), import('./storage.ts'), import('./detect.ts'),
  ]);
  for (const project of missing) {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const reply = await Promise.race([
      api(host, 'POST', '/repo-remote', { body: { directory: project.directory }, name: 'Linear+' }).catch(() => null),
      new Promise<null>((resolve) => { timer = setTimeout(() => resolve(null), 3_000); }),
    ]).finally(() => clearTimeout(timer));
    const url = reply && reply.ok !== false && typeof reply.url === 'string' ? reply.url : null;
    const repo = url ? parseRemoteUrl(url) : null;
    if (repo) await storage.setRepo(`p:${project.id}`, repo).catch(() => undefined);
  }
};

const running = new Set<string>();
const preparing = new Set<string>();
export const coordinationRunning = (identifier: string): boolean => running.has(identifier);
export const coordinationPreparing = (identifier: string): boolean => preparing.has(identifier);
const failureText = (error: unknown) => (error instanceof Error ? error.message : String(error)).slice(0, 300);

/** Dependencies inside the parent decide build order. External unfinished dependencies block the child. */
export const orderCoordination = <T extends { identifier: string; dependsOn: string[] }>(items: readonly T[]): { ordered: T[]; cycles: Set<string> } => {
  const byId = new Map(items.map((item) => [item.identifier, item]));
  const ordered: T[] = [];
  const visited = new Set<string>();
  const cycles = new Set<string>();
  const visit = (item: T, path: Set<string>) => {
    if (visited.has(item.identifier)) return;
    if (path.has(item.identifier)) {
      for (const id of path) cycles.add(id);
      cycles.add(item.identifier);
      return;
    }
    const next = new Set(path).add(item.identifier);
    for (const dependency of item.dependsOn) {
      const child = byId.get(dependency);
      if (child) visit(child, next);
    }
    if (!cycles.has(item.identifier)) {
      visited.add(item.identifier);
      ordered.push(item);
    }
  };
  for (const item of items) visit(item, new Set());
  for (const item of items) if (!ordered.includes(item)) ordered.push(item);
  return { ordered, cycles };
};

const coordinationPath = (tree: CoordinationTree, root: string, identifier: string): string[] => {
  const path: string[] = [];
  const seen = new Set<string>();
  let current = tree.byId.get(identifier)?.parentId ?? null;
  while (current && current !== root && !seen.has(current)) {
    path.unshift(current);
    seen.add(current);
    current = tree.byId.get(current)?.parentId ?? null;
  }
  return path;
};

/** Reads the selected direct children or subtree leaves and their local plans. No session or Linear write starts here. */
export const planCoordination = async (parent: IssueDetail, directory: string | null, scopeMode: CoordinationScope = 'direct'): Promise<CoordinationPlan> => {
  const [linear, handoff, projects, scope, storage, cache, sessions] = await Promise.all([
    import('./linear.ts'), import('./handoff.ts'), loadRegisteredProjects(true), import('./planning-scope.ts'), import('./storage.ts'), import('./cache.ts'), import('./start-session.ts'),
  ]);
  const { gql } = linear;
  const { findBuildSource, previewPlan } = handoff;
  const tree = await discoverCoordinationTree(parent, scopeMode, async (identifier) => (await gql<IssueDetailResult>(ISSUE_DETAIL, { id: identifier })).issue);
  const candidates = await Promise.all(tree.issues.map(async (issue): Promise<CoordinationCandidate> => {
    // Scope first: it decides which repository a linked session must be in to count as this child's plan.
    const discovery = await cache.load(scope.planningCacheKey(issue), () => scope.discoverIssuePlanning(issue)).catch(() => ({ repositories: [], relatedPlans: [] }));
    const preference = await storage.getScopePreference(issue.identifier);
    const scoped = scope.applyScopePreference(discovery, preference);
    const selected = selectChildRepository(scoped);
    const scopeProject = selected.repository ? matchRegisteredProject(selected.repository, projects) : null;

    let source = await findBuildSource(directory, issue.identifier).catch(() => null);
    let project: RegisteredProject | null = null;
    if (source) {
      const found = await sessions.projectForDirectory(source.directory).catch(() => null);
      project = projects.find((item) => item.id === found?.id) ?? null;
      if (!acceptPlanSource(project, scopeProject)) {
        source = null;
        project = null;
      }
    }
    const preview = source ? await previewPlan({ source, identifier: issue.identifier }).catch((error: unknown) => ({ error: failureText(error) })) : null;
    let repository: string | null = null;
    let scopeError: string | undefined;
    if (source) {
      repository = project?.repository ?? selected.repository;
      if (!project) scopeError = `The plan worktree ${source.directory} is not in a registered OpenChamber project.`;
    } else {
      repository = selected.repository;
      // Several possible targets: name the one the issue and its links cite most, so confirming is one click.
      const ranked = scoped.filter((repo) => !repo.confirmed).sort((a, b) => b.sources.length - a.sources.length);
      const suggested = ranked.length > 1 && ranked[0]!.sources.length > (ranked[1]?.sources.length ?? 0) ? ranked[0]!.name : null;
      scopeError = selected.error ? `${selected.error}${suggested ? ` Suggested: ${suggested}.` : ''}` : undefined;
      project = scopeProject;
      if (repository && !project) scopeError = `${repository} is not matched to an OpenChamber project. Add the project in OpenChamber, or give its folder a git remote.`;
    }
    const dependsOn = issue.inverseRelations.nodes
      .filter((relation) => relation.type === 'blocks' && !DONE.has(relation.issue.state.type))
      .map((relation) => relation.issue.identifier.toUpperCase());
    const error = scopeError ?? (!source
      ? 'Plan needed in the target repository. Prepare its worktree, then start the local plan.'
      : preview && 'error' in preview
        ? preview.error
        : preview && !preview.isPlan
          ? 'The planning session has no finished plan.'
          : undefined);
    const planStartable = Boolean(source && preview && (('error' in preview && preview.error === 'The planning session has no reply to build from.') || (!('error' in preview) && !preview.isPlan)));
    const node = tree.byId.get(issue.identifier);
    const path = coordinationPath(tree, parent.identifier, issue.identifier);
    return {
      issue,
      source,
      discoveryComplete: tree.complete,
      child: {
        identifier: issue.identifier,
        title: issue.title,
        directory: source?.directory ?? '',
        planSessionId: source?.sessionId ?? '',
        planSessionTitle: source?.title ?? '',
        planReady: Boolean(source && preview && !('error' in preview) && preview.isPlan),
        planStartable,
        postPlan: preview && !('error' in preview) ? preview.postPlan : false,
        ...(project ? { projectId: project.id, projectName: project.name } : {}),
        ...(repository ? { repository } : {}),
        ...(source ? { worktreeDirectory: source.directory, worktreeReady: true } : {}),
        dependsOn,
        state: error ? 'blocked' : 'pending',
        ...(error ? { error } : {}),
        workflow: preview && !('error' in preview) ? preview.workflow : null,
        scope: scopeMode,
        ...(node ? { depth: node.depth } : {}),
        ...(path.length ? { path } : {}),
      },
    };
  }));
  const identifiers = new Set(candidates.map((candidate) => candidate.child.identifier));
  const { ordered, cycles } = orderCoordination(candidates.map((candidate) => candidate.child));
  const byId = new Map(candidates.map((candidate) => [candidate.child.identifier, candidate]));
  const orderedCandidates = ordered.map((child) => {
    const external = child.dependsOn.filter((dependency) => !identifiers.has(dependency));
    const error = child.error ?? (cycles.has(child.identifier)
      ? 'Dependency cycle inside this parent.'
      : external.length
        ? `Waiting on ${external.join(', ')} outside this parent.`
        : undefined);
    return { ...byId.get(child.identifier)!, child: { ...child, state: error ? 'blocked' : child.state, ...(error ? { error } : {}) } };
  });
  return { candidates: orderedCandidates, tree };
};

type PrepareDeps = {
  listWorktrees: (projectId: string) => Promise<{ branch: string; directory: string; status: string }[]>;
  startSession: (input: Record<string, unknown>) => Promise<{ sessionId: string | null; directory?: string; worktree?: { directory: string } | null; failure?: string }>;
  getState: (identifier: string, scope?: CoordinationScope) => Promise<CoordinationState | null>;
  setState: (identifier: string, state: CoordinationState) => Promise<boolean>;
  /** Keeps the empty session the worktree was made with, for the plan that starts there. */
  rememberPrepared?: (identifier: string, prepared: { directory: string; sessionId: string }) => Promise<unknown>;
};

const defaultPrepareDeps: PrepareDeps = {
  listWorktrees: async (projectId) => {
    const { host } = await import('./host.ts');
    return ((await host.listWorktrees(projectId))?.worktrees ?? []).map((worktree) => ({ branch: worktree.branch, directory: worktree.directory, status: worktree.status }));
  },
  startSession: async (input) => {
    const { host } = await import('./host.ts');
    return host.startSession(input as never);
  },
  getState: async (identifier, scope) => (await import('./storage.ts')).getCoordination(identifier, scope),
  setState: async (identifier, state) => (await import('./storage.ts')).setCoordination(identifier, state),
  rememberPrepared: async (identifier, prepared) => (await import('./storage.ts')).setPreparedWorktree(identifier, prepared),
};

/**
 * Creates missing child worktrees in their registered projects, with an empty linked session in each. This prepares
 * local planning only: it starts no plan, build, Linear status change, or merge request.
 */
export const prepareCoordinationWorktrees = async (parent: IssueDetail, candidates: CoordinationCandidate[], deps: PrepareDeps = defaultPrepareDeps): Promise<CoordinationState> => {
  if (preparing.has(parent.identifier)) {
    const current = await deps.getState(parent.identifier);
    if (current) return current;
  }
  if (running.has(parent.identifier)) throw new Error('Wait for the coordinated builds before preparing more worktrees.');
  preparing.add(parent.identifier);
  try {
    const scope = candidates[0]?.child.scope ?? 'direct';
    const previous = await deps.getState(parent.identifier, scope);
    const compatible = previous && (previous.scope ?? 'direct') === scope ? previous : null;
    const before = new Map(compatible?.children.map((child) => [child.identifier, child]) ?? []);
    const state: CoordinationState = {
      identifier: parent.identifier,
      createdAt: compatible?.createdAt ?? Date.now(),
      updatedAt: Date.now(),
      scope,
      validation: 'pending',
      children: appendSavedBuilds(
        candidates.map(({ child }) => ({ ...child, ...before.get(child.identifier) })),
        compatible,
        candidates.some((candidate) => candidate.discoveryComplete === false),
      ),
    };
    for (const candidate of candidates) {
      const child = state.children.find((item) => item.identifier === candidate.child.identifier)!;
      if (candidate.source || !child.projectId || child.worktreeReady) continue;
      try {
        const worktrees = await deps.listWorktrees(child.projectId);
        const existing = worktrees.find((worktree) => worktree.branch === candidate.issue.branchName && worktree.status === 'ready');
        let directory = existing?.directory ?? null;
        if (!directory) {
          const made = await deps.startSession({
            providerId: 'linear-dashboard',
            id: candidate.issue.identifier,
            // The host writes `<linked item id> <title>`, so the title here is the issue's own.
            title: candidate.issue.title,
            url: candidate.issue.url,
            kind: 'issue',
            data: { issueId: candidate.issue.id, identifier: candidate.issue.identifier },
            projectId: child.projectId,
            worktree: { kind: 'new', name: candidate.issue.branchName },
            navigation: 'preserve',
          });
          if (made.sessionId === null) throw new Error(made.failure ?? 'OpenChamber could not create the worktree.');
          directory = made.worktree?.directory ?? made.directory ?? null;
          // The worktree exists only with a session. Keep it, so the plan started here adopts it rather than
          // leaving an empty session beside a second one.
          if (directory) await deps.rememberPrepared?.(candidate.issue.identifier, { directory, sessionId: made.sessionId });
        }
        if (!directory) throw new Error('OpenChamber did not return the worktree directory.');
        child.worktreeDirectory = directory;
        child.worktreeReady = true;
        child.state = 'blocked';
        child.notice = `Worktree ready in ${child.projectName ?? 'the project'}. Start its plan from this dialog or with a coordinator.`;
        delete child.error;
        candidate.child.worktreeDirectory = directory;
        candidate.child.worktreeReady = true;
        candidate.child.notice = child.notice;
        delete candidate.child.error;
      } catch (error) {
        child.state = 'blocked';
        child.error = `Could not prepare the worktree: ${failureText(error)}`;
      }
      await deps.setState(parent.identifier, state);
    }
    return state;
  } finally {
    preparing.delete(parent.identifier);
  }
};

/** Whether Start plan can safely run: the worktree exists, no plan is ready, and any existing session is idle. */
export const canStartLocalPlan = (child: CoordinationChild): boolean =>
  !child.planReady && Boolean(child.worktreeReady && child.worktreeDirectory) && (!child.planSessionId || child.planStartable === true);

type LocalPlanDeps = {
  startPlan: (issue: IssueDetail, options: { worktree: false; move: true; existing: string; directoryHint: string; existingSession?: string }) => Promise<{ started: boolean; sessionId?: string; error?: string }>;
  getState: (identifier: string, scope?: CoordinationScope) => Promise<CoordinationState | null>;
  setState: (identifier: string, state: CoordinationState) => Promise<boolean>;
};

/** Starts local planning in worktrees prepared earlier. It never opens a session or starts a build. */
export const startCoordinationPlans = async (parent: IssueDetail, candidates: CoordinationCandidate[], deps?: LocalPlanDeps): Promise<CoordinationState> => {
  if (preparing.has(parent.identifier)) {
    const current = await deps?.getState(parent.identifier);
    if (current) return current;
  }
  if (running.has(parent.identifier)) throw new Error('Wait for the coordinated builds before starting more local plans.');
  const actual: LocalPlanDeps = deps ?? {
    startPlan: async (issue, options) => (await import('./start-session.ts')).startPlanFor(issue, options),
    getState: async (identifier, scope) => (await import('./storage.ts')).getCoordination(identifier, scope),
    setState: async (identifier, state) => (await import('./storage.ts')).setCoordination(identifier, state),
  };
  preparing.add(parent.identifier);
  try {
    const scope = candidates[0]?.child.scope ?? 'direct';
    const previous = await actual.getState(parent.identifier, scope);
    const compatible = previous && (previous.scope ?? 'direct') === scope ? previous : null;
    const before = new Map(compatible?.children.map((child) => [child.identifier, child]) ?? []);
    const state: CoordinationState = {
      identifier: parent.identifier,
      createdAt: compatible?.createdAt ?? Date.now(),
      updatedAt: Date.now(),
      scope,
      validation: 'pending',
      children: appendSavedBuilds(
        candidates.map(({ child }) => ({ ...child, ...before.get(child.identifier) })),
        compatible,
        candidates.some((candidate) => candidate.discoveryComplete === false),
      ),
    };
    for (const candidate of candidates) {
      const child = state.children.find((item) => item.identifier === candidate.child.identifier)!;
      // An existing session is continued only when it is idle without a finished plan. A running or waiting plan
      // must not get a second prompt, and a saved session with no fresh preview is left alone too.
      const directory = child.worktreeDirectory;
      if (!canStartLocalPlan(child) || !directory) continue;
      try {
        const outcome = await actual.startPlan(candidate.issue, {
          worktree: false,
          move: true,
          existing: directory,
          directoryHint: directory,
          ...(child.planSessionId ? { existingSession: child.planSessionId } : {}),
        });
        if (!outcome.started || !outcome.sessionId) throw new Error(outcome.error ?? 'OpenChamber did not start the local plan.');
        child.planSessionId = outcome.sessionId;
        child.planSessionTitle = `${child.identifier} plan`;
        child.planReady = false;
        child.planStartable = false;
        child.directory = directory;
        child.state = 'blocked';
        child.notice = 'Local plan started. Answer its questions, then refresh this dialog when the plan is ready.';
        delete child.error;
        candidate.child.planSessionId = outcome.sessionId;
        candidate.child.planSessionTitle = child.planSessionTitle;
        candidate.child.planStartable = false;
        candidate.child.directory = child.directory;
        candidate.child.notice = child.notice;
        delete candidate.child.error;
      } catch (error) {
        child.state = 'blocked';
        child.error = `Could not start the local plan: ${failureText(error)}`;
      }
      await actual.setState(parent.identifier, state);
    }
    return state;
  } finally {
    preparing.delete(parent.identifier);
  }
};

/** A partial discovery must not remove a build that is already done or still running. */
const appendSavedBuilds = (children: CoordinationChild[], previous: CoordinationState | null, incomplete: boolean): CoordinationChild[] => {
  if (!incomplete) return children;
  for (const old of previous?.children ?? []) {
    const activeOrDone = old.state === 'done' || ((old.state === 'running' || old.state === 'waiting') && old.buildSessionId);
    if (activeOrDone && !children.some((child) => child.identifier === old.identifier)) children.push(old);
  }
  return children;
};

/** Refreshing plans replaces stale blocked/failed states while preserving builds already done or in flight. */
export const mergeCoordination = (parent: IssueDetail, previous: CoordinationState | null, candidates: CoordinationCandidate[]): CoordinationState => {
  const scope = candidates[0]?.child.scope ?? previous?.scope ?? 'direct';
  const compatible = previous && (previous.scope ?? 'direct') === scope ? previous : null;
  const children = candidates.map(({ child }) => {
    const old = compatible?.children.find((item) => item.identifier === child.identifier);
    return old && (old.state === 'done' || ((old.state === 'running' || old.state === 'waiting') && old.buildSessionId)) ? { ...child, ...old } : child;
  });
  appendSavedBuilds(children, compatible, candidates.some((candidate) => candidate.discoveryComplete === false));
  return {
    identifier: parent.identifier,
    createdAt: compatible?.createdAt ?? Date.now(),
    updatedAt: Date.now(),
    scope,
    validation: 'pending',
    children,
  };
};

export const refreshCoordination = async (parent: IssueDetail, candidates: CoordinationCandidate[], scopeMode?: CoordinationScope, discoveryComplete = true): Promise<CoordinationState | null> => {
  if (!discoveryComplete) return null;
  const storage = await import('./storage.ts');
  const scope = scopeMode ?? candidates[0]?.child.scope ?? 'direct';
  const previous = await storage.getCoordination(parent.identifier, scope);
  if (!previous) return null;
  const next = mergeCoordination(parent, previous, candidates);
  await storage.setCoordination(parent.identifier, next);
  return next;
};

export const coordinationSummary = (state: CoordinationState | null): { done: number; total: number; active: boolean; failed: boolean } => ({
  done: state?.children.filter((child) => child.state === 'done').length ?? 0,
  total: state?.children.length ?? 0,
  active: state?.children.some((child) => child.state === 'running' || child.state === 'waiting') ?? false,
  failed: state?.children.some((child) => child.state === 'failed' || child.state === 'blocked') ?? false,
});

/** Up to two identifiers by name; more by count. */
const identifiers = (children: readonly CoordinationChild[]): string =>
  children.length <= 2 ? children.map((child) => child.identifier).join(', ') : `${children.length}`;

/** The colour a coordination run carries: what needs attention first, then what is moving, then all done. */
export type CoordinationTone = 'primary' | 'info' | 'success' | 'warning' | 'error';

export const coordinationTone = (state: CoordinationState | null): CoordinationTone => {
  if (!state || state.children.length === 0) return 'primary';
  if (state.children.some((child) => child.state === 'failed' || child.state === 'blocked')) return 'error';
  if (state.children.some((child) => child.state === 'waiting')) return 'warning';
  if (state.children.some((child) => child.state === 'running')) return 'info';
  return state.children.every((child) => child.state === 'done') ? 'success' : 'primary';
};

/**
 * One line for the Plan & Build card and the dialog: what the child builds are doing now, naming the ones the
 * reader can act on. Counts alone leave a running child looking finished.
 */
export const coordinationLabel = (state: CoordinationState | null): string => {
  if (!state || state.children.length === 0) return '';
  const done = state.children.filter((child) => child.state === 'done').length;
  const total = state.children.length;
  const running = state.children.filter((child) => child.state === 'running');
  const waiting = state.children.filter((child) => child.state === 'waiting');
  const failed = state.children.filter((child) => child.state === 'failed' || child.state === 'blocked');
  if (running.length > 0) return `${done}/${total} child builds · ${identifiers(running)} building`;
  if (waiting.length > 0) return `${done}/${total} child builds · ${identifiers(waiting)} needs you`;
  if (failed.length > 0) return `${done}/${total} child builds · ${identifiers(failed)} ${failed.length === 1 ? 'needs' : 'need'} attention`;
  if (done === 0 && !state.children.some((child) => child.buildSessionId)) return `${total} child builds ready`;
  return `${done}/${total} child builds done`;
};

const sourceOf = (child: CoordinationChild): BuildSource => ({
  sessionId: child.planSessionId,
  directory: child.directory,
  title: child.planSessionTitle,
  agent: 'plan',
  inWorktree: true,
  updatedAt: 0,
});

/** A build session and every session nested under it, the way a lead starts its child build. */
export type BuildTree = { root: GuestSessionRecord; sessions: GuestSessionRecord[] };

/**
 * Reads the build's session and its descendants from the project that holds it. A lead's build runs as a child
 * session, so the session the build started in is not always the one doing the work.
 */
const readBuildTree = async (sessionId: string): Promise<BuildTree | null> => {
  const { host } = await import('./host.ts');
  const projects = (await host.listProjects())?.projects ?? [];
  for (const project of projects) {
    const sessions = (await host.listSessions(project.id))?.sessions ?? [];
    const root = sessions.find((session) => session.id === sessionId);
    if (!root) continue;
    const children = new Map<string, GuestSessionRecord[]>();
    for (const session of sessions) {
      if (!session.parentId || session.archivedAt !== null) continue;
      const list = children.get(session.parentId) ?? [];
      list.push(session);
      children.set(session.parentId, list);
    }
    const tree = [root];
    const seen = new Set([root.id]);
    for (let at = 0; at < tree.length; at += 1) {
      for (const child of children.get(tree[at]!.id) ?? []) {
        if (seen.has(child.id)) continue;
        seen.add(child.id);
        tree.push(child);
      }
    }
    return { root, sessions: tree };
  }
  return null;
};

/** Activities that mean the build is still working, and ones that mean it waits on the user. */
const BUSY = new Set<GuestSessionRecord['activity']>(['running', 'retrying']);
const WAITING = new Set<GuestSessionRecord['activity']>(['waiting-question', 'waiting-permission']);
/** Polls a tree must stay idle and unchanged: a lead hands its build to a child a moment after its own turn ends. */
const IDLE_POLLS = 3;
/** Polls a nested session the host has not observed yet may hold a build open before it counts as idle. */
const UNSETTLED_POLLS = 20;

/** A nested session with no activity and no outcome yet: a build child that may already be working. */
const unsettled = (tree: BuildTree): boolean =>
  tree.sessions.some((session) => session.id !== tree.root.id && session.outcome === null && session.activity === 'unknown');

export const buildIsActive = (tree: BuildTree | null): boolean =>
  tree?.sessions.some((session) => BUSY.has(session.activity) || WAITING.has(session.activity)) || Boolean(tree && unsettled(tree));

type CoordinationDeps = {
  startBuild: (issue: IssueDetail, source: BuildSource, options: { move: boolean; post: boolean }) => Promise<{ sessionId: string }>;
  readBuildTree: (sessionId: string) => Promise<BuildTree | null>;
  readChanges: (identifier: string) => Promise<CoordinationChange[]>;
  getState: (identifier: string, scope?: CoordinationScope) => Promise<CoordinationState | null>;
  setState: (identifier: string, state: CoordinationState) => Promise<boolean>;
  delay: (ms: number) => Promise<void>;
};

/** Moves one child's row to another state, writing only when it changes. */
const markChild = async (parent: string, identifier: string, scope: CoordinationScope, deps: CoordinationDeps, patch: Partial<Pick<CoordinationChild, 'state' | 'error'>>): Promise<void> => {
  const current = await deps.getState(parent, scope);
  const row = current?.children.find((item) => item.identifier === identifier);
  if (!current || !row) return;
  if (Object.entries(patch).every(([key, value]) => row[key as 'state' | 'error'] === value)) return;
  Object.assign(row, patch);
  await deps.setState(parent, current);
};

const waitForBuild = async (parent: string, child: CoordinationChild, deps: CoordinationDeps): Promise<'done' | 'failed'> => {
  let missing = 0;
  let idlePolls = 0;
  let known = '';
  let waiting = false;
  for (;;) {
    try {
      const tree = child.buildSessionId ? await deps.readBuildTree(child.buildSessionId) : null;
      if (!tree) {
        missing += 1;
        if (missing >= 20) return 'failed';
      } else {
        missing = 0;
        // A lead hands the build to a child session: the root says nothing until that child is part of the tree.
        if (tree.root.outcome === 'failed') return 'failed';
        const waitsOnUser = tree.sessions.some((session) => WAITING.has(session.activity));
        if (waitsOnUser !== waiting) {
          waiting = waitsOnUser;
          await markChild(parent, child.identifier, child.scope ?? 'direct', deps, { state: waitsOnUser ? 'waiting' : 'running' });
        }
        const busy = tree.sessions.some((session) => BUSY.has(session.activity));
        const ids = tree.sessions.map((session) => session.id).sort().join(',');
        if (busy || ids !== known) {
          known = ids;
          idlePolls = 0;
        } else {
          idlePolls += 1;
        }
        const completed = tree.sessions.some((session) => session.outcome === 'completed');
        const settlePolls = unsettled(tree) ? UNSETTLED_POLLS : IDLE_POLLS;
        if (!busy && completed && idlePolls >= settlePolls) return 'done';
      }
    } catch {
      // A temporary host read failure retries while the build continues.
    }
    await deps.delay(3_000);
  }
};

const readChanges = async (identifier: string): Promise<CoordinationChange[]> => {
  const { gql } = await import('./linear.ts');
  const issue = (await gql<IssueDetailResult>(ISSUE_DETAIL, { id: identifier })).issue;
  return issue.links.nodes.map((link) => ({ link, change: changeOf(link) })).filter((entry) => entry.change)
    .map(({ link, change }) => ({ title: link.title, url: link.url, status: change!.status ?? null }));
};

const defaultDeps: CoordinationDeps = {
  startBuild: async (issue, source, options) => (await import('./start-build.ts')).startBuildFor(issue, source, options),
  readBuildTree,
  readChanges,
  getState: async (identifier, scope) => (await import('./storage.ts')).getCoordination(identifier, scope),
  setState: async (identifier, state) => (await import('./storage.ts')).setCoordination(identifier, state),
  delay: (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
};

/**
 * Starts and waits in dependency order. State is stored after every transition, so reopening Linear+ resumes a run.
 * A failed child blocks its dependents but does not stop unrelated branches. The parent stays open for final validation.
 */
export const runCoordination = async (parent: IssueDetail, candidates: CoordinationCandidate[], deps: CoordinationDeps = defaultDeps): Promise<CoordinationState> => {
  const scope = candidates[0]?.child.scope ?? 'direct';
  if (running.has(parent.identifier)) {
    const current = await deps.getState(parent.identifier, scope);
    if (current) return current;
  }
  running.add(parent.identifier);
  try {
    const previous = await deps.getState(parent.identifier, scope);
    const ordered = orderCoordination(candidates.map((candidate) => candidate.child)).ordered;
    const candidatesById = new Map(candidates.map((candidate) => [candidate.child.identifier, candidate]));
    const state = mergeCoordination(parent, previous, ordered.map((child) => candidatesById.get(child.identifier)!));
    await deps.setState(parent.identifier, state);
    for (const child of state.children) {
      if (child.state === 'done') {
        // A run saved before a fix, or a lead whose child build outlived its own turn, can say done while its tree
        // still works. Watch it again instead of skipping it.
        const tree = child.buildSessionId ? await deps.readBuildTree(child.buildSessionId).catch(() => null) : null;
        if (!buildIsActive(tree)) continue;
        child.state = 'running';
        delete child.error;
        await deps.setState(parent.identifier, state);
      }
      if (child.state === 'blocked') {
        await deps.setState(parent.identifier, state);
        continue;
      }
      const blockers = child.dependsOn.map((id) => state.children.find((item) => item.identifier === id)).filter((item) => item !== undefined);
      if (blockers.some((item) => item.state !== 'done')) {
        child.state = 'blocked';
        child.error = blockers.some((item) => item.state === 'failed') ? 'A dependency build failed.' : child.error ?? 'Dependencies are not complete.';
        await deps.setState(parent.identifier, state);
        continue;
      }
      try {
        if (!child.buildSessionId) {
          child.state = 'running';
          delete child.error;
          await deps.setState(parent.identifier, state);
          const candidate = candidates.find((item) => item.child.identifier === child.identifier)!;
          const outcome = await deps.startBuild(candidate.issue, sourceOf(child), { move: true, post: child.postPlan });
          child.buildSessionId = outcome.sessionId;
          await deps.setState(parent.identifier, state);
        }
        child.state = 'running';
        await deps.setState(parent.identifier, state);
        const result = await waitForBuild(parent.identifier, child, deps);
        child.state = result;
        if (result === 'done') child.changes = await deps.readChanges(child.identifier).catch(() => []);
        else child.error = 'The build session failed. Resume to retry it.';
        await deps.setState(parent.identifier, state);
      } catch (error) {
        child.state = 'failed';
        child.error = failureText(error);
        await deps.setState(parent.identifier, state);
      }
    }
    return state;
  } finally {
    running.delete(parent.identifier);
  }
};

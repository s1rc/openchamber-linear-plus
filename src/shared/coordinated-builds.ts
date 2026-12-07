// Coordinates builds for child issues that already have local plans. Each build starts from its own plan
// session and worktree, so a parent can span repositories without asking one session to edit outside its folder.
import type { GuestSessionRecord } from '@openchamber/sdk';
import { changeOf } from './format.ts';
import type { BuildSource } from './handoff-rules.ts';
import { ISSUE_DETAIL } from './queries.ts';
import type { IssueDetail, IssueDetailResult } from './types.ts';
import type { WorkflowAssessment } from './workflow-fit.ts';

export type CoordinationStateName = 'pending' | 'running' | 'waiting' | 'done' | 'failed' | 'blocked';
export type RegisteredProject = { id: string; name: string; directory: string; repository: string | null };
export type CoordinationChange = { title: string; url: string; status: string | null };
export type CoordinationChild = {
  identifier: string;
  title: string;
  directory: string;
  planSessionId: string;
  planSessionTitle: string;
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
};
export type CoordinationState = {
  identifier: string;
  createdAt: number;
  updatedAt: number;
  children: CoordinationChild[];
  validation: 'pending';
};

export type CoordinationCandidate = { issue: IssueDetail; source: BuildSource | null; child: CoordinationChild };

const DONE = new Set(['completed', 'canceled', 'duplicate']);

/** A child needs one target repository. Confirmed scope wins; one possible entry is usable with a warning. */
export const selectChildRepository = (scope: readonly { name: string; confirmed: boolean }[]): { repository: string | null; error?: string } => {
  const confirmed = scope.filter((repo) => repo.confirmed);
  if (confirmed.length === 1) return { repository: confirmed[0]!.name };
  if (confirmed.length > 1) return { repository: null, error: 'Multiple confirmed repositories. Split the child or leave one confirmed target.' };
  if (scope.length === 1) return { repository: scope[0]!.name };
  if (scope.length > 1) return { repository: null, error: 'Multiple possible repositories. Confirm one target on the child issue.' };
  return { repository: null, error: 'No target repository detected. Add or confirm one on the child issue.' };
};

export const matchRegisteredProject = (repository: string, projects: readonly RegisteredProject[]): RegisteredProject | null =>
  projects.find((project) => project.repository === repository) ?? null;

/**
 * Registered OpenChamber projects and their known git remotes. Detection stores remotes by project. Only the open
 * project's config is read directly, since the files grant does not allow reading arbitrary other projects.
 */
export const loadRegisteredProjects = async (): Promise<RegisteredProject[]> => {
  const [{ host, readyNow }, storage, { repoFromConfig }] = await Promise.all([
    import('./host.ts'), import('./storage.ts'), import('./detect.ts'),
  ]);
  const projects = (await host.listProjects())?.projects ?? [];
  const current = readyNow()?.directory ?? null;
  return Promise.all(projects.map(async (project) => {
    let repo = await storage.getRepo(`p:${project.id}`).catch(() => null);
    if (!repo && current === project.directory) {
      const config = await host.readFile('.git/config').then((result) => result?.content ?? null, () => null);
      repo = repoFromConfig(config);
      if (repo) await storage.setRepo(`p:${project.id}`, repo).catch(() => undefined);
    }
    return {
      id: project.id,
      name: project.name,
      directory: project.directory,
      repository: repo ? `${repo.host}/${repo.path}` : null,
    };
  }));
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

/** Reads open children and their existing local plans. No session or Linear write starts here. */
export const planCoordination = async (parent: IssueDetail, directory: string | null): Promise<CoordinationCandidate[]> => {
  const [linear, handoff, projects, scope, storage, cache, sessions] = await Promise.all([
    import('./linear.ts'), import('./handoff.ts'), loadRegisteredProjects(), import('./planning-scope.ts'), import('./storage.ts'), import('./cache.ts'), import('./start-session.ts'),
  ]);
  const { gql } = linear;
  const { findBuildSource, previewPlan } = handoff;
  const open = parent.children.nodes.filter((child) => !DONE.has(child.state.type)).slice(0, 12);
  const details = await Promise.all(open.map(async (child) => (await gql<IssueDetailResult>(ISSUE_DETAIL, { id: child.identifier })).issue));
  const candidates = await Promise.all(details.map(async (issue): Promise<CoordinationCandidate> => {
    const source = await findBuildSource(directory, issue.identifier).catch(() => null);
    const preview = source ? await previewPlan({ source, identifier: issue.identifier }).catch((error: unknown) => ({ error: failureText(error) })) : null;
    let project: RegisteredProject | null = null;
    let repository: string | null = null;
    let scopeError: string | undefined;
    if (source) {
      const found = await sessions.projectForDirectory(source.directory).catch(() => null);
      project = projects.find((item) => item.id === found?.id) ?? null;
      repository = project?.repository ?? null;
      if (!project) scopeError = `The plan worktree ${source.directory} is not in a registered OpenChamber project.`;
    } else {
      const discovery = await cache.load(scope.planningCacheKey(issue), () => scope.discoverIssuePlanning(issue)).catch(() => ({ repositories: [], relatedPlans: [] }));
      const preference = await storage.getScopePreference(issue.identifier);
      const selected = selectChildRepository(scope.applyScopePreference(discovery, preference));
      repository = selected.repository;
      scopeError = selected.error;
      project = repository ? matchRegisteredProject(repository, projects) : null;
      if (repository && !project) scopeError = `${repository} is not matched to an OpenChamber project. Add it as a project, or open its project once so Linear+ can detect the repository.`;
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
    return {
      issue,
      source,
      child: {
        identifier: issue.identifier,
        title: issue.title,
        directory: source?.directory ?? '',
        planSessionId: source?.sessionId ?? '',
        planSessionTitle: source?.title ?? '',
        postPlan: preview && !('error' in preview) ? preview.postPlan : false,
        ...(project ? { projectId: project.id, projectName: project.name } : {}),
        ...(repository ? { repository } : {}),
        ...(source ? { worktreeDirectory: source.directory, worktreeReady: true } : {}),
        dependsOn,
        state: error ? 'blocked' : 'pending',
        ...(error ? { error } : {}),
        workflow: preview && !('error' in preview) ? preview.workflow : null,
      },
    };
  }));
  const identifiers = new Set(candidates.map((candidate) => candidate.child.identifier));
  const { ordered, cycles } = orderCoordination(candidates.map((candidate) => candidate.child));
  const byId = new Map(candidates.map((candidate) => [candidate.child.identifier, candidate]));
  return ordered.map((child) => {
    const external = child.dependsOn.filter((dependency) => !identifiers.has(dependency));
    const error = child.error ?? (cycles.has(child.identifier)
      ? 'Dependency cycle inside this parent.'
      : external.length
        ? `Waiting on ${external.join(', ')} outside this parent.`
        : undefined);
    return { ...byId.get(child.identifier)!, child: { ...child, state: error ? 'blocked' : child.state, ...(error ? { error } : {}) } };
  });
};

type PrepareDeps = {
  listWorktrees: (projectId: string) => Promise<{ branch: string; directory: string; status: string }[]>;
  startSession: (input: Record<string, unknown>) => Promise<{ sessionId: string | null; directory?: string; worktree?: { directory: string } | null; failure?: string }>;
  getState: (identifier: string) => Promise<CoordinationState | null>;
  setState: (identifier: string, state: CoordinationState) => Promise<boolean>;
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
  getState: async (identifier) => (await import('./storage.ts')).getCoordination(identifier),
  setState: async (identifier, state) => (await import('./storage.ts')).setCoordination(identifier, state),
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
    const previous = await deps.getState(parent.identifier);
    const before = new Map(previous?.children.map((child) => [child.identifier, child]) ?? []);
    const state: CoordinationState = {
      identifier: parent.identifier,
      createdAt: previous?.createdAt ?? Date.now(),
      updatedAt: Date.now(),
      validation: 'pending',
      children: candidates.map(({ child }) => ({ ...child, ...before.get(child.identifier) })),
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
            title: `${candidate.issue.identifier} ${candidate.issue.title}`,
            url: candidate.issue.url,
            kind: 'issue',
            data: { issueId: candidate.issue.id, identifier: candidate.issue.identifier },
            projectId: child.projectId,
            worktree: { kind: 'new', name: candidate.issue.branchName },
            navigation: 'preserve',
          });
          if (made.sessionId === null) throw new Error(made.failure ?? 'OpenChamber could not create the worktree.');
          directory = made.worktree?.directory ?? made.directory ?? null;
        }
        if (!directory) throw new Error('OpenChamber did not return the worktree directory.');
        child.worktreeDirectory = directory;
        child.worktreeReady = true;
        child.state = 'blocked';
        child.notice = `Worktree ready in ${child.projectName ?? 'the project'}. Open the child and start its local plan.`;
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

type LocalPlanDeps = {
  startPlan: (issue: IssueDetail, options: { worktree: false; move: true; existing: string; directoryHint: string }) => Promise<{ started: boolean; sessionId?: string; error?: string }>;
  getState: (identifier: string) => Promise<CoordinationState | null>;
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
    getState: async (identifier) => (await import('./storage.ts')).getCoordination(identifier),
    setState: async (identifier, state) => (await import('./storage.ts')).setCoordination(identifier, state),
  };
  preparing.add(parent.identifier);
  try {
    const previous = await actual.getState(parent.identifier);
    const before = new Map(previous?.children.map((child) => [child.identifier, child]) ?? []);
    const state: CoordinationState = {
      identifier: parent.identifier,
      createdAt: previous?.createdAt ?? Date.now(),
      updatedAt: Date.now(),
      validation: 'pending',
      children: candidates.map(({ child }) => ({ ...child, ...before.get(child.identifier) })),
    };
    for (const candidate of candidates) {
      const child = state.children.find((item) => item.identifier === candidate.child.identifier)!;
      if (candidate.source || !child.worktreeReady || !child.worktreeDirectory || child.planSessionId) continue;
      try {
        const outcome = await actual.startPlan(candidate.issue, {
          worktree: false,
          move: true,
          existing: child.worktreeDirectory,
          directoryHint: child.worktreeDirectory,
        });
        if (!outcome.started || !outcome.sessionId) throw new Error(outcome.error ?? 'OpenChamber did not start the local plan.');
        child.planSessionId = outcome.sessionId;
        child.planSessionTitle = `${child.identifier} plan`;
        child.directory = child.worktreeDirectory;
        child.state = 'blocked';
        child.notice = 'Local plan started. Answer its questions, then refresh this dialog when the plan is ready.';
        delete child.error;
        candidate.child.planSessionId = outcome.sessionId;
        candidate.child.planSessionTitle = child.planSessionTitle;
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

/** Refreshing plans replaces stale blocked/failed states while preserving builds already done or in flight. */
export const mergeCoordination = (parent: IssueDetail, previous: CoordinationState | null, candidates: CoordinationCandidate[]): CoordinationState => ({
  identifier: parent.identifier,
  createdAt: previous?.createdAt ?? Date.now(),
  updatedAt: Date.now(),
  validation: 'pending',
  children: candidates.map(({ child }) => {
    const old = previous?.children.find((item) => item.identifier === child.identifier);
    return old && (old.state === 'done' || ((old.state === 'running' || old.state === 'waiting') && old.buildSessionId)) ? { ...child, ...old } : child;
  }),
});

export const refreshCoordination = async (parent: IssueDetail, candidates: CoordinationCandidate[]): Promise<CoordinationState | null> => {
  const storage = await import('./storage.ts');
  const previous = await storage.getCoordination(parent.identifier);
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

const sourceOf = (child: CoordinationChild): BuildSource => ({
  sessionId: child.planSessionId,
  directory: child.directory,
  title: child.planSessionTitle,
  agent: 'plan',
  inWorktree: true,
  updatedAt: 0,
});

const findSession = async (sessionId: string): Promise<GuestSessionRecord | null> => {
  const { host } = await import('./host.ts');
  const projects = (await host.listProjects())?.projects ?? [];
  for (const project of projects) {
    const sessions = (await host.listSessions(project.id))?.sessions ?? [];
    const found = sessions.find((session) => session.id === sessionId);
    if (found) return found;
  }
  return null;
};

type CoordinationDeps = {
  startBuild: (issue: IssueDetail, source: BuildSource, options: { move: boolean; post: boolean }) => Promise<{ sessionId: string }>;
  findSession: (sessionId: string) => Promise<GuestSessionRecord | null>;
  readChanges: (identifier: string) => Promise<CoordinationChange[]>;
  getState: (identifier: string) => Promise<CoordinationState | null>;
  setState: (identifier: string, state: CoordinationState) => Promise<boolean>;
  delay: (ms: number) => Promise<void>;
};

const waitForBuild = async (parent: string, child: CoordinationChild, deps: CoordinationDeps): Promise<'done' | 'failed'> => {
  let missing = 0;
  for (;;) {
    try {
      const session = child.buildSessionId ? await deps.findSession(child.buildSessionId) : null;
      if (!session) {
        missing += 1;
        if (missing >= 20) return 'failed';
      } else {
        missing = 0;
        if (session.outcome === 'failed') return 'failed';
        if (session.outcome === 'completed') return 'done';
        if (session.activity === 'waiting-question' || session.activity === 'waiting-permission') {
          const current = await deps.getState(parent);
          const row = current?.children.find((item) => item.identifier === child.identifier);
          if (current && row && row.state !== 'waiting') {
            row.state = 'waiting';
            await deps.setState(parent, current);
          }
        }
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
  findSession,
  readChanges,
  getState: async (identifier) => (await import('./storage.ts')).getCoordination(identifier),
  setState: async (identifier, state) => (await import('./storage.ts')).setCoordination(identifier, state),
  delay: (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
};

/**
 * Starts and waits in dependency order. State is stored after every transition, so reopening Linear+ resumes a run.
 * A failed child blocks its dependents but does not stop unrelated branches. The parent stays open for final validation.
 */
export const runCoordination = async (parent: IssueDetail, candidates: CoordinationCandidate[], deps: CoordinationDeps = defaultDeps): Promise<CoordinationState> => {
  if (running.has(parent.identifier)) {
    const current = await deps.getState(parent.identifier);
    if (current) return current;
  }
  running.add(parent.identifier);
  try {
    const previous = await deps.getState(parent.identifier);
    const ordered = orderCoordination(candidates.map((candidate) => candidate.child)).ordered;
    const candidatesById = new Map(candidates.map((candidate) => [candidate.child.identifier, candidate]));
    const state = mergeCoordination(parent, previous, ordered.map((child) => candidatesById.get(child.identifier)!));
    await deps.setState(parent.identifier, state);
    for (const child of state.children) {
      if (child.state === 'done') continue;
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

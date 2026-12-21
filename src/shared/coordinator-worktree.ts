// The parent issue's worktree for a coordinated run. Start coordinator runs the parent plan and build here,
// never in the repository's main checkout, and Create worktrees prepares it beside the child worktrees.
import { worktreeOnBranch } from './moves.ts';
import type { BuildSource } from './handoff-rules.ts';

export type CoordinatorWorktreeParent = {
  id: string;
  identifier: string;
  title: string;
  url: string;
  branchName?: string | null;
};

export type CoordinatorWorktreeEntry = { branch: string; directory: string; status: string };
export type CoordinatorWorktreeProject = { id: string; directory: string };

export type CoordinatorWorktreeState = {
  ready: boolean;
  directory: string | null;
  projectId: string | null;
  projectName?: string;
  branch: string | null;
  error?: string;
};

export type CoordinatorWorktreeStart = {
  sessionId: string | null;
  directory?: string;
  worktree?: { directory: string } | null;
  failure?: string;
};

export type CoordinatorWorktreeDeps = {
  projectForDirectory: (directory: string | null) => Promise<CoordinatorWorktreeProject | null>;
  listWorktrees: (projectId: string) => Promise<CoordinatorWorktreeEntry[]>;
  startSession: (input: Record<string, unknown>) => Promise<CoordinatorWorktreeStart>;
  rememberPrepared: (identifier: string, prepared: { directory: string; sessionId: string }) => Promise<unknown>;
  nameWorktree?: (input: { identifier: string; title: string; directory?: string | null; sessionId?: string | null; force?: boolean }) => Promise<unknown>;
};

const trimSlash = (value: string): string => value.replace(/\/+$/, '');
const branchKey = (value: string): string => value.trim().replace(/^refs\/heads\//i, '').toLowerCase();
const directoryLeaf = (value: string): string => trimSlash(value).split('/').filter(Boolean).pop() ?? '';

/** The plan or build source only when it already runs in the parent worktree, not the main checkout. */
export const sourceForWorktree = (source: BuildSource | null | undefined, directory: string | null | undefined): BuildSource | null =>
  source && directory && source.directory.startsWith('/') && trimSlash(source.directory) === trimSlash(directory) ? source : null;

const defaultDeps = async (): Promise<CoordinatorWorktreeDeps> => {
  const [{ host }, { projectForDirectory }, storage, { nameWorktree }] = await Promise.all([
    import('./host.ts'),
    import('./start-session.ts'),
    import('./storage.ts'),
    import('./worktree-name.ts'),
  ]);
  return {
    projectForDirectory: async (directory) => {
      const project = await projectForDirectory(directory);
      return project ? { id: project.id, directory: project.directory } : null;
    },
    listWorktrees: async (projectId) => ((await host.listWorktrees(projectId))?.worktrees ?? [])
      .map((worktree) => ({ branch: worktree.branch, directory: worktree.directory, status: worktree.status })),
    startSession: async (input) => host.startSession(input as never),
    rememberPrepared: async (identifier, prepared) => { await storage.setPreparedWorktree(identifier, prepared); },
    nameWorktree: async (input) => { await nameWorktree(input); },
  };
};

/**
 * Where the parent issue's worktree is, or why it is not ready. An existing worktree on the issue's branch is
 * reused; a linked session in the repository's main checkout does not count.
 */
export const coordinatorParentWorktree = async (
  parent: CoordinatorWorktreeParent,
  directory: string | null | undefined,
  source: BuildSource | null | undefined,
  deps?: CoordinatorWorktreeDeps,
): Promise<CoordinatorWorktreeState> => {
  const branch = parent.branchName?.trim() || null;
  if (!directory?.startsWith('/')) {
    return { ready: false, directory: null, projectId: null, branch, error: 'Open the parent project first, so the coordinator has a folder to run in.' };
  }
  const actual = deps ?? await defaultDeps();
  let project: CoordinatorWorktreeProject | null = null;
  try {
    project = await actual.projectForDirectory(directory);
  } catch {
    project = null;
  }
  if (!project) {
    return { ready: false, directory: null, projectId: null, branch, error: `No OpenChamber project matches ${directory}.` };
  }
  if (branch) {
    const worktrees = await actual.listWorktrees(project.id).catch(() => [] as CoordinatorWorktreeEntry[]);
    const existing = worktreeOnBranch(worktrees, branch);
    if (existing?.startsWith('/')) {
      return { ready: true, directory: trimSlash(existing), projectId: project.id, branch };
    }
    // A plan session that already runs in the parent issue's worktree counts, even if the host did not list it.
    // A worktree of another issue in the same project must not be taken for the parent's, or the run lands there.
    if (source?.inWorktree && source.directory.startsWith('/')) {
      const sourceDirectory = trimSlash(source.directory);
      const listed = worktrees.find((worktree) => trimSlash(worktree.directory) === sourceDirectory);
      // The worktree directory is named for the parent issue's branch when the worktree is made. A build may later
      // switch that worktree to its MR branch, so the directory still decides it is the parent's worktree.
      const namedForParent = branchKey(directoryLeaf(sourceDirectory)) === branchKey(branch);
      const sourceOnBranch = listed
        ? listed.status === 'ready' && (branchKey(listed.branch) === branchKey(branch) || namedForParent)
        : namedForParent;
      if (sourceOnBranch) {
        const sourceProject = await actual.projectForDirectory(sourceDirectory).catch(() => null);
        if (sourceProject?.id === project.id) {
          return { ready: true, directory: sourceDirectory, projectId: project.id, branch };
        }
      }
    }
  }
  if (!branch) {
    return { ready: false, directory: null, projectId: project.id, branch: null, error: 'This issue has no branch name, so no worktree can be made.' };
  }
  return { ready: false, directory: null, projectId: project.id, branch };
};

/** Creates the parent issue's worktree when it has none, with an empty linked session the plan can adopt. */
export const createCoordinatorParentWorktree = async (
  parent: CoordinatorWorktreeParent,
  directory: string | null | undefined,
  source: BuildSource | null | undefined,
  deps?: CoordinatorWorktreeDeps,
): Promise<CoordinatorWorktreeState & { directory: string; created: boolean }> => {
  const actual = deps ?? await defaultDeps();
  const state = await coordinatorParentWorktree(parent, directory, source, actual);
  if (state.ready && state.directory) return { ...state, directory: state.directory, created: false };
  if (state.error) throw new Error(state.error);
  if (!state.projectId || !state.branch) throw new Error('The parent issue needs a project and branch before its worktree can be made.');
  const made = await actual.startSession({
    providerId: 'linear-dashboard',
    id: parent.identifier,
    title: parent.title,
    url: parent.url,
    kind: 'issue',
    data: { issueId: parent.id, identifier: parent.identifier },
    projectId: state.projectId,
    worktree: { kind: 'new', name: state.branch },
    navigation: 'preserve',
  });
  if (made.sessionId === null) throw new Error(made.failure ?? 'OpenChamber could not create the parent worktree.');
  const madeDirectory = made.worktree?.directory ?? made.directory ?? '';
  if (!madeDirectory.startsWith('/')) throw new Error('OpenChamber did not return the parent worktree directory.');
  await actual.rememberPrepared(parent.identifier, { directory: madeDirectory, sessionId: made.sessionId });
  try {
    await actual.nameWorktree?.({ identifier: parent.identifier, title: parent.title, directory: madeDirectory, sessionId: made.sessionId, force: true });
  } catch {
    // The worktree exists; a naming failure must not block the run.
  }
  return { ready: true, directory: madeDirectory, projectId: state.projectId, branch: state.branch, created: true };
};

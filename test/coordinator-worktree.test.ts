import { describe, expect, test } from 'bun:test';
import {
  coordinatorParentWorktree, createCoordinatorParentWorktree, sourceForWorktree,
  type CoordinatorWorktreeDeps,
} from '../src/shared/coordinator-worktree.ts';
import type { BuildSource } from '../src/shared/handoff-rules.ts';

const parent = {
  id: 'i-4325',
  identifier: 'INF-4325',
  title: 'Adopt Influencer production us-east-1 in Argo',
  url: 'https://linear.app/teamworks/issue/INF-4325/adopt-influencer-production-us-east-1-in-argo',
  branchName: 'inf-4325-adopt-influencer-production-us-east-1-in-argo',
};
const repo = '/Users/Matt/Development/Influencer/inflcr-argo';
const worktree = '/Users/Matt/.local/share/opencode/worktree/abc/inf-4325-adopt-influencer-production-us-east-1-in-argo';
const source = (over: Partial<BuildSource> = {}): BuildSource => ({
  sessionId: 'ses_linked', directory: repo, title: 'Linear parent-child check', agent: 'build', inWorktree: false, updatedAt: 10, ...over,
});

const deps = (over: Partial<CoordinatorWorktreeDeps> = {}) => {
  const sessions: Record<string, unknown>[] = [];
  const prepared: { identifier: string; directory: string; sessionId: string }[] = [];
  const named: Record<string, unknown>[] = [];
  const actual: CoordinatorWorktreeDeps = {
    projectForDirectory: async (directory) => directory === repo || directory === worktree ? { id: 'p-argo', directory: repo } : null,
    listWorktrees: async () => [{ branch: parent.branchName, directory: worktree, status: 'ready' }],
    startSession: async (input) => {
      sessions.push(input);
      return { sessionId: 'ses_empty', directory: worktree, worktree: { directory: worktree } };
    },
    rememberPrepared: async (identifier, value) => { prepared.push({ identifier, ...value }); },
    nameWorktree: async (input) => { named.push(input); },
    ...over,
  };
  return { actual, sessions, prepared, named };
};

describe('coordinator parent worktree', () => {
  test('reuses the worktree already on the parent issue branch', async () => {
    const { actual, sessions, prepared, named } = deps();
    const state = await coordinatorParentWorktree(parent, repo, source(), actual);
    expect(state).toMatchObject({ ready: true, directory: worktree, projectId: 'p-argo', branch: parent.branchName });
    const result = await createCoordinatorParentWorktree(parent, repo, source(), actual);
    expect(result).toMatchObject({ ready: true, directory: worktree, created: false });
    expect(sessions).toEqual([]);
    expect(prepared).toEqual([]);
    expect(named).toEqual([]);
  });

  test('a linked session in the main checkout is not a parent worktree', async () => {
    const { actual, sessions, prepared, named } = deps({ listWorktrees: async () => [] });
    expect(await coordinatorParentWorktree(parent, repo, source(), actual)).toMatchObject({ ready: false, directory: null });
    const result = await createCoordinatorParentWorktree(parent, repo, source(), actual);
    expect(result).toMatchObject({ ready: true, directory: worktree, created: true });
    expect(sessions).toHaveLength(1);
    expect(sessions[0]).toMatchObject({
      projectId: 'p-argo',
      id: 'INF-4325',
      worktree: { kind: 'new', name: parent.branchName },
      navigation: 'preserve',
    });
    expect(prepared).toEqual([{ identifier: 'INF-4325', directory: worktree, sessionId: 'ses_empty' }]);
    expect(named[0]).toMatchObject({ identifier: 'INF-4325', directory: worktree, sessionId: 'ses_empty', force: true });
  });

  test('a plan session already in a worktree of the parent project counts', async () => {
    const { actual } = deps({ listWorktrees: async () => [] });
    const state = await coordinatorParentWorktree(parent, repo, source({ directory: worktree, inWorktree: true }), actual);
    expect(state).toMatchObject({ ready: true, directory: worktree, projectId: 'p-argo' });
  });

  test('a parent worktree whose branch was switched to an MR branch still counts, and is not created again', async () => {
    const { actual, sessions } = deps({
      listWorktrees: async () => [{ branch: 'nil-936-document-promotion-process', directory: worktree, status: 'ready' }],
    });
    const state = await coordinatorParentWorktree(parent, repo, source({ directory: worktree, inWorktree: true }), actual);
    expect(state).toMatchObject({ ready: true, directory: worktree, projectId: 'p-argo' });
    const result = await createCoordinatorParentWorktree(parent, repo, source({ directory: worktree, inWorktree: true }), actual);
    expect(result).toMatchObject({ ready: true, directory: worktree, created: false });
    expect(sessions).toEqual([]);
  });

  test('a plan session in another issue\'s worktree does not become the parent worktree', async () => {
    const usWorktree = '/Users/Matt/.local/share/opencode/worktree/abc/inf-4325-adopt-influencer-production-us-east-1-in-argo';
    const auParent = {
      ...parent,
      id: 'i-4326',
      identifier: 'INF-4326',
      title: 'Adopt Influencer production ap-southeast-2 and validate release controls',
      url: 'https://linear.app/teamworks/issue/INF-4326/adopt-influencer-production-ap-southeast-2-and-validate-release',
      branchName: 'inf-4326-adopt-influencer-production-ap-southeast-2-and',
    };
    const auWorktree = '/Users/Matt/.local/share/opencode/worktree/abc/inf-4326-adopt-influencer-production-ap-southeast-2-and';
    const listed = deps({
      listWorktrees: async () => [{ branch: parent.branchName, directory: usWorktree, status: 'ready' }],
      startSession: async (input) => {
        expect(input).toMatchObject({ worktree: { kind: 'new', name: auParent.branchName } });
        return { sessionId: 'ses_au', directory: auWorktree, worktree: { directory: auWorktree } };
      },
    });
    const sourceInUs = source({ directory: usWorktree, inWorktree: true });
    expect(await coordinatorParentWorktree(auParent, repo, sourceInUs, listed.actual)).toMatchObject({ ready: false, directory: null, branch: auParent.branchName });
    expect(await createCoordinatorParentWorktree(auParent, repo, sourceInUs, listed.actual)).toMatchObject({ ready: true, directory: auWorktree, created: true });
    const unlisted = deps({
      listWorktrees: async () => [],
      startSession: async () => ({ sessionId: 'ses_au', directory: auWorktree, worktree: { directory: auWorktree } }),
    });
    expect(await coordinatorParentWorktree(auParent, repo, sourceInUs, unlisted.actual)).toMatchObject({ ready: false, directory: null });
  });

  test('a source only belongs to the worktree it runs in', () => {
    expect(sourceForWorktree(source(), worktree)).toBeNull();
    expect(sourceForWorktree(source(), repo)).not.toBeNull();
    expect(sourceForWorktree(source({ directory: `${worktree}/` }), worktree)?.sessionId).toBe('ses_linked');
    expect(sourceForWorktree(null, worktree)).toBeNull();
  });

  test('names a missing project or branch instead of choosing the main checkout', async () => {
    const { actual } = deps({ projectForDirectory: async () => null });
    expect(await coordinatorParentWorktree(parent, repo, source(), actual)).toMatchObject({ ready: false, error: expect.stringContaining('No OpenChamber project') });
    await expect(createCoordinatorParentWorktree(parent, repo, source(), actual)).rejects.toThrow('No OpenChamber project');
    const noBranch = deps({ listWorktrees: async () => [] });
    expect(await coordinatorParentWorktree({ ...parent, branchName: '' }, repo, null, noBranch.actual)).toMatchObject({ ready: false, error: expect.stringContaining('no branch name') });
  });
});

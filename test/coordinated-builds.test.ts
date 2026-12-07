import { describe, expect, test } from 'bun:test';
import { coordinationSummary, matchRegisteredProject, mergeCoordination, orderCoordination, prepareCoordinationWorktrees, runCoordination, selectChildRepository, startCoordinationPlans } from '../src/shared/coordinated-builds.ts';
import type { CoordinationCandidate, CoordinationState } from '../src/shared/coordinated-builds.ts';
import type { IssueDetail } from '../src/shared/types.ts';

type Deps = NonNullable<Parameters<typeof runCoordination>[2]>;

const candidate = (identifier: string, dependsOn: string[] = []): CoordinationCandidate => ({
  issue: { identifier, title: identifier } as unknown as IssueDetail,
  source: null,
  child: {
    identifier, title: identifier, directory: `/work/${identifier.toLowerCase()}`, planSessionId: `plan_${identifier}`, planSessionTitle: `${identifier} plan`,
    postPlan: false, dependsOn, state: 'pending', workflow: null,
  },
});

const fakeDeps = (started: string[], outcomes: Record<string, 'completed' | 'failed'>, stored: Record<string, unknown>): Deps => ({
  startBuild: async (issue) => {
    started.push(issue.identifier);
    return { sessionId: `ses_${issue.identifier}`, target: null, moved: false, moveError: null, posted: false, postedDocument: false };
  },
  findSession: async (id) => outcomes[id] ? ({ id, outcome: outcomes[id], activity: 'idle' } as never) : null,
  readChanges: async () => [],
  getState: async (identifier) => stored[identifier] ? structuredClone(stored[identifier]) as never : null,
  setState: async (identifier, state) => { stored[identifier] = structuredClone(state); return true; },
  delay: async () => undefined,
});

describe('coordinated builds', () => {
  test('orders children by their dependencies and keeps unrelated work available', () => {
    const items = [
      { identifier: 'INF-3', dependsOn: ['INF-1'] },
      { identifier: 'INF-1', dependsOn: [] },
      { identifier: 'INF-2', dependsOn: ['INF-1'] },
      { identifier: 'INF-4', dependsOn: [] },
    ];
    const result = orderCoordination(items);
    expect(result.ordered.map((item) => item.identifier)).toEqual(['INF-1', 'INF-3', 'INF-2', 'INF-4']);
    expect(result.cycles.size).toBe(0);
  });

  test('reports dependency cycles instead of pretending they are runnable', () => {
    const result = orderCoordination([
      { identifier: 'INF-1', dependsOn: ['INF-2'] },
      { identifier: 'INF-2', dependsOn: ['INF-1'] },
      { identifier: 'INF-3', dependsOn: [] },
    ]);
    expect([...result.cycles].sort()).toEqual(['INF-1', 'INF-2']);
    expect(result.ordered.map((item) => item.identifier)).toContain('INF-3');
  });

  test('summarizes parent progress, active work, and failed or blocked children', () => {
    const state: CoordinationState = {
      identifier: 'INF-1', createdAt: 1, updatedAt: 1, validation: 'pending',
      children: [
        { identifier: 'INF-2', title: '', directory: '', planSessionId: '', planSessionTitle: '', postPlan: false, dependsOn: [], state: 'done' },
        { identifier: 'INF-3', title: '', directory: '', planSessionId: '', planSessionTitle: '', postPlan: false, dependsOn: [], state: 'running' },
        { identifier: 'INF-4', title: '', directory: '', planSessionId: '', planSessionTitle: '', postPlan: false, dependsOn: [], state: 'failed' },
      ],
    };
    expect(coordinationSummary(state)).toEqual({ done: 1, total: 3, active: true, failed: true });
    expect(coordinationSummary(null)).toEqual({ done: 0, total: 0, active: false, failed: false });
  });

  test('refresh replaces a stale local-plan block but preserves a completed build', () => {
    const previous: CoordinationState = {
      identifier: 'INF-1', createdAt: 1, updatedAt: 1, validation: 'pending',
      children: [
        { ...candidate('INF-2').child, state: 'blocked', notice: 'Local plan started.' },
        { ...candidate('INF-3').child, state: 'done', buildSessionId: 'ses_done' },
      ],
    };
    const merged = mergeCoordination({ identifier: 'INF-1' } as IssueDetail, previous, [candidate('INF-2'), candidate('INF-3')]);
    expect(merged.children[0]?.state).toBe('pending');
    expect(merged.children[0]?.notice).toBeUndefined();
    expect(merged.children[1]).toMatchObject({ state: 'done', buildSessionId: 'ses_done' });
  });

  test('requires one target repository and matches it to a registered project', () => {
    expect(selectChildRepository([{ name: 'gitlab.com/acme/api', confirmed: true }])).toEqual({ repository: 'gitlab.com/acme/api' });
    expect(selectChildRepository([{ name: 'gitlab.com/acme/api', confirmed: false }])).toEqual({ repository: 'gitlab.com/acme/api' });
    expect(selectChildRepository([{ name: 'gitlab.com/acme/api', confirmed: true }, { name: 'gitlab.com/acme/web', confirmed: true }]).error).toContain('Multiple confirmed');
    expect(selectChildRepository([]).error).toContain('No target repository');
    expect(matchRegisteredProject('gitlab.com/acme/api', [{ id: 'p1', name: 'API', directory: '/work/api', repository: 'gitlab.com/acme/api' }])?.id).toBe('p1');
    expect(matchRegisteredProject('gitlab.com/acme/web', [{ id: 'p1', name: 'API', directory: '/work/api', repository: 'gitlab.com/acme/api' }])).toBeNull();
  });

  test('prepares a missing worktree in the child project without starting a plan or build', async () => {
    const child = candidate('INF-2');
    child.issue.branchName = 'inf-2-local-work';
    child.issue.url = 'https://linear.app/acme/issue/INF-2';
    child.issue.id = 'i2';
    child.child.state = 'blocked';
    child.child.planSessionId = '';
    child.child.projectId = 'p-api';
    child.child.projectName = 'API';
    child.child.repository = 'gitlab.com/acme/api';
    const calls: Record<string, unknown>[] = [];
    let stored: CoordinationState | null = null;
    const deps: NonNullable<Parameters<typeof prepareCoordinationWorktrees>[2]> = {
      listWorktrees: async () => [],
      startSession: async (input) => { calls.push(input); return { sessionId: 'ses_empty', directory: '/wt/inf-2', worktree: { directory: '/wt/inf-2' } }; },
      getState: async () => stored,
      setState: async (_id, state) => { stored = structuredClone(state); return true; },
    };
    const result = await prepareCoordinationWorktrees({ identifier: 'INF-1' } as IssueDetail, [child], deps);
    expect(calls).toHaveLength(1);
    expect(calls[0]).toMatchObject({ projectId: 'p-api', worktree: { kind: 'new', name: 'inf-2-local-work' }, navigation: 'preserve' });
    expect(result.children[0]).toMatchObject({ worktreeReady: true, worktreeDirectory: '/wt/inf-2', state: 'blocked' });
    expect(result.children[0]?.notice).toContain('start its local plan');
  });

  test('starts a local plan in the prepared worktree without opening it or starting a build', async () => {
    const child = candidate('INF-2');
    child.child.state = 'blocked';
    child.child.planSessionId = '';
    child.child.worktreeReady = true;
    child.child.worktreeDirectory = '/wt/inf-2';
    const options: unknown[] = [];
    let stored: CoordinationState | null = null;
    const result = await startCoordinationPlans({ identifier: 'INF-1' } as IssueDetail, [child], {
      startPlan: async (_issue, input) => { options.push(input); return { started: true, sessionId: 'ses_plan' }; },
      getState: async () => stored,
      setState: async (_id, state) => { stored = structuredClone(state); return true; },
    });
    expect(options).toEqual([{ worktree: false, move: true, existing: '/wt/inf-2', directoryHint: '/wt/inf-2' }]);
    expect(result.children[0]).toMatchObject({ planSessionId: 'ses_plan', directory: '/wt/inf-2', state: 'blocked' });
    expect(result.children[0]?.notice).toContain('Local plan started');
  });

  test('runs each child in its own plan directory and waits before starting dependents', async () => {
    const started: string[] = [];
    const stored: Record<string, unknown> = {};
    const deps = fakeDeps(started, { 'ses_INF-2': 'completed', 'ses_INF-3': 'completed' }, stored);
    const parent = { identifier: 'INF-1' } as IssueDetail;
    const result = await runCoordination(parent, [candidate('INF-3', ['INF-2']), candidate('INF-2')], deps);
    expect(started).toEqual(['INF-2', 'INF-3']);
    expect(result.children.map((child) => child.state)).toEqual(['done', 'done']);
    expect(result.children.map((child) => child.directory)).toEqual(['/work/inf-2', '/work/inf-3']);
  });

  test('a child blocked before the run never starts a build', async () => {
    const started: string[] = [];
    const stored: Record<string, unknown> = {};
    const deps = fakeDeps(started, { 'ses_INF-2': 'completed' }, stored);
    const blocked = candidate('INF-4');
    blocked.child.state = 'blocked';
    blocked.child.error = 'Plan needed.';
    const result = await runCoordination({ identifier: 'INF-1' } as IssueDetail, [candidate('INF-2'), blocked], deps);
    expect(started).toEqual(['INF-2']);
    expect(result.children.find((child) => child.identifier === 'INF-4')?.state).toBe('blocked');
  });

  test('a failed child blocks its dependent and leaves a resumable failed state', async () => {
    const started: string[] = [];
    const stored: Record<string, unknown> = {};
    const deps = fakeDeps(started, { 'ses_INF-2': 'failed' }, stored);
    const parent = { identifier: 'INF-1' } as IssueDetail;
    const result = await runCoordination(parent, [candidate('INF-2'), candidate('INF-3', ['INF-2'])], deps);
    expect(started).toEqual(['INF-2']);
    expect(result.children.find((child) => child.identifier === 'INF-2')?.state).toBe('failed');
    expect(result.children.find((child) => child.identifier === 'INF-3')?.state).toBe('blocked');
    expect(coordinationSummary(result).failed).toBe(true);
  });
});

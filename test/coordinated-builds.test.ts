import { describe, expect, test } from 'bun:test';
import { acceptPlanSource, canStartLocalPlan, coordinationLabel, coordinationSummary, coordinationTone, matchRegisteredProject, routePlanSession, mergeCoordination, orderCoordination, prepareCoordinationWorktrees, runCoordination, selectChildRepository, startCoordinationPlans } from '../src/shared/coordinated-builds.ts';
import type { CoordinationCandidate, CoordinationState } from '../src/shared/coordinated-builds.ts';
import type { IssueDetail } from '../src/shared/types.ts';

type Deps = NonNullable<Parameters<typeof runCoordination>[2]>;
type Tree = NonNullable<Awaited<ReturnType<Deps['readBuildTree']>>>;

const candidate = (identifier: string, dependsOn: string[] = []): CoordinationCandidate => ({
  issue: { identifier, title: identifier } as unknown as IssueDetail,
  source: null,
  child: {
    identifier, title: identifier, directory: `/work/${identifier.toLowerCase()}`, planSessionId: `plan_${identifier}`, planSessionTitle: `${identifier} plan`,
    postPlan: false, dependsOn, state: 'pending', workflow: null,
  },
});

const session = (id: string, outcome: 'completed' | 'failed' | null, activity: string, parentId: string | null = null) =>
  ({ id, parentId, outcome, activity, archivedAt: null } as never);
const tree = (root: ReturnType<typeof session>, ...children: ReturnType<typeof session>[]): Tree => ({ root, sessions: [root, ...children] });
const finished = (id: string): Tree => tree(session(id, 'completed', 'idle'));

const fakeDeps = (started: string[], trees: Record<string, Tree>, stored: Record<string, unknown>): Deps => ({
  startBuild: async (issue) => {
    started.push(issue.identifier);
    return { sessionId: `ses_${issue.identifier}`, target: null, moved: false, moveError: null, posted: false, postedDocument: false };
  },
  readBuildTree: async (id) => trees[id] ?? null,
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

  test('does not mix a saved direct-child run into a subtree run', () => {
    const previous: CoordinationState = {
      identifier: 'INF-1', createdAt: 1, updatedAt: 1, validation: 'pending', scope: 'direct',
      children: [{ ...candidate('INF-2').child, state: 'done', buildSessionId: 'ses_direct' }],
    };
    const leaf = candidate('INF-2');
    leaf.child.scope = 'subtree';
    leaf.child.path = ['INF-9'];
    leaf.child.depth = 2;
    const merged = mergeCoordination({ identifier: 'INF-1' } as IssueDetail, previous, [leaf]);
    expect(merged.scope).toBe('subtree');
    expect(merged.children[0]).toMatchObject({ state: 'pending', path: ['INF-9'], depth: 2 });
    expect(merged.children[0]?.buildSessionId).toBeUndefined();
  });

  test('partial discovery preserves saved builds that could not be read', () => {
    const previous: CoordinationState = {
      identifier: 'INF-1', createdAt: 1, updatedAt: 1, validation: 'pending', scope: 'direct',
      children: [
        { ...candidate('INF-2').child, state: 'done' },
        { ...candidate('INF-3').child, state: 'running', buildSessionId: 'ses_running' },
      ],
    };
    const partial = candidate('INF-4');
    partial.discoveryComplete = false;
    const merged = mergeCoordination({ identifier: 'INF-1' } as IssueDetail, previous, [partial]);
    expect(merged.children.map((child) => child.identifier)).toEqual(['INF-4', 'INF-2', 'INF-3']);
    expect(merged.children[2]?.buildSessionId).toBe('ses_running');
  });

  test('orders leaves across different umbrella branches by their formal dependencies', () => {
    const result = orderCoordination([
      { identifier: 'INF-4640', dependsOn: ['INF-4638'] },
      { identifier: 'INF-4639', dependsOn: [] },
      { identifier: 'INF-4638', dependsOn: ['INF-4637'] },
      { identifier: 'INF-4637', dependsOn: [] },
    ]);
    expect(result.ordered.map((item) => item.identifier)).toEqual(['INF-4637', 'INF-4638', 'INF-4640', 'INF-4639']);
    expect(result.cycles.size).toBe(0);
  });

  test('names the child builds that are working, waiting or failed', () => {
    const state = (children: CoordinationState['children']): CoordinationState => ({ identifier: 'INF-1', createdAt: 0, updatedAt: 0, validation: 'pending', children });
    const child = (identifier: string, name: CoordinationState['children'][number]['state']) => ({ ...candidate(identifier).child, state: name });
    expect(coordinationLabel(null)).toBe('');
    expect(coordinationLabel(state([]))).toBe('');
    expect(coordinationLabel(state([child('INF-2', 'done'), child('INF-3', 'running')]))).toBe('1/2 child builds · INF-3 building');
    expect(coordinationLabel(state([child('INF-2', 'done'), child('INF-3', 'waiting')]))).toBe('1/2 child builds · INF-3 needs you');
    expect(coordinationLabel(state([child('INF-2', 'done'), child('INF-3', 'failed')]))).toBe('1/2 child builds · INF-3 needs attention');
    expect(coordinationLabel(state([child('INF-2', 'done'), child('INF-3', 'done')]))).toBe('2/2 child builds done');
    expect(coordinationLabel(state([child('INF-2', 'pending'), child('INF-3', 'pending')]))).toBe('2 child builds ready');
    expect(coordinationLabel(state([child('INF-2', 'running'), child('INF-3', 'running'), child('INF-4', 'running')]))).toBe('0/3 child builds · 3 building');
  });

  test('the card takes the colour of what the child builds are doing', () => {
    const state = (children: CoordinationState['children']): CoordinationState => ({ identifier: 'INF-1', createdAt: 0, updatedAt: 0, validation: 'pending', children });
    const child = (identifier: string, name: CoordinationState['children'][number]['state']) => ({ ...candidate(identifier).child, state: name });
    expect(coordinationTone(null)).toBe('primary');
    expect(coordinationTone(state([child('INF-2', 'pending')]))).toBe('primary');
    expect(coordinationTone(state([child('INF-2', 'running')]))).toBe('info');
    expect(coordinationTone(state([child('INF-2', 'running'), child('INF-3', 'waiting')]))).toBe('warning');
    expect(coordinationTone(state([child('INF-2', 'blocked')]))).toBe('error');
    expect(coordinationTone(state([child('INF-2', 'failed'), child('INF-3', 'running')]))).toBe('error');
    expect(coordinationTone(state([child('INF-2', 'done'), child('INF-3', 'done')]))).toBe('success');
    expect(coordinationTone(state([child('INF-2', 'done'), child('INF-3', 'pending')]))).toBe('primary');
  });

  test('requires one target repository and matches it to a registered project', () => {
    expect(selectChildRepository([{ name: 'gitlab.com/acme/api', confirmed: true }])).toEqual({ repository: 'gitlab.com/acme/api' });
    expect(selectChildRepository([{ name: 'gitlab.com/acme/api', confirmed: false }])).toEqual({ repository: 'gitlab.com/acme/api' });
    expect(selectChildRepository([{ name: 'gitlab.com/acme/api', confirmed: true }, { name: 'gitlab.com/acme/web', confirmed: true }]).error).toContain('Multiple confirmed');
    expect(selectChildRepository([]).error).toContain('No target repository');
    expect(matchRegisteredProject('gitlab.com/acme/api', [{ id: 'p1', name: 'API', directory: '/work/api', repository: 'gitlab.com/acme/api' }])?.id).toBe('p1');
    expect(matchRegisteredProject('gitlab.com/acme/web', [{ id: 'p1', name: 'API', directory: '/work/api', repository: 'gitlab.com/acme/api' }])).toBeNull();
    // A remote written with `.git`, a trailing slash or a capitalised host still names the same project.
    expect(matchRegisteredProject('gitlab.com/acme/api.git', [{ id: 'p1', name: 'API', directory: '/work/api', repository: 'https://GitLab.com/acme/api/' }])?.id).toBe('p1');
    expect(matchRegisteredProject('', [{ id: 'p1', name: 'API', directory: '/work/api', repository: null }])).toBeNull();
    // A project whose remote was never read still matches by its folder or name, when that name is unambiguous.
    expect(matchRegisteredProject('gitlab.com/acme/charts/api', [{ id: 'p2', name: 'api', directory: '/work/api', repository: null }])?.id).toBe('p2');
    expect(matchRegisteredProject('gitlab.com/acme/charts/api', [{ id: 'p3', name: 'API', directory: '/work/other', repository: null }])?.id).toBe('p3');
    // Two projects share the name: guessing would target the wrong repository.
    expect(matchRegisteredProject('gitlab.com/acme/charts/api', [
      { id: 'p4', name: 'api', directory: '/work/api', repository: null },
      { id: 'p5', name: 'api', directory: '/work/api-two', repository: null },
    ])).toBeNull();
  });

  test('a linked session only counts as the plan when it is in the child repository', () => {
    const helm = { id: 'p-helm', name: 'inflcr-helm', directory: '/work/inflcr-helm', repository: 'gitlab.com/acme/inflcr-helm' };
    const extension = { id: 'p-ext', name: 'linear-plus', directory: '/work/linear-plus', repository: 'github.com/acme/linear-plus' };
    // A chat about the issue in the extension's own repository is not the child's plan worktree.
    expect(acceptPlanSource(extension, helm)).toBe(false);
    expect(acceptPlanSource(helm, helm)).toBe(true);
    // Without a scope or a registered project there is nothing to contradict the source.
    expect(acceptPlanSource(helm, null)).toBe(true);
    expect(acceptPlanSource(null, helm)).toBe(true);
  });

  test('routes a finished plan, an unfinished session, and a prepared empty session without duplicating any', () => {
    const prepared = { directory: '/wt/child/', sessionId: 'ses_prepared' };
    // A finished plan is read from its session.
    expect(routePlanSession({ existingSessionId: 'ses_plan', planReady: true, prepared, directory: '/wt/child', needsPlan: true }))
      .toEqual({ planSessionId: 'ses_plan', pendingPlanSessionId: '', adoptPrepared: false });
    // The empty session that made the worktree is unfinished, not ready: continue that same session.
    expect(routePlanSession({ existingSessionId: 'ses_prepared', planReady: false, prepared, directory: '/wt/child', needsPlan: true }))
      .toEqual({ planSessionId: '', pendingPlanSessionId: 'ses_prepared', adoptPrepared: true });
    // With no plan session yet, the prepared one is used; a different worktree's session is not.
    expect(routePlanSession({ existingSessionId: '', planReady: false, prepared, directory: '/wt/child', needsPlan: true }))
      .toEqual({ planSessionId: '', pendingPlanSessionId: 'ses_prepared', adoptPrepared: true });
    expect(routePlanSession({ existingSessionId: '', planReady: false, prepared, directory: '/wt/other', needsPlan: true }))
      .toEqual({ planSessionId: '', pendingPlanSessionId: '', adoptPrepared: false });
    // Build-only runs never start or continue a plan.
    expect(routePlanSession({ existingSessionId: 'ses_prepared', planReady: false, prepared, directory: '/wt/child', needsPlan: false }))
      .toEqual({ planSessionId: '', pendingPlanSessionId: '', adoptPrepared: false });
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
    const prepared: [string, { directory: string; sessionId: string }][] = [];
    let stored: CoordinationState | null = null;
    const deps: NonNullable<Parameters<typeof prepareCoordinationWorktrees>[2]> = {
      listWorktrees: async () => [],
      startSession: async (input) => { calls.push(input); return { sessionId: 'ses_empty', directory: '/wt/inf-2', worktree: { directory: '/wt/inf-2' } }; },
      getState: async () => stored,
      setState: async (_id, state) => { stored = structuredClone(state); return true; },
      rememberPrepared: async (identifier, value) => { prepared.push([identifier, value]); },
    };
    const result = await prepareCoordinationWorktrees({ identifier: 'INF-1' } as IssueDetail, [child], deps);
    expect(calls).toHaveLength(1);
    expect(calls[0]).toMatchObject({ projectId: 'p-api', worktree: { kind: 'new', name: 'inf-2-local-work' }, navigation: 'preserve' });
    expect(result.children[0]).toMatchObject({ worktreeReady: true, worktreeDirectory: '/wt/inf-2', state: 'blocked' });
    expect(result.children[0]?.notice).toContain('Start its plan');
    // The empty session that made the worktree is kept for the plan that starts there.
    expect(prepared).toEqual([['INF-2', { directory: '/wt/inf-2', sessionId: 'ses_empty' }]]);
  });

  test('subtree preparation does not reuse a saved direct-child build session', async () => {
    const child = candidate('INF-2');
    child.issue.branchName = 'inf-2-leaf';
    child.issue.url = 'https://linear.app/acme/issue/INF-2';
    child.issue.id = 'i2';
    child.child.scope = 'subtree';
    child.child.projectId = 'p-api';
    child.child.state = 'blocked';
    const previous: CoordinationState = {
      identifier: 'INF-1', createdAt: 1, updatedAt: 1, validation: 'pending', scope: 'direct',
      children: [{ ...child.child, scope: 'direct', state: 'done', buildSessionId: 'ses_direct' }],
    };
    let starts = 0;
    let stored: CoordinationState | null = previous;
    const result = await prepareCoordinationWorktrees({ identifier: 'INF-1' } as IssueDetail, [child], {
      listWorktrees: async () => [],
      startSession: async () => { starts += 1; return { sessionId: 'ses_new', directory: '/wt/leaf', worktree: { directory: '/wt/leaf' } }; },
      getState: async () => stored,
      setState: async (_id, state) => { stored = structuredClone(state); return true; },
    });
    expect(starts).toBe(1);
    expect(result.scope).toBe('subtree');
    expect(result.children[0]?.worktreeDirectory).toBe('/wt/leaf');
    expect(result.children[0]?.buildSessionId).toBeUndefined();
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

  test('continues an idle empty worktree session instead of creating another plan session', async () => {
    const child = candidate('INF-2');
    child.source = { sessionId: 'ses_empty', directory: '/wt/inf-2', title: 'INF-2', agent: 'plan', inWorktree: true, updatedAt: 1 };
    child.child.state = 'blocked';
    child.child.planSessionId = 'ses_empty';
    child.child.planReady = false;
    child.child.planStartable = true;
    child.child.worktreeReady = true;
    child.child.worktreeDirectory = '/wt/inf-2';
    const options: unknown[] = [];
    let stored: CoordinationState | null = null;
    const result = await startCoordinationPlans({ identifier: 'INF-1' } as IssueDetail, [child], {
      startPlan: async (_issue, input) => { options.push(input); return { started: true, sessionId: 'ses_empty' }; },
      getState: async () => stored,
      setState: async (_id, state) => { stored = structuredClone(state); return true; },
    });
    expect(options).toEqual([{ worktree: false, move: true, existing: '/wt/inf-2', directoryHint: '/wt/inf-2', existingSession: 'ses_empty' }]);
    expect(result.children[0]).toMatchObject({ planSessionId: 'ses_empty', planReady: false });
  });

  test('does not start a second prompt in a running or waiting plan session', async () => {
    const child = candidate('INF-2');
    child.child.planSessionId = 'ses_plan';
    child.child.planReady = false;
    child.child.planStartable = false;
    child.child.worktreeReady = true;
    child.child.worktreeDirectory = '/wt/inf-2';
    let starts = 0;
    expect(canStartLocalPlan(child.child)).toBe(false);
    await startCoordinationPlans({ identifier: 'INF-1' } as IssueDetail, [child], {
      startPlan: async () => { starts += 1; return { started: true, sessionId: 'ses_new' }; },
      getState: async () => null,
      setState: async () => true,
    });
    expect(starts).toBe(0);
  });

  test('keeps subtree build transitions in subtree storage', async () => {
    const leaf = candidate('INF-2');
    leaf.child.scope = 'subtree';
    const stored: Record<string, unknown> = {};
    const deps = fakeDeps([], {}, stored);
    const scopes: (string | undefined)[] = [];
    const readState = deps.getState;
    deps.getState = async (identifier, scope) => { scopes.push(scope); return readState(identifier, scope); };
    let polls = 0;
    deps.readBuildTree = async () => {
      polls += 1;
      return polls === 1 ? tree(session('ses_INF-2', null, 'waiting-question')) : finished('ses_INF-2');
    };
    const result = await runCoordination({ identifier: 'INF-1' } as IssueDetail, [leaf], deps);
    expect(result.children[0]?.state).toBe('done');
    expect(scopes.length).toBeGreaterThan(0);
    expect(scopes.every((scope) => scope === 'subtree')).toBe(true);
  });

  test('runs each child in its own plan directory and waits before starting dependents', async () => {
    const started: string[] = [];
    const stored: Record<string, unknown> = {};
    const deps = fakeDeps(started, { 'ses_INF-2': finished('ses_INF-2'), 'ses_INF-3': finished('ses_INF-3') }, stored);
    const parent = { identifier: 'INF-1' } as IssueDetail;
    const result = await runCoordination(parent, [candidate('INF-3', ['INF-2']), candidate('INF-2')], deps);
    expect(started).toEqual(['INF-2', 'INF-3']);
    expect(result.children.map((child) => child.state)).toEqual(['done', 'done']);
    expect(result.children.map((child) => child.directory)).toEqual(['/work/inf-2', '/work/inf-3']);
  });

  test('a child blocked before the run never starts a build', async () => {
    const started: string[] = [];
    const stored: Record<string, unknown> = {};
    const deps = fakeDeps(started, { 'ses_INF-2': finished('ses_INF-2') }, stored);
    const blocked = candidate('INF-4');
    blocked.child.state = 'blocked';
    blocked.child.error = 'Plan needed.';
    const result = await runCoordination({ identifier: 'INF-1' } as IssueDetail, [candidate('INF-2'), blocked], deps);
    expect(started).toEqual(['INF-2']);
    expect(result.children.find((child) => child.identifier === 'INF-4')?.state).toBe('blocked');
  });

  test('a lead build is done only after the child session it starts', async () => {
    const started: string[] = [];
    const stored: Record<string, unknown> = {};
    let polls = 0;
    const deps = fakeDeps(started, {}, stored);
    deps.readBuildTree = async () => {
      polls += 1;
      const running = polls < 6;
      return tree(
        session('ses_lead', 'completed', 'idle'),
        session('ses_child', running ? null : 'completed', running ? 'running' : 'idle', 'ses_lead'),
      );
    };
    const result = await runCoordination({ identifier: 'INF-1' } as IssueDetail, [candidate('INF-2')], deps);
    expect(result.children[0]?.state).toBe('done');
    expect(polls).toBeGreaterThan(6);
  });

  test('a nested session the host has not observed yet keeps the build open', async () => {
    const stored: Record<string, unknown> = {};
    let polls = 0;
    const deps = fakeDeps([], {}, stored);
    deps.readBuildTree = async () => {
      polls += 1;
      return tree(session('ses_lead', 'completed', 'idle'), session('ses_child', null, 'unknown', 'ses_lead'));
    };
    const result = await runCoordination({ identifier: 'INF-1' } as IssueDetail, [candidate('INF-2')], deps);
    expect(result.children[0]?.state).toBe('done');
    expect(polls).toBeGreaterThan(20);
  });

  test('resuming watches a done child whose build is still running', async () => {
    const stored: Record<string, unknown> = {
      'INF-1': {
        identifier: 'INF-1', createdAt: 0, updatedAt: 0, validation: 'pending',
        children: [{ ...candidate('INF-2').child, state: 'done', buildSessionId: 'ses_build' }],
      },
    };
    const started: string[] = [];
    let polls = 0;
    const deps = fakeDeps(started, {}, stored);
    deps.readBuildTree = async () => {
      polls += 1;
      const running = polls < 4;
      return tree(session('ses_build', running ? null : 'completed', running ? 'running' : 'idle'));
    };
    const result = await runCoordination({ identifier: 'INF-1' } as IssueDetail, [candidate('INF-2')], deps);
    expect(started).toEqual([]);
    expect(result.children[0]?.state).toBe('done');
    expect(polls).toBeGreaterThan(4);
  });

  test('a failed child blocks its dependent and leaves a resumable failed state', async () => {
    const started: string[] = [];
    const stored: Record<string, unknown> = {};
    const deps = fakeDeps(started, { 'ses_INF-2': tree(session('ses_INF-2', 'failed', 'idle')) }, stored);
    const parent = { identifier: 'INF-1' } as IssueDetail;
    const result = await runCoordination(parent, [candidate('INF-2'), candidate('INF-3', ['INF-2'])], deps);
    expect(started).toEqual(['INF-2']);
    expect(result.children.find((child) => child.identifier === 'INF-2')?.state).toBe('failed');
    expect(result.children.find((child) => child.identifier === 'INF-3')?.state).toBe('blocked');
    expect(coordinationSummary(result).failed).toBe(true);
  });
});

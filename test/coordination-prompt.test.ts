import { describe, expect, test } from 'bun:test';
import { coordinationPrompt, handoffPrompt, planPrompt, type CoordinatorChild } from '../src/service/handoff.ts';

const child = (over: Partial<CoordinatorChild> = {}): CoordinatorChild => ({
  identifier: 'INF-4550',
  issueTitle: 'Pin the live staging release',
  directory: '/wt/inf-4550',
  branch: 'inf-4550-pin-the-live-staging-release',
  dependsOn: [],
  planChoice: { agent: 'plan', model: 'anthropic/claude-opus-5-5' },
  buildChoice: { agent: 'build', model: 'anthropic/claude-sonnet-5-5' },
  planPrompt: planPrompt({ identifier: 'INF-4550', issueTitle: 'Pin the live staging release', branch: 'inf-4550-pin', directory: '/wt/inf-4550', context: 'Status: In Planning.' }),
  buildPrompt: handoffPrompt({ identifier: 'INF-4550', issueTitle: 'Pin the live staging release', branch: 'inf-4550-pin', directory: '/wt/inf-4550', planSessionTitle: 'INF-4550 plan', plan: '{{PLAN}}' }),
  ...over,
});

const auto = coordinationPrompt({ parent: { identifier: 'INF-4322', issueTitle: 'Adopt and validate', directory: '/repo/argo' }, mode: 'auto', children: [child()] });

describe('coordinationPrompt', () => {
  test('auto plans a child and then builds it, with its agents and models', () => {
    expect(auto).toContain('You coordinate the child work of Linear issue INF-4322');
    expect(auto).toContain('PLAN PROMPT START');
    expect(auto).toContain('BUILD PROMPT START');
    expect(auto).toContain('- agent: "plan"');
    expect(auto).toContain('- model: "anthropic/claude-opus-5-5"');
    expect(auto).toContain('- agent: "build"');
    expect(auto).toContain('- model: "anthropic/claude-sonnet-5-5"');
    expect(auto).toContain('put the plan in full, word for word');
    expect(auto).toContain('Finish one child before the next');
  });

  test('reuses the empty session that made the worktree for its plan', () => {
    const prompt = coordinationPrompt({
      parent: { identifier: 'INF-4322', directory: '/repo/argo' }, mode: 'auto',
      children: [child({ pendingPlanSessionId: 'ses_prepared' })],
    });
    expect(prompt).toContain('Its plan session ses_prepared already exists in this worktree but has no finished plan');
    expect(prompt).toContain('action session.send');
    expect(prompt).toContain('- sessionId: "ses_prepared"');
    expect(prompt).toContain('- agent: "plan"');
    expect(prompt).toContain('- model: "anthropic/claude-opus-5-5"');
    expect(prompt).toContain('- returnResult: true');
    const plan = prompt.slice(prompt.indexOf('Its plan session ses_prepared'), prompt.indexOf('\nStart its build session'));
    expect(plan).not.toContain('action session.create');
    expect(plan).toContain('PLAN PROMPT START');
  });

  test('plan mode starts no build, even with a build text', () => {
    const prompt = coordinationPrompt({ parent: { identifier: 'INF-4322', directory: '/repo/argo' }, mode: 'plan', children: [child()] });
    expect(prompt).toContain('PLAN PROMPT START');
    expect(prompt).not.toContain('BUILD PROMPT START');
    expect(prompt.toLowerCase()).toContain('do not start a build');
  });

  test('build mode reads a ready plan from its session instead of planning again', () => {
    const prompt = coordinationPrompt({
      parent: { identifier: 'INF-4322', directory: '/repo/argo' }, mode: 'build',
      children: [child({ planSessionId: 'ses_plan', planSessionTitle: 'INF-4550 plan' })],
    });
    expect(prompt).not.toContain('PLAN PROMPT START');
    expect(prompt).toContain('Its plan is ready in session ses_plan');
    expect(prompt).toContain('BUILD PROMPT START');
    expect(prompt).toContain('Do not plan anything');
  });

  test('adopts a build that already exists instead of starting another', () => {
    const prompt = coordinationPrompt({
      parent: { identifier: 'INF-4322', directory: '/repo/argo' }, mode: 'build',
      children: [child({ planSessionId: 'ses_plan', buildSessionId: 'ses_build', buildState: 'running' })],
    });
    expect(prompt).toContain('Its build already exists in session ses_build (running)');
    expect(prompt).toContain('Adopt it: do not start another');
    expect(prompt).not.toContain('BUILD PROMPT START');
  });

  test('the parent issue runs as step 0 and is marked as the parent', () => {
    const prompt = coordinationPrompt({
      parent: { identifier: 'INF-4322', issueTitle: 'Adopt and validate', directory: '/wt/inf-4322' }, mode: 'auto',
      children: [child({ identifier: 'INF-4322', self: true, issueTitle: 'Adopt and validate', directory: '/wt/inf-4322', dependsOn: [] }), child()],
    });
    expect(prompt).toContain('### INF-4322 (the parent issue itself): Adopt and validate');
    expect(prompt.indexOf('### INF-4322')).toBeLessThan(prompt.indexOf('### INF-4550'));
    expect(prompt).toContain('look for a session titled `INF-4322 build` in its directory with session.list');
  });

  test('a child that depends on another says so, in the order given', () => {
    const prompt = coordinationPrompt({
      parent: { identifier: 'INF-4322', directory: '/repo/argo' }, mode: 'auto',
      children: [child({ identifier: 'INF-4488', dependsOn: [] }), child({ identifier: 'INF-4550', dependsOn: ['INF-4488'] })],
    });
    expect(prompt).toContain('Start only after these are done: INF-4488');
    expect(prompt).toContain('- INF-4550 after INF-4488');
    expect(prompt.indexOf('### INF-4488')).toBeLessThan(prompt.indexOf('### INF-4550'));
  });

  test('writes each checked plan before its build and requires a full amendment for material changes', () => {
    expect(auto).toContain('Before starting each build, write the checked plan to the child');
    expect(auto).toContain('replace its `## Plan` section if present');
    expect(auto).toContain('linked full-plan document');
    expect(auto).toContain('If the same plan is already written, skip the write');
    expect(auto).toContain('If new evidence changes an earlier plan');
    expect(auto).toContain('ask for the full amended plan');
    expect(auto).toContain('Never treat a material plan change as an informal build deviation');
  });

  test('a build stops for a plan amendment instead of implementing an unrecorded change', () => {
    const prompt = handoffPrompt({ identifier: 'INF-4550', issueTitle: 'Pin the release', branch: 'inf-4550', directory: '/wt/inf-4550', plan: '1. Do it' });
    expect(prompt).toContain('If new evidence means the plan itself must change, stop');
    expect(prompt).toContain('The plan must be amended and written to the issue before you continue');
  });

  test('the rules cover relaying, dependency failures, piecemeal work and the digest', () => {
    expect(auto).toContain('Ask the user every question exactly as the child wrote it');
    expect(auto).toContain('start none of its dependents');
    expect(auto).toContain('If the user later names one child or one step');
    expect(auto).toContain('which child is running, which is done');
    expect(auto).toContain('Never start the same child twice');
  });
});

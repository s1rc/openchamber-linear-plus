// Starts one coordinator session that owns the child issues: it plans and builds them in their worktrees, relays
// their questions to the user, and reports each result in the one chat the user talks to.
import { api } from '@openchamber-ext/shared-ui';
import { orderCoordination, routePlanSession, type CoordinationCandidate, type CoordinationState } from './coordinated-builds.ts';
import { host } from './host.ts';
import { issueContext } from './issue-context.ts';
import { clearPreparedWorktree, getPreparedWorktree, setCoordinatorRun } from './storage.ts';
import { coordinatorParentWorktree, sourceForWorktree } from './coordinator-worktree.ts';
import { planPrompt, type CoordinatorMode } from '../service/handoff.ts';
import type { BuildSource } from './handoff-rules.ts';
import { estimateLabel } from './format.ts';
import { teamScale } from './moves.ts';
import { scaleText } from './plan-extras.ts';
import type { IssueDetail } from './types.ts';

export type CoordinatorRun = { sessionId: string; directory: string };

type CoordinateReply = { ok: boolean; error?: string; sessionId?: string; directory?: string };

/**
 * Builds the run and starts it. `mode`: `plan` starts plans only, `build` builds plans that are ready, `auto`
 * plans each child and then builds it. Throws with the service's own words when it cannot start.
 */
export const startCoordinator = async (parent: IssueDetail, parentDirectory: string, source: BuildSource | null, candidates: CoordinationCandidate[], state: CoordinationState | null, mode: CoordinatorMode): Promise<CoordinatorRun> => {
  const ordered = orderCoordination(candidates.map((candidate) => candidate.child)).ordered.map((child) => child.identifier);
  const adoptedPrepared: string[] = [];
  const children = (await Promise.all(ordered.map(async (identifier) => {
    const candidate = candidates.find((item) => item.child.identifier === identifier);
    if (!candidate) return [];
    const saved = state?.children.find((child) => child.identifier === identifier);
    const directory = saved?.worktreeDirectory ?? candidate.child.worktreeDirectory ?? saved?.directory ?? candidate.child.directory;
    if (!directory?.startsWith('/')) return [];
    const existingPlanSessionId = saved?.planSessionId || candidate.source?.sessionId || '';
    // A session id alone does not mean a plan is ready: Prepare Worktrees leaves an empty session, and a local
    // plan can still be running. Only a preview that read a finished plan counts.
    const prepared = mode !== 'build' ? await getPreparedWorktree(candidate.issue.identifier).catch(() => null) : null;
    const { planSessionId, pendingPlanSessionId, adoptPrepared } = routePlanSession({
      existingSessionId: existingPlanSessionId,
      planReady: candidate.child.planReady === true,
      prepared,
      directory,
      needsPlan: mode !== 'build',
    });
    if (adoptPrepared) adoptedPrepared.push(candidate.issue.identifier);
    const planSessionTitle = saved?.planSessionTitle || candidate.source?.title || '';
    const needsPlan = !planSessionId && mode !== 'build';
    const scale = scaleText(teamScale(candidate.issue.team), (value) => estimateLabel(value, candidate.issue.team.issueEstimationType));
    return [{
      identifier: candidate.issue.identifier,
      issueTitle: candidate.issue.title,
      directory,
      branch: candidate.issue.branchName || null,
      dependsOn: saved?.dependsOn ?? candidate.child.dependsOn,
      ...(planSessionId ? { planSessionId } : {}),
      ...(planSessionTitle ? { planSessionTitle } : {}),
      ...(pendingPlanSessionId ? { pendingPlanSessionId } : {}),
      ...(saved?.buildSessionId ? { buildSessionId: saved.buildSessionId } : {}),
      ...(saved?.state ? { buildState: saved.state } : {}),
      ...(needsPlan ? { planPrompt: planPrompt({ identifier: candidate.issue.identifier, issueTitle: candidate.issue.title, branch: candidate.issue.branchName || null, directory, context: issueContext(candidate.issue), scale, child: true }).slice(0, 7_000) } : {}),
    }];
  }))).flat();
  const parentWorktree = await coordinatorParentWorktree(parent, parentDirectory, source);
  if (!parentWorktree.ready || !parentWorktree.directory) throw new Error(parentWorktree.error ?? 'Create the parent issue worktree before starting the coordinator.');
  const parentDirectoryForRun = parentWorktree.directory;
  const parentSource = sourceForWorktree(source, parentDirectoryForRun);
  const parentStep = await (async () => {
    if (!parentDirectoryForRun?.startsWith('/')) return null;
    const preview = parentSource
      ? await (await import('./handoff.ts')).previewPlan({ source: parentSource, identifier: parent.identifier }).catch(() => null)
      : null;
    const planReady = Boolean(parentSource && preview && !('error' in preview) && preview.isPlan);
    const prepared = mode !== 'build' ? await getPreparedWorktree(parent.identifier).catch(() => null) : null;
    const { planSessionId, pendingPlanSessionId, adoptPrepared } = routePlanSession({
      existingSessionId: parentSource?.sessionId ?? '',
      planReady,
      prepared,
      directory: parentDirectoryForRun,
      needsPlan: mode !== 'build',
    });
    if (mode === 'build' && !planSessionId) return null;
    if (adoptPrepared) adoptedPrepared.push(parent.identifier);
    const needsPlan = !planSessionId && mode !== 'build';
    const scale = scaleText(teamScale(parent.team), (value) => estimateLabel(value, parent.team.issueEstimationType));
    return {
      identifier: parent.identifier,
      issueTitle: parent.title,
      self: true,
      directory: parentDirectoryForRun,
      branch: parent.branchName || null,
      dependsOn: [] as string[],
      ...(planSessionId ? { planSessionId } : {}),
      ...(parentSource?.title ? { planSessionTitle: parentSource.title } : {}),
      ...(pendingPlanSessionId ? { pendingPlanSessionId } : {}),
      ...(needsPlan ? { planPrompt: planPrompt({ identifier: parent.identifier, issueTitle: parent.title, branch: parent.branchName || null, directory: parentDirectoryForRun, context: issueContext(parent), scale, child: true }).slice(0, 7_000) } : {}),
    };
  })();
  const all = [...(parentStep ? [parentStep] : []), ...children];
  if (all.length === 0) throw new Error('No child issue has a worktree to coordinate.');
  const reply = await api(host, 'POST', '/coordinate', {
    body: { parent: { identifier: parent.identifier, issueTitle: parent.title, directory: parentDirectoryForRun || parentDirectory }, mode, children: all },
    name: 'Linear+',
  }) as CoordinateReply;
  if (reply.ok === false || typeof reply.sessionId !== 'string') throw new Error(reply.error ?? 'The Linear+ service did not start the coordinator.');
  const directory = typeof reply.directory === 'string' && reply.directory ? reply.directory : parentDirectoryForRun || parentDirectory;
  await setCoordinatorRun(parent.identifier, { sessionId: reply.sessionId, directory: directory ?? '', mode, at: Date.now() });
  // The coordinator owns these sessions now. A later Start plan must not reuse them for a second run.
  await Promise.all(adoptedPrepared.map((identifier) => clearPreparedWorktree(identifier)));
  return { sessionId: reply.sessionId, directory: directory ?? '' };
};


/** Asks the run's coordinator to write every current plan, verified finding and amendment to the parent and children. */
export const syncCoordinatorPlans = async (identifier: string, sessionId: string): Promise<void> => {
  const reply = await api(host, 'POST', '/sync-plans', { body: { identifier, sessionId }, name: 'Linear+' });
  if (reply.ok === false) throw new Error(reply.error ?? 'The Linear+ service could not reach the coordinator.');
};

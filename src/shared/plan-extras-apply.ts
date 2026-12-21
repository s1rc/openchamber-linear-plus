// Writes a finished plan's estimate and reviewed work items to Linear after the user's Create Work Items click.
// The service hands out one claim per planning session, so two open frames never write the same plan twice, and it
// records what was written, so a retry after a failure creates only the issues still missing.
import { gql } from './linear.ts';
import { estimateLabel } from './format.ts';
import { reportExtras } from './handoff.ts';
import { teamScale } from './moves.ts';
import { extraDescription, snapEstimate, type ExtrasState } from './plan-extras.ts';
import { ISSUE_DETAIL, ISSUE_RELATION_CREATE, VIEWER } from './queries.ts';
import { getAssignToMe } from './storage.ts';
import type { IssueDetailResult, ViewerResult } from './types.ts';
import { createIssue, updateIssue, writeErrorText } from './writes.ts';

export type ExtrasOutcome = { state: ExtrasState; label: (value: number) => string };
export type EstimateOnlyOutcome = { estimateSet: number | null; label: (value: number) => string } | null;

const running = new Set<string>();

/**
 * Sets the planned issue's estimate without touching its work items, for Write Plan Only. An estimate someone set by
 * hand or a team without estimates is left alone. Null when there is no estimate to set.
 */
export const applyEstimateOnly = async (identifier: string, estimate: number | null): Promise<EstimateOnlyOutcome> => {
  if (estimate === null) return null;
  const issue = (await gql<IssueDetailResult>(ISSUE_DETAIL, { id: identifier })).issue;
  const label = (value: number) => estimateLabel(value, issue.team.issueEstimationType) ?? String(value);
  const value = issue.estimate === null ? snapEstimate(estimate, teamScale(issue.team)) : null;
  if (value === null) return { estimateSet: null, label };
  await updateIssue(issue, { input: { estimate: value }, patch: { estimate: value } });
  return { estimateSet: value, label };
};

/**
 * Claims the extras and writes them: the planned issue's estimate when it has none, then each reviewed work item in the
 * same team and project, with its chosen parent or dependency relation, assigned to you when Settings says so. A chosen
 * priority and project milestone are put on each issue created. Null when another frame has the claim or the service is
 * gone. Never throws: a failure is recorded with what was written before it.
 */
export const applyPlanExtras = async (pending: ExtrasState, viewerId: string | null, options: { projectMilestoneId?: string | null; priority?: number | null } = {}): Promise<ExtrasOutcome | null> => {
  if (running.has(pending.sessionId)) return null;
  running.add(pending.sessionId);
  try {
    const claimed = await reportExtras({ sessionId: pending.sessionId, action: 'claim-extras' });
    if (!claimed) return null;
    let estimateDone = claimed.estimateDone === true;
    let estimateSet = claimed.estimateSet ?? null;
    const created = [...(claimed.created ?? [])];
    let label = (value: number) => String(value);
    try {
      const issue = (await gql<IssueDetailResult>(ISSUE_DETAIL, { id: claimed.identifier })).issue;
      // Linear's default can be Triage; split-out work starts in Backlog instead.
      const initialState = issue.team.states.nodes.find((state) => state.type === 'backlog')
        ?? issue.team.states.nodes.find((state) => state.type === 'unstarted');
      const scale = teamScale(issue.team);
      label = (value: number) => estimateLabel(value, issue.team.issueEstimationType) ?? String(value);
      if (!estimateDone) {
        // An estimate someone set by hand is kept.
        const value = issue.estimate === null ? snapEstimate(claimed.extras.estimate, scale) : null;
        if (value !== null) {
          await updateIssue(issue, { input: { estimate: value }, patch: { estimate: value } });
          estimateSet = value;
        }
        estimateDone = true;
      }
      // A chat block has no workspace loaded: read the viewer once when assigning new issues is on.
      const assignToMe = await getAssignToMe().catch(() => false);
      const assignee = assignToMe ? viewerId ?? (await gql<ViewerResult>(VIEWER).catch(() => null))?.viewer.id ?? null : null;
      for (const extra of claimed.extras.issues.slice(created.length)) {
        const estimate = snapEstimate(extra.estimate, scale);
        const made = await createIssue({
          teamId: issue.team.id,
          title: extra.title,
          description: extraDescription(extra, issue.identifier, claimed.sessionTitle),
          ...(initialState ? { stateId: initialState.id } : {}),
          ...(issue.project ? { projectId: issue.project.id } : {}),
          ...(issue.project && options.projectMilestoneId ? { projectMilestoneId: options.projectMilestoneId } : {}),
          ...(typeof options.priority === 'number' ? { priority: options.priority } : {}),
          ...(extra.relationship === 'child' ? { parentId: issue.id } : {}),
          ...(estimate !== null ? { estimate } : {}),
          ...(assignee ? { assigneeId: assignee } : {}),
        });
        created.push(made.identifier);
        if (extra.relationship === 'blocks') {
          await gql(ISSUE_RELATION_CREATE, { input: { issueId: made.id, relatedIssueId: issue.id, type: 'blocks' } });
        } else if (extra.relationship === 'blockedBy') {
          await gql(ISSUE_RELATION_CREATE, { input: { issueId: issue.id, relatedIssueId: made.id, type: 'blocks' } });
        } else if (extra.relationship !== 'child') {
          await gql(ISSUE_RELATION_CREATE, { input: { issueId: made.id, relatedIssueId: issue.id, type: 'related' } });
        }
      }
      const done = await reportExtras({ sessionId: claimed.sessionId, action: 'extras-done', estimateDone, estimateSet, created });
      return { state: done ?? { ...claimed, state: 'done', estimateDone, estimateSet, created }, label };
    } catch (failure) {
      const error = writeErrorText(failure);
      const failed = await reportExtras({ sessionId: claimed.sessionId, action: 'extras-failed', estimateDone, estimateSet, created, error });
      return { state: failed ?? { ...claimed, state: 'failed', estimateDone, estimateSet, created, error }, label };
    }
  } finally {
    running.delete(pending.sessionId);
  }
};

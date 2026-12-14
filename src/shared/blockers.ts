// Unresolved Linear blockers for plan and build confirmations. `inverseRelations` of type `blocks` names the
// issues that must finish before this one, the same direction the build coordinator uses for dependencies.
import { gql } from './linear.ts';
import { ISSUE_DETAIL } from './queries.ts';
import type { IssueDetail, IssueDetailResult, RelatedIssue } from './types.ts';

export type Blocker = RelatedIssue & { /** The issue being blocked, when a coordinated run has several children. */ blockedIdentifier?: string };

const DONE = new Set(['completed', 'canceled', 'duplicate']);

export const unresolvedBlockers = (issue: Pick<IssueDetail, 'inverseRelations'>, blockedIdentifier?: string): Blocker[] =>
  issue.inverseRelations.nodes
    .filter((relation) => relation.type === 'blocks' && !DONE.has(relation.issue.state.type))
    .map((relation) => ({ ...relation.issue, ...(blockedIdentifier ? { blockedIdentifier } : {}) }));

/** A fresh read for a one-click build row that has only an identifier so far. */
export const readUnresolvedBlockers = async (identifier: string): Promise<Blocker[]> => {
  const issue = (await gql<IssueDetailResult>(ISSUE_DETAIL, { id: identifier })).issue;
  return unresolvedBlockers(issue);
};

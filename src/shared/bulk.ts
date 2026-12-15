// Bulk-edit helpers that need no network. Dialog fields build the other changes; labels are computed per issue
// because each selected issue starts with a different set.
import { changeOf } from './format.ts';
import type { Change } from './moves.ts';
import type { IssueRow, Label } from './types.ts';

export type LabelMode = 'add' | 'remove';
export type IssueCopy = 'ids' | 'urls' | 'titles' | 'title-links' | 'markdown' | 'branches';

const markdownLabel = (text: string): string => text.replace(/([\\[\]])/g, '\\$1');

/** Linear's multi-select copy formats, one selected issue per line. */
export const issueCopyText = (issues: readonly IssueRow[], kind: IssueCopy): string => issues.map((issue) => {
  switch (kind) {
    case 'ids': return issue.identifier;
    case 'urls': return issue.url;
    case 'titles': return issue.title;
    case 'title-links': return `[${markdownLabel(issue.title)}](${issue.url})`;
    case 'markdown': return `[${issue.identifier}: ${markdownLabel(issue.title)}](${issue.url})`;
    case 'branches': return issue.branchName;
  }
}).filter(Boolean).join('\n');

/** Pull and merge request links already loaded on the selected rows, without duplicates. */
export const linkedPullRequestUrls = (issues: readonly IssueRow[]): string[] => [...new Set(issues.flatMap((issue) =>
  issue.attachments.nodes.flatMap((attachment) => changeOf(attachment)?.url ?? []),
))];

/** Whether an issue already has the value a bulk property choice would write. */
export const matchesChange = (issue: IssueRow, change: Change): boolean => {
  const input = change.input;
  if ('stateId' in input) return issue.state.id === input.stateId;
  if ('priority' in input) return issue.priority === input.priority;
  if ('assigneeId' in input) return (issue.assignee?.id ?? null) === (input.assigneeId ?? null);
  if ('dueDate' in input) return issue.dueDate === (input.dueDate ?? null);
  if ('projectId' in input) return (issue.project?.id ?? null) === (input.projectId ?? null);
  if ('projectMilestoneId' in input) return (issue.projectMilestone?.id ?? null) === (input.projectMilestoneId ?? null);
  if ('estimate' in input) return issue.estimate === (input.estimate ?? null);
  if ('cycleId' in input) return (issue.cycle?.id ?? null) === (input.cycleId ?? null);
  return false;
};

export const labelsChange = (issue: IssueRow, labels: readonly Label[], mode: LabelMode): Change => {
  const ids = labels.map((label) => label.id);
  const current = issue.labels.nodes;
  const next = mode === 'add'
    ? [...new Map([...current, ...labels].map((label) => [label.id, label])).values()]
    : current.filter((label) => !ids.includes(label.id));
  return {
    input: mode === 'add' ? { addedLabelIds: ids } : { removedLabelIds: ids },
    patch: { labels: { nodes: next } },
  };
};

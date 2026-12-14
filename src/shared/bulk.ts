// Bulk-edit helpers that need no network. Dialog fields build the other changes; labels are computed per issue
// because each selected issue starts with a different set.
import type { Change } from './moves.ts';
import type { IssueRow, Label } from './types.ts';

export type LabelMode = 'add' | 'remove';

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

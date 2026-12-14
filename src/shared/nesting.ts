// Sub-issues nested under their parent in a list, as Linear's "sub-issues" display does.
import type { IssueRow } from './types.ts';
import type { Nested } from './view-options.ts';

export type NestedRow = { issue: IssueRow; depth: number };

/**
 * Lays out one group's issues as rows, children right after their parent.
 *
 * - `hide`: no nesting; every issue is its own row.
 * - `matching`: a child nests under its parent when the parent is in the same group; otherwise it
 *   stands on its own.
 * - `all`: the same, except a child whose parent is in another group keeps its own place and the
 *   parent is repeated above it as a context row, as Linear does. A parent also shows sub-issues the
 *   view left out (`extra`).
 *
 * `shown` is every issue the view lists across groups; it decides who counts as a listed parent.
 */
export const nestIssues = (
  issues: IssueRow[],
  mode: Nested,
  shown: readonly IssueRow[],
  extra: ReadonlyMap<string, IssueRow[]> = new Map(),
): NestedRow[] => {
  if (mode === 'hide') return issues.map((issue) => ({ issue, depth: 0 }));

  const byId = new Map(shown.map((issue) => [issue.id, issue]));
  const groupIds = new Set(issues.map((issue) => issue.id));
  const children = new Map<string, IssueRow[]>();
  const add = (parentId: string, child: IssueRow) => {
    const list = children.get(parentId) ?? [];
    if (!list.some((c) => c.id === child.id)) list.push(child);
    children.set(parentId, list);
  };
  // Only this group's issues nest: a child in another group is drawn in that group, under a context parent.
  for (const issue of issues) if (issue.parent) add(issue.parent.id, issue);

  const rows: NestedRow[] = [];
  const seen = new Set<string>();
  const place = (issue: IssueRow, depth: number) => {
    if (seen.has(issue.id)) return;
    seen.add(issue.id);
    rows.push({ issue, depth });
    for (const child of children.get(issue.id) ?? []) place(child, depth + 1);
    // Sub-issues the view left out hang under a parent that belongs to this group, never under a context row.
    if (mode === 'all' && groupIds.has(issue.id)) for (const child of extra.get(issue.id) ?? []) place(child, depth + 1);
  };

  for (const issue of issues) {
    const parent = issue.parent ? byId.get(issue.parent.id) : undefined;
    if (!parent) { place(issue, 0); continue; }
    // Its parent is in this group: place() reaches the child under it.
    if (groupIds.has(parent.id)) continue;
    // In another group, Linear shows the parent again above the child, so the child keeps its own status group.
    if (mode === 'all') place(parent, 0);
    else place(issue, 0);
  }
  return rows;
};

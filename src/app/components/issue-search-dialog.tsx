// One issue picker for relations, choosing a parent, and semantic suggestions. Before typing it offers the target
// issue's related issues and recent issues, as Linear's picker does.
import { useState } from 'preact/hooks';
import { useQuery } from '../../shared/cache.ts';
import { OPEN } from '../../shared/filters.ts';
import { useIssueDetail } from '../../shared/issues.ts';
import { SearchField, Spinner } from '../../shared/kit.tsx';
import { gql } from '../../shared/linear.ts';
import { ISSUES, RECENT_ISSUES } from '../../shared/queries.ts';
import { useIssueSearch, useSemanticIssueSearch } from '../../shared/search.ts';
import type { IssueRow, IssuesResult } from '../../shared/types.ts';
import { IssueRow as Row } from './issue-row.tsx';
import { Modal } from '../../shared/modal.tsx';

type Props = {
  issue: IssueRow;
  title: string;
  initialQuery?: string;
  placeholder: string;
  semantic?: boolean;
  busy?: boolean;
  onClose: () => void;
  onChoose: (issue: IssueRow) => void;
};

const uniqueRows = (rows: readonly IssueRow[], exclude: ReadonlySet<string>): IssueRow[] => {
  const seen = new Set<string>();
  return rows.filter((row) => {
    if (exclude.has(row.id) || seen.has(row.id)) return false;
    seen.add(row.id);
    return true;
  });
};

export const IssueSearchDialog = ({ issue, title, initialQuery = '', placeholder, semantic = false, busy = false, onClose, onChoose }: Props) => {
  const [query, setQuery] = useState(initialQuery);
  const plain = useIssueSearch(semantic ? '' : query);
  const similar = useSemanticIssueSearch(semantic ? query : '');
  const result = semantic ? similar : plain;
  const browsing = !semantic && query.trim().length < 2;

  // Related issues of the target issue, from its parent, sub-issues and relations.
  const detail = useIssueDetail(browsing ? issue.identifier : null);
  const relatedIds = detail.data
    ? [...new Set([
      detail.data.parent?.id,
      ...detail.data.children.nodes.map((child) => child.id),
      ...detail.data.relations.nodes.map((relation) => relation.relatedIssue.id),
      ...detail.data.inverseRelations.nodes.map((relation) => relation.issue.id),
    ].filter((id): id is string => Boolean(id) && id !== issue.id))].sort()
    : [];
  const related = useQuery<IssueRow[]>(
    browsing && relatedIds.length ? `related-picker:${relatedIds.join(',')}` : null,
    async () => (await gql<IssuesResult>(ISSUES, { filter: { id: { in: relatedIds } }, after: null })).issues.nodes,
  );
  const recent = useQuery<IssueRow[]>(
    browsing ? 'recent-issues' : null,
    async () => (await gql<IssuesResult>(RECENT_ISSUES, { filter: OPEN })).issues.nodes,
  );

  const issues = (result.data ?? []).filter((candidate) => candidate.id !== issue.id);
  const relatedIssues = uniqueRows(related.data ?? [], new Set([issue.id]));
  const recentIssues = uniqueRows(recent.data ?? [], new Set([issue.id, ...relatedIssues.map((row) => row.id), ...relatedIds]));
  const loadingRelated = detail.loading || related.loading;
  const loadingRecent = recent.loading;
  const rows = (list: readonly IssueRow[]) => list.map((candidate) => <Row key={candidate.id} issue={candidate} compact disabled={busy} onOpen={onChoose} />);

  return (
    <Modal wide title={title} onClose={onClose}>
      <div class="lin-stack">
        <SearchField value={query} onChange={setQuery} placeholder={placeholder} />
        {browsing ? (
          <>
            {(loadingRelated || loadingRecent) && <Spinner label="Loading issues" />}
            {relatedIssues.length > 0 && (
              <div class="lin-stack lin-stack--tight">
                <div class="lin-subheading">Related issues</div>
                {rows(relatedIssues)}
              </div>
            )}
            {recentIssues.length > 0 && (
              <div class="lin-stack lin-stack--tight">
                <div class="lin-subheading">Recent</div>
                {rows(recentIssues)}
              </div>
            )}
            {!loadingRelated && !loadingRecent && !relatedIssues.length && !recentIssues.length && <div class="sui-muted sui-small">Type to search Linear.</div>}
          </>
        ) : (
          <>
            {result.loading && <Spinner label="Searching Linear" />}
            {!result.loading && result.error && <div class="sui-muted sui-small">Search failed. Try again.</div>}
            {!result.loading && !result.error && query.trim().length >= 2 && !issues.length && <div class="sui-muted sui-small">No matching issues.</div>}
            <div class="lin-stack lin-stack--tight">{rows(issues)}</div>
          </>
        )}
      </div>
    </Modal>
  );
};

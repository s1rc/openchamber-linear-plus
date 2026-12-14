import { describe, expect, mock, test } from 'bun:test';
import type { DocumentDetail, DocumentSummary, IssueDetail, IssueRow } from '../src/shared/types.ts';

let relatedIssues: IssueRow[] = [];
let searchResults: DocumentSummary[] = [];
let documents: Record<string, DocumentDetail> = {};

mock.module('../src/shared/linear.ts', () => ({
  gql: async (query: string, variables: { id?: string }) => {
    if (query.includes('query IssuesByKeys')) return { issues: { nodes: relatedIssues } };
    if (query.includes('query SearchDocuments')) return { searchDocuments: { nodes: searchResults } };
    if (query.includes('query Document')) return { document: documents[variables.id!] };
    throw new Error('Unexpected query');
  },
}));

const {
  applyScopePreference, discoverIssuePlanning, hasWrittenPlan, normalizeRepository, planningContext, repositoriesInText,
} = await import('../src/shared/planning-scope.ts');

const related = (identifier: string, repo: string): IssueRow => ({
  id: identifier.toLowerCase(), identifier, title: identifier, url: `https://linear.app/teamworks/issue/${identifier}`,
  attachments: { nodes: [{ id: identifier, url: `https://${repo}/-/merge_requests/1`, title: 'MR', sourceType: 'gitlab', metadata: null }] },
} as unknown as IssueRow);

const issue = (): IssueDetail => ({
  id: 'i4322', identifier: 'INF-4322', title: 'Adopt staging in Argo', url: 'https://linear.app/teamworks/issue/INF-4322',
  description: 'Adopt the existing release.', branchName: 'inf-4322', priority: 2,
  state: { id: 'backlog', name: 'Backlog', type: 'backlog', color: '', position: 0 },
  team: { id: 'inf', key: 'INF', name: 'Influencer', states: { nodes: [] } }, project: null, assignee: null,
  parent: null, children: { nodes: [] }, documents: { nodes: [] },
  comments: { nodes: [{ id: 'c1', body: 'Handoff from INF-4321', createdAt: '2026-11-27', editedAt: null, url: 'https://linear.app/comment/c1', user: null, parent: null }] },
  links: { nodes: [] }, attachments: { nodes: [] },
  relations: { nodes: [] },
  inverseRelations: { nodes: [
    { id: 'r1', type: 'blocks', issue: { id: 'i4320', identifier: 'INF-4320', title: 'Argo config', url: '', state: {} } },
    { id: 'r2', type: 'blocks', issue: { id: 'i4321', identifier: 'INF-4321', title: 'API publishing', url: '', state: {} } },
    { id: 'r3', type: 'blocks', issue: { id: 'i4479', identifier: 'INF-4479', title: 'Helm pins', url: '', state: {} } },
  ] },
} as unknown as IssueDetail);

const planDocument = (): DocumentDetail => ({
  id: 'd4489', title: 'INF-4489 plan: Remove staging variables', url: 'https://linear.app/teamworks/document/d4489', updatedAt: '2026-11-28',
  content: '# INF-4489 plan\n\n`gitlab.com/teamworksdev/operations/nil-ops/influencer/inflcr-helm`\n\n* **INF-4322** (blocker): adopts staging.',
  creator: null,
});

describe('planning scope', () => {
  test('package registry URLs and Markdown fragments are not repositories', () => {
    expect(repositoriesInText('gitlab.com/api/v4/projects/70301450/packages/helm/stable')).toEqual([]);
    expect(repositoriesInText('https://gitlab.com/api/v4/projects/90156384/packages/helm/stable')).toEqual([]);
    expect(repositoriesInText('https://gitlab.com/acme/ops/api](')).toEqual([{ host: 'gitlab.com', path: 'acme/ops/api' }]);
  });

  test('reads repository roots and change URLs from text, without duplicates', () => {
    expect(repositoriesInText('See gitlab.com/acme/ops/api/-/merge_requests/12 and https://github.com/acme/web/pull/9). Repeat gitlab.com/acme/ops/api.')).toEqual([
      { host: 'gitlab.com', path: 'acme/ops/api' },
      { host: 'github.com', path: 'acme/web' },
    ]);
    expect(normalizeRepository('gitlab.com/acme/ops/api')).toEqual({ host: 'gitlab.com', path: 'acme/ops/api' });
    expect(normalizeRepository('datadoghq.com/dashboard/abc')).toBeNull();
  });

  test('discovers possible repositories from dependencies and a downstream plan', async () => {
    relatedIssues = [
      related('INF-4320', 'gitlab.com/teamworksdev/operations/nil-ops/influencer/inflcr-argo'),
      related('INF-4321', 'gitlab.com/teamworksdev/operations/nil-ops/influencer/inflcr-api'),
      related('INF-4479', 'gitlab.com/teamworksdev/operations/nil-ops/influencer/inflcr-helm'),
    ];
    searchResults = [planDocument()];
    documents = { d4489: planDocument() };
    const current = issue();
    const discovery = await discoverIssuePlanning(current);
    expect(discovery.repositories.map((repo) => repo.name).sort()).toEqual([
      'gitlab.com/teamworksdev/operations/nil-ops/influencer/inflcr-api',
      'gitlab.com/teamworksdev/operations/nil-ops/influencer/inflcr-argo',
      'gitlab.com/teamworksdev/operations/nil-ops/influencer/inflcr-helm',
    ]);
    expect(discovery.repositories.every((repo) => !repo.confirmed)).toBe(true);
    expect(discovery.relatedPlans[0]?.relationship).toBe('Downstream dependent');
    const context = planningContext(current, discovery, discovery.repositories);
    expect(context).toContain('Repository scope:');
    expect(context).toContain('inflcr-argo (possible');
    expect(context).toContain('Related plan: INF-4489 plan');
    expect(context).toContain('Relationship: Downstream dependent');
  });

  test('direct issue links are confirmed, and the user can confirm, remove and add', async () => {
    relatedIssues = [];
    searchResults = [];
    documents = {};
    const current = issue();
    current.links.nodes = [{ id: 'own', url: 'https://gitlab.com/acme/ops/api/-/merge_requests/5', title: 'MR', sourceType: 'gitlab', metadata: null, subtitle: null, createdAt: '' }];
    const discovery = await discoverIssuePlanning(current);
    expect(discovery.repositories[0]?.confirmed).toBe(true);
    const scoped = applyScopePreference(discovery, {
      confirmed: [], removed: ['gitlab.com/acme/ops/api'], added: [{ host: 'github.com', path: 'acme/web' }],
    });
    expect(scoped.map((repo) => repo.name)).toEqual(['github.com/acme/web']);
    expect(scoped[0]?.confirmed).toBe(true);
  });

  test('recognizes a written plan in the description or an own plan document', () => {
    const current = issue();
    expect(hasWrittenPlan(current)).toBe(false);
    current.description = 'Scope\n\n---\n## Plan\n\n1. Adopt.';
    expect(hasWrittenPlan(current)).toBe(true);
    current.description = '';
    current.documents = { nodes: [planDocument()] };
    expect(hasWrittenPlan(current)).toBe(false);
    current.documents.nodes[0]!.title = 'INF-4322 plan: Adopt staging';
    expect(hasWrittenPlan(current)).toBe(true);
  });
});

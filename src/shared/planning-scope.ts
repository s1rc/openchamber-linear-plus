// Repository scope and related plans for an issue, before a planning session starts.
// Direct issue links are confirmed. Text, related issues and documents are possible until the user confirms them.
import { keysFilter } from './block-args.ts';
import type { Repo } from './detect.ts';
import { issueContext } from './issue-context.ts';
import { gql } from './linear.ts';
import { repositoryFromIssueUrl } from './plan-repositories.ts';
import { DOCUMENT, ISSUES_BY_KEYS, SEARCH_DOCUMENTS } from './queries.ts';
import type { DocumentDetail, DocumentResult, DocumentSummary, IssueDetail, IssueRow, IssuesByKeysResult, SearchDocumentsResult } from './types.ts';

export type ScopeSource = { label: string; url: string | null };
export type ScopedRepository = Repo & { name: string; confirmed: boolean; sources: ScopeSource[] };
export type RelatedPlan = { document: DocumentSummary; content: string; relationship: string };
export type PlanningDiscovery = { repositories: ScopedRepository[]; relatedPlans: RelatedPlan[] };
export type ScopePreference = { confirmed: string[]; removed: string[]; added: Repo[] };

export const emptyScopePreference: ScopePreference = { confirmed: [], removed: [], added: [] };

export const planningCacheKey = (issue: IssueDetail): string => `issue-planning:${issue.id}:${issue.updatedAt}`;

export const repositoryName = (repo: Repo): string => `${repo.host}/${repo.path}`;

/** A repository URL or host/path entered by the user. */
export const normalizeRepository = (value: string): Repo | null => {
  const text = value.trim().replace(/[),.;:!?\][(){}]+$/g, '');
  if (!text) return null;
  return repositoryFromIssueUrl(/^https?:\/\//i.test(text) ? text : `https://${text}`);
};

/** Repositories whose GitHub or GitLab URLs occur in Markdown or plain text. */
export const repositoriesInText = (text: string): Repo[] => {
  const found = new Map<string, Repo>();
  const candidates = text.match(/https?:\/\/[^\s<>"'`]+|(?:gitlab|github)\.com\/[^\s<>"'`]+/gi) ?? [];
  for (const candidate of candidates) {
    const repo = normalizeRepository(candidate);
    if (repo) found.set(repositoryName(repo), repo);
  }
  return [...found.values()];
};

const mentionsName = (text: string, name: string): boolean => {
  if (!name) return false;
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(?:^|[^A-Za-z0-9_-])${escaped}(?![A-Za-z0-9_-])`, 'i').test(text);
};

const addRepository = (found: Map<string, ScopedRepository>, repo: Repo, confirmed: boolean, source: ScopeSource) => {
  const name = repositoryName(repo);
  const current = found.get(name);
  if (!current) {
    found.set(name, { ...repo, name, confirmed, sources: [source] });
    return;
  }
  current.confirmed ||= confirmed;
  if (!current.sources.some((s) => s.label === source.label && s.url === source.url)) current.sources.push(source);
};

const relatedIdentifiers = (issue: IssueDetail): string[] => {
  const found = new Set<string>();
  if (issue.parent) found.add(issue.parent.identifier.toUpperCase());
  for (const child of issue.children.nodes) found.add(child.identifier.toUpperCase());
  for (const relation of issue.relations.nodes) found.add(relation.relatedIssue.identifier.toUpperCase());
  for (const relation of issue.inverseRelations.nodes) found.add(relation.issue.identifier.toUpperCase());
  found.delete(issue.identifier.toUpperCase());
  return [...found].slice(0, 25);
};

const mentionsIdentifier = (text: string, identifier: string): boolean => {
  const escaped = identifier.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(?:^|[^A-Za-z0-9])${escaped}(?![A-Za-z0-9])`, 'i').test(text);
};

const planOwner = (document: DocumentSummary): string | null =>
  /(?:^|[^A-Za-z0-9])([A-Za-z][A-Za-z0-9]{0,6}-\d{1,9})(?![A-Za-z0-9])/.exec(document.title)?.[1]?.toUpperCase() ?? null;

const relationshipOf = (issue: IssueDetail, document: DocumentSummary, content: string): string => {
  const owner = planOwner(document);
  if (owner) {
    if (issue.relations.nodes.some((r) => r.type === 'blocks' && r.relatedIssue.identifier.toUpperCase() === owner)) return 'Downstream dependent';
    if (issue.inverseRelations.nodes.some((r) => r.type === 'blocks' && r.issue.identifier.toUpperCase() === owner)) return 'Prerequisite';
    if (issue.relations.nodes.some((r) => r.relatedIssue.identifier.toUpperCase() === owner) || issue.inverseRelations.nodes.some((r) => r.issue.identifier.toUpperCase() === owner)) return 'Related issue plan';
  }
  const dependencyLine = content.split('\n').find((line) => mentionsIdentifier(line, issue.identifier) && /blocker|depends on|blocked by/i.test(line));
  if (dependencyLine && /blocker|depends on/i.test(dependencyLine)) return 'Downstream dependent';
  return 'Mentions this issue';
};

const fetchRelatedPlans = async (issue: IssueDetail): Promise<RelatedPlan[]> => {
  const own = new Set((issue.documents?.nodes ?? []).map((document) => document.id));
  const found = await gql<SearchDocumentsResult>(SEARCH_DOCUMENTS, { term: issue.identifier }).catch(() => null);
  const candidates = (found?.searchDocuments.nodes ?? [])
    .filter((document) => !own.has(document.id) && /\bplan\b/i.test(document.title))
    .slice(0, 3);
  const documents = await Promise.all(candidates.map(async (document): Promise<RelatedPlan | null> => {
    const detail: DocumentDetail | null = await gql<DocumentResult>(DOCUMENT, { id: document.id }).then((result) => result.document).catch(() => null);
    const content = detail?.content?.trim() ?? '';
    if (!detail || (!mentionsIdentifier(document.title, issue.identifier) && !mentionsIdentifier(content, issue.identifier))) return null;
    return { document: detail, content, relationship: relationshipOf(issue, document, content) };
  }));
  return documents.filter((document) => document !== null);
};

/** Best-effort discovery. A failed related-issue or document read still leaves the rest of the scope usable. */
export const discoverIssuePlanning = async (issue: IssueDetail): Promise<PlanningDiscovery> => {
  const found = new Map<string, ScopedRepository>();
  for (const link of [...issue.links.nodes, ...issue.attachments.nodes]) {
    const repo = repositoryFromIssueUrl(link.url);
    if (repo) addRepository(found, repo, true, { label: 'Linked to this issue', url: link.url });
  }
  for (const repo of repositoriesInText(issue.description ?? '')) addRepository(found, repo, false, { label: `${issue.identifier} description`, url: issue.url });
  for (const comment of issue.comments.nodes) {
    for (const repo of repositoriesInText(comment.body)) addRepository(found, repo, false, { label: `${issue.identifier} comment`, url: comment.url });
  }
  // A repository named without a URL ("inflcr-helm main 2b81543") still names one. Match bare names against
  // the repositories of registered OpenChamber projects, so a new issue that describes its repo is understood.
  try {
    const { loadRegisteredProjects } = await import('./coordinated-builds.ts');
    const projects = await loadRegisteredProjects();
    const ownText = [issue.title, issue.description ?? '', ...issue.comments.nodes.map((comment) => comment.body)].join('\n');
    for (const project of projects) {
      if (!project.repository) continue;
      const slash = project.repository.indexOf('/');
      if (slash <= 0) continue;
      const repo: Repo = { host: project.repository.slice(0, slash), path: project.repository.slice(slash + 1) };
      if (mentionsName(ownText, repo.path.split('/').pop() ?? '')) addRepository(found, repo, false, { label: `${issue.identifier} text`, url: issue.url });
    }
  } catch {
    // Without the project list, URL detection still works.
  }

  const identifiers = relatedIdentifiers(issue);
  const related = identifiers.length
    ? await gql<IssuesByKeysResult>(ISSUES_BY_KEYS, { filter: keysFilter(identifiers) }).then((result) => result.issues.nodes).catch(() => [] as IssueRow[])
    : [];
  for (const relatedIssue of related) {
    for (const link of relatedIssue.attachments.nodes) {
      const repo = repositoryFromIssueUrl(link.url);
      if (repo) addRepository(found, repo, false, { label: `${relatedIssue.identifier} link`, url: link.url });
    }
  }

  const relatedPlans = await fetchRelatedPlans(issue).catch(() => [] as RelatedPlan[]);
  for (const plan of relatedPlans) {
    for (const repo of repositoriesInText(plan.content)) addRepository(found, repo, false, { label: plan.document.title, url: plan.document.url });
  }
  return { repositories: [...found.values()], relatedPlans };
};

/** Applies the user's local confirmations, removals and additions without changing Linear. */
export const applyScopePreference = (discovery: PlanningDiscovery, preference: ScopePreference): ScopedRepository[] => {
  const confirmed = new Set(preference.confirmed);
  const removed = new Set(preference.removed);
  const found = new Map<string, ScopedRepository>();
  for (const repo of discovery.repositories) {
    if (removed.has(repo.name)) continue;
    found.set(repo.name, { ...repo, confirmed: repo.confirmed || confirmed.has(repo.name) });
  }
  for (const repo of preference.added) {
    const name = repositoryName(repo);
    if (removed.has(name)) continue;
    addRepository(found, repo, true, { label: 'Added by you', url: null });
    found.get(name)!.confirmed = true;
  }
  return [...found.values()].sort((a, b) => Number(b.confirmed) - Number(a.confirmed)).slice(0, 12);
};

/** The issue plus its confirmed scope and related plans, bounded to the planning prompt's context budget. */
export const planningContext = (issue: IssueDetail, discovery: PlanningDiscovery, repositories: ScopedRepository[]): string => {
  const lines = [issueContext(issue)];
  if (repositories.length) {
    lines.push('', 'Repository scope:');
    for (const repo of repositories) {
      const sources = repo.sources.slice(0, 3).map((source) => source.label).join(', ');
      lines.push(`- ${repo.name} (${repo.confirmed ? 'confirmed' : 'possible'}${sources ? `; sources: ${sources}` : ''})`);
    }
  }
  for (const plan of discovery.relatedPlans) {
    lines.push('', `Related plan: ${plan.document.title}`, `Relationship: ${plan.relationship}. Link: ${plan.document.url}`, plan.content.slice(0, 6_000));
  }
  const text = lines.join('\n');
  return text.length > 19_000 ? `${text.slice(0, 19_000)}\n[cut]` : text;
};

/** A plan written into the issue or an issue-linked plan document counts even after its session is gone. */
export const hasWrittenPlan = (issue: IssueDetail): boolean =>
  /(?:^|\n)---\n## Plan\n/.test(issue.description ?? '')
  || (issue.documents?.nodes ?? []).some((document) => new RegExp(`^${issue.identifier}\\s+plan\\b`, 'i').test(document.title));

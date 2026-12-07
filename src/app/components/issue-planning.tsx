// Planning state, repository scope and related plans. Scope choices stay in local extension storage.
import { Chip } from '@openchamber-ext/shared-ui/preact';
import { toast } from '@openchamber-ext/shared-ui';
import { useEffect, useState } from 'preact/hooks';
import { useQuery } from '../../shared/cache.ts';
import type { BuildSource } from '../../shared/handoff-rules.ts';
import { previewPlan } from '../../shared/handoff.ts';
import { host, useReady } from '../../shared/host.ts';
import { Banner, Button, Spinner, TextField } from '../../shared/kit.tsx';
import {
  applyScopePreference, discoverIssuePlanning, emptyScopePreference, hasWrittenPlan, normalizeRepository, planningCacheKey,
  repositoryName, type ScopePreference, type ScopedRepository,
} from '../../shared/planning-scope.ts';
import { getScopePreference, setScopePreference } from '../../shared/storage.ts';
import { workflowLabel } from '../../shared/workflow-fit.ts';
import { LinearPlusGlyph } from '../../shared/glyphs.tsx';
import { coordinationSummary, loadRegisteredProjects, matchRegisteredProject } from '../../shared/coordinated-builds.ts';
import { useCoordination } from './coordinate-builds.tsx';
import { usePlanExtras } from '../../shared/plan-extras-runner.tsx';
import { useWorkspace } from '../../shared/workspace.ts';
import { WorkItemsDialog } from './work-items.tsx';
import { CLAIM_STALE_MS, type ExtrasState } from '../../shared/plan-extras.ts';
import type { IssueDetail } from '../../shared/types.ts';

const EMPTY_DISCOVERY = { repositories: [], relatedPlans: [] };

export const IssuePlanning = ({ issue, source, onPlan, onCoordinate }: { issue: IssueDetail; source: BuildSource | null | undefined; onPlan: () => void; onCoordinate?: () => void }) => {
  const discovery = useQuery(planningCacheKey(issue), () => discoverIssuePlanning(issue));
  const coordination = useCoordination(issue.identifier, Boolean(onCoordinate && issue.children.nodes.length));
  const projects = useQuery(onCoordinate && issue.children.nodes.length ? 'coordination-projects' : null, loadRegisteredProjects);
  const directory = useReady()?.directory ?? null;
  const extras = usePlanExtras(directory);
  const viewerId = useWorkspace().data?.viewer.id ?? null;
  const [reviewing, setReviewing] = useState<ExtrasState | null>(null);
  const writtenPlan = hasWrittenPlan(issue);
  // A linked session is only a possible source. Read its reply before calling the issue planned.
  const planPreview = useQuery(!writtenPlan && source ? `issue-plan-preview:${source.sessionId}:${source.updatedAt}` : null, () => previewPlan({ source: source!, identifier: issue.identifier }));
  const [preference, setPreference] = useState<ScopePreference>(emptyScopePreference);
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState('');
  const [addError, setAddError] = useState<string | null>(null);
  useEffect(() => {
    let live = true;
    void getScopePreference(issue.identifier).then((value) => { if (live) setPreference(value); });
    return () => { live = false; };
  }, [issue.identifier]);

  const data = discovery.data ?? EMPTY_DISCOVERY;
  const repositories = applyScopePreference(data, preference);
  const missingProjects = projects.data ? repositories.filter((repo) => !matchRegisteredProject(repo.name, projects.data!)) : [];
  const workItems = (extras.data ?? []).filter((state) => state.identifier === issue.identifier && state.extras.issues.length > 0 && (state.state === 'pending' || state.state === 'failed' || (state.state === 'claimed' && Date.now() - (state.claimedAt ?? 0) > CLAIM_STALE_MS)));
  const save = async (next: ScopePreference) => {
    setPreference(next);
    if (!(await setScopePreference(issue.identifier, next))) await toast(host, 'error', 'Could not save the repository scope choice.');
  };
  const confirm = (repo: ScopedRepository) => void save({
    ...preference,
    confirmed: [...new Set([...preference.confirmed, repo.name])],
    removed: preference.removed.filter((name) => name !== repo.name),
  });
  const remove = (repo: ScopedRepository) => void save({
    confirmed: preference.confirmed.filter((name) => name !== repo.name),
    removed: [...new Set([...preference.removed, repo.name])],
    added: preference.added.filter((added) => repositoryName(added) !== repo.name),
  });
  const add = async () => {
    const repo = normalizeRepository(draft);
    if (!repo) {
      setAddError('Use a GitHub or GitLab repository URL, or host/group/repository.');
      return;
    }
    const name = repositoryName(repo);
    const exists = repositories.some((item) => item.name === name);
    await save({
      confirmed: [...new Set([...preference.confirmed, name])],
      removed: preference.removed.filter((item) => item !== name),
      added: exists ? preference.added : [...preference.added, repo],
    });
    setDraft('');
    setAddError(null);
    setAdding(false);
  };

  const buildSummary = coordinationSummary(coordination);
  const confirmedCount = repositories.filter((repo) => repo.confirmed).length;
  const status = writtenPlan || planPreview.data?.isPlan === true
    ? 'Plan ready'
    : source === undefined || (source && planPreview.loading)
      ? 'Checking plan'
      : /planning/i.test(issue.state.name) ? 'Planning' : 'Not planned';
  return (
    <section class="lin-planning" aria-label={`Planning: ${status}`}>
      <div class="lin-planning-head">
        <h2 class="lin-activity-title">Planning</h2>
        <span class="lin-planning-brand"><LinearPlusGlyph />Linear+</span>
        <Chip>{status}</Chip>
        {planPreview.data?.workflow && <span title={planPreview.data.workflow.reason}><Chip>{workflowLabel(planPreview.data.workflow)}</Chip></span>}
        {coordination && <Chip>{buildSummary.done}/{buildSummary.total} child builds</Chip>}
        <span class="sui-grow" />
        {workItems.length > 0 && <Button label={workItems[0]!.state === 'failed' ? 'Retry Work Items' : `Review ${workItems[0]!.extras.issues.length} Work Items`} variant="outline" size="xs" onClick={() => setReviewing(workItems[0]!)} />}
        {onCoordinate && issue.children.nodes.length > 0 && <Button label={coordination ? 'Build Progress' : 'Coordinate Builds'} variant="outline" size="xs" onClick={onCoordinate} />}
        <Button label={status === 'Plan ready' ? 'Revise Plan' : repositories.length > 1 ? 'Start Coordinating Plan' : 'Start Plan'} variant="outline" size="xs" onClick={onPlan} />
      </div>
      <div class="sui-muted sui-small">
        Agent planning and build coordination in <strong>OpenChamber</strong>. Repository choices stay local until you write to Linear.
        {status !== 'Plan ready' && ' Confirm the repository scope before starting. Possible entries need your confirmation.'}
      </div>
      {discovery.error && !discovery.data && (
        <Banner tone="warning" title="Could not discover related plans and repositories" body="You can still add the scope by hand." action={{ label: 'Retry', onClick: () => discovery.refresh() }} />
      )}
      {discovery.loading && !discovery.data && <Spinner label="Reading repository scope" />}
      {missingProjects.length > 0 && (
        <Banner tone="warning" title="Some repositories are not OpenChamber projects" body={`Add ${missingProjects.map((repo) => repo.name).join(', ')} as projects, or open each project once so Linear+ can detect its repository, before coordinating worktrees and builds.`} />
      )}
      {repositories.length > 0 && (
        <details class="lin-planning-possible" key={confirmedCount > 0 ? 'confirmed' : 'possible'} data-confirmed={confirmedCount > 0 ? 'true' : 'false'} open={confirmedCount > 0}>
          <summary class="sui-small">{repositories.length} possible {repositories.length === 1 ? 'repository' : 'repositories'}; expand to review</summary>
          <div class="lin-planning-list">
          {repositories.map((repo) => (
            <div class="lin-planning-repo" key={repo.name}>
              <div class="lin-planning-repo-main">
                <button type="button" class="lin-link sui-mono sui-small" title={`Open ${repo.name}`} onClick={() => { void host.openUrl(`https://${repo.name}`); }}>{repo.name}</button>
                <Chip>{repo.confirmed ? 'Confirmed' : 'Possible'}</Chip>
                {projects.data && !matchRegisteredProject(repo.name, projects.data) && <Chip>Project missing</Chip>}
              </div>
              <div class="lin-planning-sources sui-small sui-muted">
                {repo.sources.slice(0, 3).map((source, index) => source.url ? (
                  <button type="button" class="lin-link" key={`${source.label}:${source.url}`} title={source.url} onClick={() => { void host.openUrl(source.url!); }}>{index > 0 ? ', ' : ''}{source.label}</button>
                ) : <span key={source.label}>{index > 0 ? ', ' : ''}{source.label}</span>)}
              </div>
              <div class="lin-planning-actions">
                {!repo.confirmed && <Button label="Confirm" variant="ghost" size="xs" onClick={() => confirm(repo)} />}
                <Button label="Remove" variant="ghost" size="xs" onClick={() => remove(repo)} />
              </div>
            </div>
          ))}
          </div>
        </details>
      )}
      {adding ? (
        <div class="lin-planning-add">
          <TextField label="Repository" value={draft} onChange={setDraft} placeholder="gitlab.com/group/repository" mono />
          {addError && <div class="lin-planning-error sui-small">{addError}</div>}
          <div class="sui-row">
            <Button label="Add Repository" size="xs" disabled={!draft.trim()} onClick={() => { void add(); }} />
            <Button label="Cancel" variant="ghost" size="xs" onClick={() => { setAdding(false); setAddError(null); }} />
          </div>
        </div>
      ) : (
        <div><Button label="Add Repository" variant="ghost" size="xs" onClick={() => setAdding(true)} /></div>
      )}
      {data.relatedPlans.length > 0 && (
        <div class="lin-planning-related">
          <h3 class="lin-side-title">Related Linear plans</h3>
          {data.relatedPlans.map((plan) => (
            <div class="lin-planning-related-row" key={plan.document.id}>
              <button type="button" class="lin-link lin-ellipsis" title={plan.document.title} onClick={() => { void host.openUrl(plan.document.url); }}>{plan.document.title}</button>
              <Chip>{plan.relationship}</Chip>
            </div>
          ))}
        </div>
      )}
      {reviewing && <WorkItemsDialog state={reviewing} viewerId={viewerId} onClose={() => setReviewing(null)} onCreated={() => { setReviewing(null); extras.refresh(); }} />}
    </section>
  );
};

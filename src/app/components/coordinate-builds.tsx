// Plans and runs child builds in dependency order, each from the child's own repository and plan worktree.
import { Chip } from '@openchamber-ext/shared-ui/preact';
import { toast } from '@openchamber-ext/shared-ui';
import { useEffect, useRef, useState } from 'preact/hooks';
import {
  canStartLocalPlan, coordinationLabel, coordinationPreparing, coordinationRunning, coordinationSummary, mergeCoordination, planCoordination, prepareCoordinationWorktrees, refreshCoordination, runCoordination, startCoordinationPlans, type CoordinationCandidate, type CoordinationChild, type CoordinationState,
} from '../../shared/coordinated-builds.ts';
import { host } from '../../shared/host.ts';
import { BlockerGate } from '../../shared/blocker-gate.tsx';
import { unresolvedBlockers } from '../../shared/blockers.ts';
import { Banner, Button, Select, Spinner } from '../../shared/kit.tsx';
import { getCoordination, getCoordinatorRun, type CoordinatorRun } from '../../shared/storage.ts';
import { projectForDirectory } from '../../shared/start-session.ts';
import { startCoordinator, syncCoordinatorPlans } from '../../shared/coordinate-session.ts';
import { coordinatorParentWorktree, createCoordinatorParentWorktree, sourceForWorktree, type CoordinatorWorktreeState } from '../../shared/coordinator-worktree.ts';
import type { CoordinatorMode } from '../../service/handoff.ts';
import type { CoordinationScope, CoordinationTree } from '../../shared/coordination-tree.ts';
import type { BuildSource } from '../../shared/handoff-rules.ts';
import type { IssueDetail } from '../../shared/types.ts';
import { WorkflowRunsSummary } from '../../shared/workflow-runs.tsx';
import { workflowLabel } from '../../shared/workflow-fit.ts';
import { Modal } from '../../shared/modal.tsx';

export const useCoordination = (identifier: string, enabled: boolean, scope?: CoordinationScope): CoordinationState | null => {
  const [state, setState] = useState<CoordinationState | null>(null);
  useEffect(() => {
    if (!enabled) { setState(null); return undefined; }
    setState(null);
    let live = true;
    const read = () => {
      void getCoordination(identifier, scope).then((value) => {
        if (live) setState(scope && (value?.scope ?? 'direct') !== scope ? null : value);
      });
    };
    read();
    const timer = setInterval(read, 2_000);
    return () => { live = false; clearInterval(timer); };
  }, [identifier, enabled, scope]);
  if (!state || state.identifier !== identifier) return null;
  if (scope && (state.scope ?? 'direct') !== scope) return null;
  return state;
};

export type CoordinatorLive = CoordinatorRun & { running: number; waiting: number };

/** The coordinator started for this issue, and how many sessions under it are working or waiting. Polls while shown. */
export const useCoordinator = (identifier: string, buildSessionIds: readonly string[] = []): CoordinatorLive | null => {
  const seeds = buildSessionIds.join(',');
  const [run, setRun] = useState<CoordinatorRun | null>(null);
  const [live, setLive] = useState({ running: 0, waiting: 0 });
  useEffect(() => {
    let live_ = true;
    const read = () => {
      void getCoordinatorRun(identifier).then((value) => {
        if (!live_) return;
        setRun((current) => {
          if (current?.sessionId !== value?.sessionId) setLive({ running: 0, waiting: 0 });
          return value;
        });
      });
    };
    read();
    const timer = setInterval(read, 2_000);
    return () => { live_ = false; clearInterval(timer); };
  }, [identifier]);
  useEffect(() => {
    if (!run) return undefined;
    let live_ = true;
    const tick = async () => {
      const project = await projectForDirectory(run.directory);
      if (!project) return;
      const sessions = (await host.listSessions(project.id).catch(() => null))?.sessions ?? [];
      const ids = new Set([run.sessionId, ...seeds.split(',').filter(Boolean)]);
      for (let grew = true; grew;) {
        grew = false;
        for (const session of sessions) {
          if (session.parentId && ids.has(session.parentId) && !ids.has(session.id)) { ids.add(session.id); grew = true; }
        }
      }
      if (!live_) return;
      const tree = sessions.filter((session) => ids.has(session.id));
      setLive({
        running: tree.filter((session) => session.activity === 'running' || session.activity === 'retrying').length,
        waiting: tree.filter((session) => session.activity === 'waiting-question' || session.activity === 'waiting-permission').length,
      });
    };
    void tick();
    const timer = setInterval(tick, 4_000);
    return () => { live_ = false; clearInterval(timer); };
  }, [run?.sessionId, run?.directory, seeds]);
  return run ? { ...run, ...live } : null;
};

const stateLabel = (state: string): string => ({
  pending: 'Ready to build', running: 'Building', waiting: 'Needs you', done: 'Done', failed: 'Failed', blocked: 'Blocked',
}[state] ?? state);

/** The colour a child's row carries: its state, in the host's status tones. */
const stateTone = (state: string): 'info' | 'success' | 'warning' | 'error' | 'neutral' =>
  state === 'done' ? 'success'
    : state === 'running' ? 'info'
      : state === 'waiting' ? 'warning'
        : state === 'failed' || state === 'blocked' ? 'error'
          : 'neutral';


type RowPresentation = { label: string; tone: ReturnType<typeof stateTone>; message?: string };

/** Planning is a normal next step, not a failed build. Say which planning state the child is in and what to do. */
const childPresentation = (child: CoordinationChild): RowPresentation => {
  if (child.state === 'blocked') {
    if (child.notice?.startsWith('Local plan started')) return { label: 'Planning', tone: 'info', message: 'Planning is running in the existing worktree session. Refresh status when it finishes.' };
    if (child.planStartable) return { label: 'Plan needed', tone: 'warning', message: 'No finished plan yet. Start planning in the existing worktree session. Planning does not edit code or start a build.' };
    if (child.error?.includes('still working')) return { label: 'Planning', tone: 'info', message: 'The plan session is still running. Refresh status when it finishes.' };
    if (child.error?.includes('waiting for your answer')) return { label: 'Plan question', tone: 'warning', message: 'The plan session needs an answer before it can finish.' };
    if (child.worktreeReady && !child.planReady) return { label: 'Plan needed', tone: 'warning', message: child.error ?? 'The worktree is ready. Start a plan before building.' };
    if (!child.worktreeReady && child.projectId) return { label: 'Worktree needed', tone: 'warning', message: child.error ?? 'Create the worktree before planning.' };
  }
  return { label: stateLabel(child.state), tone: stateTone(child.state), message: child.error };
};

export const CoordinateBuildsDialog = ({ parent, directory, source, onClose, onOpenIssue }: {
  parent: IssueDetail;
  directory: string | null;
  /** The parent's own plan, so its build is step 0 of a coordinator run. */
  source?: BuildSource | null;
  onClose: () => void;
  onOpenIssue: (identifier: string) => void;
}) => {
  const [candidates, setCandidates] = useState<CoordinationCandidate[]>([]);
  const [scope, setScope] = useState<CoordinationScope>('direct');
  const [tree, setTree] = useState<CoordinationTree | null>(null);
  const generation = useRef(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [starting, setStarting] = useState(false);
  const [preparing, setPreparing] = useState(false);
  const [parentWorktree, setParentWorktree] = useState<CoordinatorWorktreeState | null>(null);
  const [launching, setLaunching] = useState(false);
  const [syncingPlans, setSyncingPlans] = useState(false);
  const [mode, setMode] = useState<CoordinatorMode>('auto');
  const [acceptBlockers, setAcceptBlockers] = useState(false);
  const stored = useCoordination(parent.identifier, true, scope);
  const coordinator = useCoordinator(parent.identifier, stored?.children.flatMap((child) => child.buildSessionId ? [child.buildSessionId] : []) ?? []);

  const prepare = async () => {
    const current = ++generation.current;
    setLoading(true);
    setError(null);
    setCandidates([]);
    setTree(null);
    setParentWorktree(null);
    try {
      // Never spin forever: a host read that stalls must return the dialog to a retry, not a stuck spinner.
      let timer: ReturnType<typeof setTimeout> | undefined;
      const timeout = new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error(scope === 'subtree' ? 'Reading subtree plans took too long. Retry, or coordinate a smaller subtree.' : 'Reading child plans took too long. Retry, or open the child issues directly.')), scope === 'subtree' ? 45_000 : 20_000);
      });
      const parentRead: Promise<CoordinatorWorktreeState | null> = directory
        ? coordinatorParentWorktree(parent, directory, source ?? null).catch((failure) => ({
          ready: false, directory: null, projectId: null, branch: parent.branchName || null,
          error: failure instanceof Error ? failure.message : String(failure),
        }))
        : Promise.resolve(null);
      const [next, parentState] = await Promise.race([
        Promise.all([planCoordination(parent, directory, scope), parentRead]),
        timeout,
      ]).finally(() => clearTimeout(timer));
      if (current !== generation.current) return;
      setCandidates(next.candidates);
      setTree(next.tree);
      setParentWorktree(parentState);
      // The rows are ready; saving the refreshed state must not hold the dialog open.
      void refreshCoordination(parent, next.candidates, scope, next.tree.complete).catch(() => undefined);
    } catch (failure) {
      if (current === generation.current) setError(failure instanceof Error ? failure.message : String(failure));
    } finally {
      if (current === generation.current) setLoading(false);
    }
  };
  useEffect(() => { void prepare(); }, [parent.identifier, directory, scope, source?.sessionId, source?.directory]);

  // The parent already knows its children: draw them at once and fill plans and repositories as they arrive.
  const previewRows: CoordinationChild[] = scope === 'subtree' ? [] : parent.children.nodes
    .filter((child) => child.state.type !== 'completed' && child.state.type !== 'canceled' && child.state.type !== 'duplicate')
    .slice(0, 12)
    .map((child) => ({ identifier: child.identifier, title: child.title, directory: '', planSessionId: '', planSessionTitle: '', postPlan: false, dependsOn: [], state: 'pending', workflow: null }));
  const rows = candidates.length ? mergeCoordination(parent, stored, candidates).children : stored?.children?.length ? stored.children : previewRows;
  const umbrellas = tree?.nodes.filter((node) => node.umbrella) ?? [];
  const summary = coordinationSummary(stored);
  // Declared before every derived list below: reading a later const during render throws and freezes the dialog.
  const savedFor = (identifier: string) => stored?.children.find((child) => child.identifier === identifier) ?? candidates.find((candidate) => candidate.child.identifier === identifier)?.child ?? null;
  const coordinatorBlockers = [
    ...unresolvedBlockers(parent, parent.identifier),
    ...candidates.flatMap((candidate) => unresolvedBlockers(candidate.issue, candidate.issue.identifier)),
  ];
  const blockerGateClosed = coordinatorBlockers.length > 0 && !acceptBlockers;
  const ready = candidates.filter((candidate) => candidate.child.state === 'pending').length;
  const parentReady = parentWorktree?.ready === true;
  const parentSource = sourceForWorktree(source, parentWorktree?.directory ?? null);
  const parentNeedsWorktree = Boolean(directory) && parentWorktree !== null && !parentWorktree.ready;
  const childPrepareCount = candidates.filter((candidate) => {
    const saved = stored?.children.find((child) => child.identifier === candidate.child.identifier);
    return !candidate.source && candidate.child.projectId && !candidate.child.worktreeReady && !saved?.worktreeReady;
  }).length;
  const prepareCount = childPrepareCount + (parentNeedsWorktree ? 1 : 0);
  const planTargets = candidates.filter((candidate) => {
    const saved = stored?.children.find((child) => child.identifier === candidate.child.identifier);
    return canStartLocalPlan({ ...candidate.child, ...saved });
  });
  const planCount = planTargets.length;
  // Children that still need a worktree but cannot be prepared: no single target repository, or no project.
  const awaitingWorktree = candidates.filter((candidate) => {
    const saved = savedFor(candidate.child.identifier);
    return !candidate.source && !candidate.child.worktreeReady && !saved?.worktreeReady;
  });
  const blockedPrepare = childPrepareCount === 0 ? awaitingWorktree.filter((candidate) => candidate.child.error) : [];
  const hasBuilds = Boolean(stored?.children.some((child) => child.buildSessionId || child.state === 'done' || child.state === 'failed'));
  const canStart = candidates.length > 0 && (ready > 0 || Boolean(stored && summary.failed)) && !starting && !coordinationRunning(parent.identifier);
  const coordinatorModeText = mode === 'auto'
    ? 'Plans each child, then builds it in dependency order.'
    : mode === 'plan'
      ? 'Starts or continues plans, then stops. It starts no builds.'
      : 'Builds only children with finished plans. It starts no new plans.';
  const coordinatorMissingChildWorktrees = candidates.filter((candidate) => {
    const saved = savedFor(candidate.child.identifier);
    const worktree = saved?.worktreeDirectory ?? candidate.child.worktreeDirectory ?? saved?.directory ?? candidate.child.directory;
    return !worktree?.startsWith('/');
  }).length;
  const missingForStart = (parentNeedsWorktree ? 1 : 0) + (mode === 'build' ? 0 : coordinatorMissingChildWorktrees);
  const coordinateReady = candidates.length > 0 && Boolean(directory) && parentReady
    // Planning every child must not silently leave out children whose worktree does not exist yet. Build-only mode
    // may intentionally select just the children whose plans are already ready.
    && (mode === 'build' || coordinatorMissingChildWorktrees === 0)
    && (mode !== 'build' || Boolean(parentSource?.sessionId) || candidates.some((candidate) => {
      const saved = savedFor(candidate.child.identifier);
      return candidate.source || saved?.planSessionId || saved?.buildSessionId;
    }));
  const syncPlans = async () => {
    if (!coordinator) return;
    setSyncingPlans(true);
    try {
      await syncCoordinatorPlans(parent.identifier, coordinator.sessionId);
      await toast(host, 'success', 'The coordinator is writing the parent and child plans, findings and amendments to Linear.');
    } catch (failure) {
      await toast(host, 'error', failure instanceof Error ? failure.message : String(failure));
    } finally {
      setSyncingPlans(false);
    }
  };
  const coordinate = async () => {
    if (!directory) {
      await toast(host, 'error', 'Open the parent project first, so the coordinator has a folder to run in.');
      return;
    }
    setLaunching(true);
    try {
      const run = await startCoordinator(parent, directory, source ?? null, candidates, stored, mode);
      await toast(host, 'success', `Coordinator started for ${parent.identifier}. It reports every child back in that session.`);
      onClose();
      await host.openSession(run.sessionId);
    } catch (failure) {
      await toast(host, 'error', failure instanceof Error ? failure.message : String(failure));
    } finally {
      setLaunching(false);
    }
  };
  const start = async () => {
    setStarting(true);
    try {
      const result = await runCoordination(parent, candidates);
      const resultSummary = coordinationSummary(result);
      await toast(host, resultSummary.failed ? 'error' : 'success', resultSummary.failed
        ? `Coordinated builds for ${parent.identifier} need attention. Failed or blocked children are named in the dialog.`
        : `Child builds for ${parent.identifier} are done. Complete final validation on the parent issue.`);
    } catch (failure) {
      await toast(host, 'error', failure instanceof Error ? failure.message : String(failure));
    } finally {
      setStarting(false);
    }
  };
  const prepareWorktrees = async () => {
    setPreparing(true);
    try {
      const parentResult = parentNeedsWorktree && directory
        ? await createCoordinatorParentWorktree(parent, directory, source ?? null)
        : null;
      if (parentResult) setParentWorktree(parentResult);
      const alreadyReady = new Set(candidates.filter((candidate) => candidate.child.worktreeReady).map((candidate) => candidate.child.identifier));
      const result = await prepareCoordinationWorktrees(parent, candidates);
      const childCount = result.children.filter((child) => child.worktreeReady && !child.planSessionId && !alreadyReady.has(child.identifier)).length;
      const count = childCount + (parentResult?.created ? 1 : 0);
      await toast(host, 'success', `Prepared ${count} ${count === 1 ? 'worktree' : 'worktrees'}. Next: start the plans from this dialog or with a coordinator.`);
    } catch (failure) {
      await toast(host, 'error', failure instanceof Error ? failure.message : String(failure));
    } finally {
      setPreparing(false);
    }
  };
  const startPlans = async () => {
    setPreparing(true);
    try {
      const result = await startCoordinationPlans(parent, candidates);
      const count = result.children.filter((child) => child.planSessionId && child.notice?.startsWith('Local plan started')).length;
      await toast(host, 'success', `Started ${count} local ${count === 1 ? 'plan' : 'plans'}. Answer their questions, then refresh this dialog.`);
    } catch (failure) {
      await toast(host, 'error', failure instanceof Error ? failure.message : String(failure));
    } finally {
      setPreparing(false);
    }
  };

  return (
    <Modal
      title={`Coordinate builds for ${parent.identifier}`}
      onClose={onClose}
      footer={(
        <>
          <Button label="Close" variant="ghost" size="sm" onClick={onClose} />
          {coordinator && <Button label={syncingPlans ? 'Writing plans...' : 'Write plans to Linear'} variant="outline" size="sm" disabled={syncingPlans} onClick={() => { void syncPlans(); }} />}
          <Button label="Refresh status" variant="outline" size="sm" disabled={loading || starting || preparing || launching || coordinationRunning(parent.identifier)} onClick={() => { void prepare(); }} />
        </>
      )}
    >
      <div class="lin-stack">
        <div class="sui-small sui-muted">
          Each child needs a finished plan before it can build. Preparing a worktree and planning do not change code. Closing this dialog never stops a session or build.
        </div>
        <section class="lin-coordinate-action" aria-label="Issue scope">
          <div class="lin-coordinate-action-title">Issue scope</div>
          <Select key={scope} value={scope} onChange={(value) => setScope(value as CoordinationScope)} options={[
            { id: 'direct', label: 'Direct children' },
            { id: 'subtree', label: 'Whole subtree' },
          ]} />
          <div class="sui-small sui-muted">
            {scope === 'direct'
              ? 'Coordinates direct children, including children that have their own children.'
              : 'Coordinates open leaf issues. Umbrella issues group the work but are not build units themselves.'}
          </div>
        </section>
        {error && <Banner tone="error" title="Could not read child plans" body={error} action={{ label: 'Retry', onClick: () => { void prepare(); } }} />}
        {loading && rows.length === 0 && <Spinner label="Reading child plans" />}
        {loading && rows.length > 0 && <div class="sui-small sui-muted">Checking plans and repositories...</div>}
        {!loading && rows.length === 0 && <Banner tone="info" title={scope === 'subtree' ? 'No open leaf issues' : 'No open child issues'} body={scope === 'subtree' ? 'Add repository-specific leaf issues, or switch to Direct children to coordinate an umbrella itself.' : 'Create repository-specific child issues and plan them first.'} />}
        {scope === 'subtree' && umbrellas.length > 0 && (
          <div class="lin-coordinate-umbrellas sui-small sui-muted">
            <span>Umbrella issues, grouped but not built:</span>
            {umbrellas.map((node) => (
              <button type="button" class="lin-link" key={node.identifier} onClick={() => { onClose(); onOpenIssue(node.identifier); }}>{node.identifier}</button>
            ))}
          </div>
        )}
        {(tree?.notices.length ?? 0) > 0 && <Banner tone="warning" title="Some issues were skipped" body={tree!.notices.join(' ')} />}
        {blockedPrepare.length > 0 && (
          <Banner
            tone="warning"
            title={`Prepare is unavailable for ${blockedPrepare.map((candidate) => candidate.child.identifier).join(', ')}`}
            body={blockedPrepare.map((candidate) => `${candidate.child.identifier}: ${candidate.child.error}`).join(' ')}
            action={{ label: `Open ${blockedPrepare[0]!.child.identifier}`, onClick: () => { onClose(); onOpenIssue(blockedPrepare[0]!.child.identifier); } }}
          />
        )}
        <div class="lin-coordinate-list">
          {rows.map((child) => {
            // Before the dialog knows the child's plan and repository, its row is only an early view of the
            // parent's child list: it has no project yet, and must not claim one is missing.
            const reading = loading && candidates.length === 0;
            const presentation = childPresentation(child);
            const worktreeName = child.worktreeDirectory?.split('/').filter(Boolean).pop() ?? null;
            return (
              <div class="lin-coordinate-row" key={child.identifier} data-tone={reading ? 'neutral' : presentation.tone}>
                <div class="lin-coordinate-main" style={child.depth && child.depth > 1 ? { paddingLeft: `${Math.min(child.depth - 1, 4) * 14}px` } : undefined}>
                  <button type="button" class="lin-link" onClick={() => { onClose(); onOpenIssue(child.identifier); }}>{child.identifier}: {child.title}</button>
                  {child.path && child.path.length > 0 && <div class="sui-small sui-muted">Under {child.path.join(' › ')}</div>}
                  <div class="sui-small sui-muted">
                    {reading ? 'Reading repository scope...' : child.repository ?? 'No target repository detected'}
                    {!reading && (child.projectName ? ` · Project: ${child.projectName}` : ' · Project missing')}
                    {child.dependsOn.length ? ` · Depends on ${child.dependsOn.join(', ')}` : ''}
                  </div>
                  {worktreeName && <div class="sui-small sui-muted" title={child.worktreeDirectory}>Worktree ready: {worktreeName}</div>}
                  {!reading && presentation.message && <div class={`sui-small ${presentation.tone === 'error' ? 'lin-planning-error' : 'sui-muted'}`}>{presentation.message}</div>}
                  {child.notice && <div class="sui-small sui-muted">{child.notice}</div>}
                  {child.planSessionId && <button type="button" class="lin-link sui-small" onClick={() => { void host.openSession(child.planSessionId); }}>Open plan session</button>}
                  {child.buildSessionId && <WorkflowRunsSummary sessionId={child.buildSessionId} />}
                  {(child.changes ?? []).map((change) => (
                    <button type="button" class="lin-link sui-small" key={change.url} onClick={() => { void host.openUrl(change.url); }}>
                      {change.title}{change.status ? ` (${change.status})` : ''}
                    </button>
                  ))}
                </div>
                <div class="lin-coordinate-badges">
                  {child.workflow && <Chip>{workflowLabel(child.workflow)}</Chip>}
                  <Chip class={`lin-tone-chip--${reading ? 'neutral' : presentation.tone}`}>{reading ? 'Reading' : presentation.label}</Chip>
                </div>
              </div>
            );
          })}
        </div>
        {coordinator && (
          <Banner
            tone={coordinator.waiting > 0 ? 'warning' : 'info'}
            title={`Coordinator · ${coordinator.waiting > 0 ? `${coordinator.waiting} needs you` : coordinator.running > 0 ? `${coordinator.running} building` : 'idle'}`}
            body={coordinator.running > 0 || coordinator.waiting > 0
              ? 'The coordinator owns this run and each child reports to it. Open it to answer questions and follow every child.'
              : 'The last coordinator is idle. Open its chat, or start a new coordinator below.'}
            action={{ label: 'Open coordinator', onClick: () => { void host.openSession(coordinator.sessionId); } }}
          />
        )}
        <BlockerGate blockers={coordinatorBlockers} accepted={acceptBlockers} onChange={setAcceptBlockers} action="Start despite unresolved blockers" />
        <section class="lin-coordinate-action" aria-label="Manual steps">
          <div class="lin-coordinate-action-title">Manual steps</div>
          {prepareCount > 0 && (
            <div class="lin-coordinate-action-row">
              <Button label={preparing ? 'Creating worktrees...' : `Create ${prepareCount} ${prepareCount === 1 ? 'worktree' : 'worktrees'}`} size="sm" disabled={loading || starting || preparing || launching || coordinationRunning(parent.identifier) || coordinationPreparing(parent.identifier)} onClick={() => { void prepareWorktrees(); }} />
              <div class="sui-small sui-muted lin-coordinate-action-text">Creates worktrees and empty linked sessions only. No planning, code changes, builds, pushes, or merge requests.</div>
            </div>
          )}
          {planCount > 0 && (
            <div class="lin-coordinate-action-row">
              <Button label={preparing ? 'Starting planning...' : planCount === 1 ? `Start plan for ${planTargets[0]!.child.identifier}` : `Start ${planCount} plans`} size="sm" disabled={starting || preparing || launching || blockerGateClosed || coordinationRunning(parent.identifier) || coordinationPreparing(parent.identifier)} onClick={() => { void startPlans(); }} />
              <div class="sui-small sui-muted lin-coordinate-action-text">Starts or continues planning in the existing worktree sessions. Planning reads code and returns a plan in chat; it does not edit files or start a build.</div>
            </div>
          )}
          <div class="lin-coordinate-action-row">
            <Button label={starting ? 'Starting builds...' : hasBuilds ? 'Resume builds' : ready > 0 ? `Build ${ready} ${ready === 1 ? 'child' : 'children'}` : 'Build children'} size="sm" variant={canStart ? 'default' : 'outline'} disabled={!canStart || preparing || launching || blockerGateClosed} onClick={() => { void start(); }} />
            <div class="sui-small sui-muted lin-coordinate-action-text">
              {hasBuilds
                ? 'Resumes saved builds and watches them to completion. Dependents start only after their dependencies succeed.'
                : ready > 0
                  ? `Builds ${ready} ${ready === 1 ? 'child' : 'children'} from finished plans. Builds can edit code, run tests, commit, push, and open merge requests.`
                  : 'Disabled until at least one child has a finished plan.'}
            </div>
          </div>
        </section>
        <section class="lin-coordinate-action" aria-label="Automatic coordinator">
          <div class="lin-coordinate-action-title">Automatic coordinator</div>
          <div class="lin-coordinate-action-row">
            <Select value={mode} onChange={(value) => setMode(value as CoordinatorMode)} options={[
              { id: 'auto', label: 'Plan, then build' },
              { id: 'plan', label: 'Plan only' },
              { id: 'build', label: 'Build ready plans only' },
            ]} />
            <Button label={launching ? 'Starting coordinator...' : coordinator ? 'Start new coordinator' : 'Start coordinator'} size="sm" variant="outline" disabled={launching || starting || preparing || blockerGateClosed || !coordinateReady} onClick={() => { void coordinate(); }} />
          </div>
          {!loading && missingForStart > 0 && (
            <div class="sui-small sui-muted">Create the missing {missingForStart} {missingForStart === 1 ? 'worktree' : 'worktrees'} first. Start coordinator runs in the parent issue worktree and includes only children with one; it does not create worktrees.</div>
          )}
          {parentWorktree?.error && <div class="sui-small lin-planning-error">{parentWorktree.error}</div>}
          {parentReady && parentWorktree?.directory && (
            <div class="sui-small sui-muted" title={parentWorktree.directory}>Parent worktree: {parentWorktree.directory.split('/').filter(Boolean).pop()}</div>
          )}
          <div class="sui-small sui-muted">{coordinatorModeText} One session reuses the parent issue worktree and existing plan sessions, relays every child question to you, and reports every result.</div>
          <div class="sui-small sui-muted">Use either the manual steps or a coordinator for a run, not both.</div>
        </section>
        {stored && summary.total > 0 && hasBuilds && (
          <Banner
            tone={summary.failed ? 'warning' : summary.done === summary.total ? 'success' : 'info'}
            title={coordinationLabel(stored)}
            body={summary.failed
              ? 'Failed children can be resumed. Dependents start only after their dependencies complete successfully.'
              : summary.done === summary.total
                ? 'Child implementation is complete. Final cross-repository validation and completion stay on the parent issue.'
                : 'Running builds keep going when this dialog closes. Reopen it, or use Build Progress, to follow them; Resume Builds picks up the saved progress.'}
          />
        )}
      </div>
    </Modal>
  );
};

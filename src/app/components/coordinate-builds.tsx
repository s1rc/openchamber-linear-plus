// Plans and runs child builds in dependency order, each from the child's own repository and plan worktree.
import { Chip } from '@openchamber-ext/shared-ui/preact';
import { toast } from '@openchamber-ext/shared-ui';
import { useEffect, useState } from 'preact/hooks';
import {
  coordinationPreparing, coordinationRunning, coordinationSummary, planCoordination, prepareCoordinationWorktrees, refreshCoordination, runCoordination, startCoordinationPlans, type CoordinationCandidate, type CoordinationState,
} from '../../shared/coordinated-builds.ts';
import { host } from '../../shared/host.ts';
import { Banner, Button, Spinner } from '../../shared/kit.tsx';
import { getCoordination } from '../../shared/storage.ts';
import type { IssueDetail } from '../../shared/types.ts';
import { workflowLabel } from '../../shared/workflow-fit.ts';
import { Modal } from './modal.tsx';

export const useCoordination = (identifier: string, enabled: boolean): CoordinationState | null => {
  const [state, setState] = useState<CoordinationState | null>(null);
  useEffect(() => {
    if (!enabled) { setState(null); return undefined; }
    let live = true;
    const read = () => { void getCoordination(identifier).then((value) => { if (live) setState(value); }); };
    read();
    const timer = setInterval(read, 2_000);
    return () => { live = false; clearInterval(timer); };
  }, [identifier, enabled]);
  return state;
};

const stateLabel = (state: string): string => ({
  pending: 'Ready', running: 'Building', waiting: 'Needs you', done: 'Done', failed: 'Failed', blocked: 'Blocked',
}[state] ?? state);

export const CoordinateBuildsDialog = ({ parent, directory, onClose, onOpenIssue }: {
  parent: IssueDetail;
  directory: string | null;
  onClose: () => void;
  onOpenIssue: (identifier: string) => void;
}) => {
  const [candidates, setCandidates] = useState<CoordinationCandidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [starting, setStarting] = useState(false);
  const [preparing, setPreparing] = useState(false);
  const stored = useCoordination(parent.identifier, true);

  const prepare = async () => {
    setLoading(true);
    setError(null);
    try {
      const next = await planCoordination(parent, directory);
      setCandidates(next);
      await refreshCoordination(parent, next);
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : String(failure));
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { void prepare(); }, [parent.identifier, directory]);

  const rows = stored?.children ?? candidates.map((candidate) => candidate.child);
  const summary = coordinationSummary(stored);
  const ready = candidates.filter((candidate) => candidate.child.state === 'pending').length;
  const prepareCount = candidates.filter((candidate) => {
    const saved = stored?.children.find((child) => child.identifier === candidate.child.identifier);
    return !candidate.source && candidate.child.projectId && !candidate.child.worktreeReady && !saved?.worktreeReady;
  }).length;
  const planCount = candidates.filter((candidate) => {
    const saved = stored?.children.find((child) => child.identifier === candidate.child.identifier);
    return !candidate.source && (candidate.child.worktreeReady || saved?.worktreeReady) && !candidate.child.planSessionId && !saved?.planSessionId;
  }).length;
  const hasBuilds = Boolean(stored?.children.some((child) => child.buildSessionId || child.state === 'done' || child.state === 'failed'));
  const canStart = candidates.length > 0 && (ready > 0 || Boolean(stored && summary.failed)) && !starting && !coordinationRunning(parent.identifier);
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
      const result = await prepareCoordinationWorktrees(parent, candidates);
      const count = result.children.filter((child) => child.worktreeReady && !child.planSessionId).length;
      await toast(host, 'success', `Prepared ${count} child ${count === 1 ? 'worktree' : 'worktrees'}. Open each child and start its local plan.`);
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
          <Button label="Refresh Plans" variant="outline" size="sm" disabled={loading || starting || preparing || coordinationRunning(parent.identifier)} onClick={() => { void prepare(); }} />
          {prepareCount > 0 && <Button label={preparing ? 'Preparing...' : `Prepare ${prepareCount} ${prepareCount === 1 ? 'Worktree' : 'Worktrees'}`} variant="outline" size="sm" disabled={starting || preparing || coordinationRunning(parent.identifier) || coordinationPreparing(parent.identifier)} onClick={() => { void prepareWorktrees(); }} />}
          {planCount > 0 && <Button label={preparing ? 'Starting...' : `Start ${planCount} Local ${planCount === 1 ? 'Plan' : 'Plans'}`} variant="outline" size="sm" disabled={starting || preparing || coordinationRunning(parent.identifier) || coordinationPreparing(parent.identifier)} onClick={() => { void startPlans(); }} />}
          <Button label={starting ? 'Starting...' : hasBuilds ? 'Resume Builds' : `Start ${ready} ${ready === 1 ? 'Build' : 'Builds'}`} size="sm" disabled={!canStart || preparing} onClick={() => { void start(); }} />
        </>
      )}
    >
      <div class="lin-stack">
        <div class="sui-small sui-muted">
          Each target repository must be a registered OpenChamber project. Prepare Worktrees creates empty linked sessions and worktrees in those projects. Start Local Plans then starts planning in those worktrees without opening the sessions. Each child builds only after its own plan is ready. Closing this dialog does not cancel a running build; reopening Linear+ lets you resume from the saved progress.
        </div>
        {error && <Banner tone="error" title="Could not read child plans" body={error} action={{ label: 'Retry', onClick: () => { void prepare(); } }} />}
        {loading && <Spinner label="Reading child plans" />}
        {!loading && rows.length === 0 && <Banner tone="info" title="No open child issues" body="Create repository-specific child issues and plan them first." />}
        <div class="lin-coordinate-list">
          {rows.map((child) => (
            <div class="lin-coordinate-row" key={child.identifier}>
              <div class="lin-coordinate-main">
                <button type="button" class="lin-link" onClick={() => { onClose(); onOpenIssue(child.identifier); }}>{child.identifier}: {child.title}</button>
                <div class="sui-small sui-muted">
                  {child.repository ?? 'No target repository detected'}
                  {child.projectName ? ` · Project: ${child.projectName}` : ' · Project missing'}
                  {child.worktreeDirectory ? ` · Worktree: ${child.worktreeDirectory}` : ''}
                  {child.dependsOn.length ? ` · Depends on ${child.dependsOn.join(', ')}` : ''}
                </div>
                {child.error && <div class="lin-planning-error sui-small">{child.error}</div>}
                {child.notice && <div class="sui-small sui-muted">{child.notice}</div>}
                {(child.changes ?? []).map((change) => (
                  <button type="button" class="lin-link sui-small" key={change.url} onClick={() => { void host.openUrl(change.url); }}>
                    {change.title}{change.status ? ` (${change.status})` : ''}
                  </button>
                ))}
              </div>
              <div class="lin-coordinate-badges">
                {child.workflow && <Chip>{workflowLabel(child.workflow)}</Chip>}
                <Chip>{stateLabel(child.state)}</Chip>
              </div>
            </div>
          ))}
        </div>
        {stored && summary.total > 0 && (
          <Banner
            tone={summary.failed ? 'warning' : summary.done === summary.total ? 'success' : 'info'}
            title={`${summary.done}/${summary.total} child builds done`}
            body={summary.done === summary.total && !summary.failed ? 'Child implementation is complete. Final cross-repository validation and completion stay on the parent issue.' : 'Failed children can be resumed. Dependents start only after their dependencies complete successfully.'}
          />
        )}
      </div>
    </Modal>
  );
};

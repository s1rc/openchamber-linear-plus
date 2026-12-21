// Live Workflow runs of a session, shown in Linear+ cards and the coordinator dialog. Reads and opens runs through
// OpenChamber's workflow-runs SDK; a host without workflows or without the grant simply shows nothing.
import { useEffect, useState } from 'preact/hooks';
import type { GuestWorkflowRun } from '@openchamber/sdk';
import { host } from './host.ts';
import { Button } from './kit.tsx';

export const useWorkflowRuns = (sessionId: string | null | undefined): GuestWorkflowRun[] => {
  const [runs, setRuns] = useState<GuestWorkflowRun[]>([]);
  useEffect(() => {
    if (!sessionId) { setRuns([]); return undefined; }
    let live = true;
    let stop: (() => void) | undefined;
    setRuns([]);
    void host.onWorkflowRuns(sessionId, (snapshot) => {
      if (!live) return;
      if (snapshot.state === 'ready' || snapshot.state === 'loading') setRuns(snapshot.runs);
      else if (snapshot.state === 'error' || snapshot.state === 'unavailable') setRuns([]);
    }).then((unsubscribe) => {
      if (live) stop = unsubscribe; else unsubscribe();
    }).catch(() => undefined);
    return () => {
      live = false;
      stop?.();
    };
  }, [sessionId]);
  return runs;
};

const stateLabel = (state: GuestWorkflowRun['state']): string => ({
  'awaiting-approval': 'Awaiting approval',
  running: 'Running',
  waiting: 'Needs you',
  completed: 'Completed',
  failed: 'Failed',
  stopped: 'Stopped',
  declined: 'Declined',
}[state] ?? state);

/** The session's workflow runs, latest first, with a button that opens one in OpenChamber's Workflows panel. */
export const WorkflowRunsSummary = ({ sessionId }: { sessionId: string | null | undefined }) => {
  const runs = useWorkflowRuns(sessionId);
  if (!sessionId || runs.length === 0) return null;
  const latest = [...runs].sort((a, b) => b.createdAt - a.createdAt).slice(0, 3);
  return (
    <div class="lin-workflow-runs" aria-label="Workflow runs">
      <div class="sui-small lin-workflow-runs-head">Workflow runs</div>
      {latest.map((run) => {
        const done = run.agents.filter((agent) => agent.state === 'completed').length;
        const agents = `${done}/${run.agentsTotal} done`;
        return (
          <div class="lin-workflow-run" key={run.id}>
            <span class="lin-workflow-run-name" title={run.description || run.name}>{run.name}</span>
            <span class="lin-workflow-run-state" data-state={run.state}>{stateLabel(run.state)}</span>
            {run.currentPhase && <span class="sui-muted sui-small lin-ellipsis">{run.currentPhase}</span>}
            <span class="sui-muted sui-small lin-nowrap">{agents}</span>
            <Button label="Open" variant="ghost" size="xs" onClick={() => { void host.openWorkflowRun(sessionId, run.id).catch(() => undefined); }} />
          </div>
        );
      })}
    </div>
  );
};

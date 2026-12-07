// Reviews planned work items before Linear+ creates them. Child, dependency and related links are explicit.
import { toast } from '@openchamber-ext/shared-ui';
import { useState } from 'preact/hooks';
import { invalidate } from '../../shared/cache.ts';
import { reportExtras } from '../../shared/handoff.ts';
import { host } from '../../shared/host.ts';
import { Banner, Button, Select, TextField } from '../../shared/kit.tsx';
import { applyPlanExtras } from '../../shared/plan-extras-apply.ts';
import { extrasSummary, type ExtraIssue, type ExtrasState, type WorkItemRelationship } from '../../shared/plan-extras.ts';
import { writeErrorText } from '../../shared/writes.ts';
import { Modal } from './modal.tsx';
import { usePlanExtras } from '../../shared/plan-extras-runner.tsx';

const RELATIONSHIPS: { id: WorkItemRelationship; label: string }[] = [
  { id: 'child', label: 'Child of the planned issue' },
  { id: 'blocks', label: 'Blocks the planned issue' },
  { id: 'blockedBy', label: 'Blocked by the planned issue' },
  { id: 'related', label: 'Related follow-up' },
];

export const WorkItemsDialog = ({ state, viewerId, onClose, onCreated }: {
  state: ExtrasState;
  viewerId: string | null;
  onClose: () => void;
  onCreated: () => void;
}) => {
  const [issues, setIssues] = useState<ExtraIssue[]>(state.extras.issues.map((issue) => ({ ...issue, relationship: issue.relationship ?? 'related' })));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const locked = state.state === 'failed' || (state.created?.length ?? 0) > 0;

  const update = (index: number, patch: Partial<ExtraIssue>) => setIssues((current) => current.map((issue, at) => at === index ? { ...issue, ...patch } : issue));
  const create = async () => {
    setBusy(true);
    setError(null);
    try {
      const reviewed = await reportExtras({ sessionId: state.sessionId, action: state.state === 'failed' ? 'retry-extras' : 'update-extras', ...(state.state === 'failed' ? {} : { issues }) });
      if (!reviewed) throw new Error('Linear+ could not save the reviewed work items.');
      const outcome = await applyPlanExtras(reviewed, viewerId);
      if (!outcome) throw new Error('Another Linear+ frame is writing these work items.');
      if (outcome.state.state === 'failed') throw new Error(outcome.state.error ?? 'Linear refused a work item.');
      await toast(host, 'success', `Plan for ${state.identifier}: ${extrasSummary(outcome.state, outcome.label)}.`);
      invalidate('issue');
      invalidate('children:');
      invalidate('status-');
      onCreated();
    } catch (failure) {
      setError(writeErrorText(failure));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal
      title={`Review work items for ${state.identifier}`}
      onClose={onClose}
      footer={(
        <>
          <Button label="Cancel" variant="ghost" size="sm" disabled={busy} onClick={onClose} />
          <Button label={busy ? 'Creating...' : locked ? 'Retry Work Items' : `Create ${issues.length} ${issues.length === 1 ? 'Work Item' : 'Work Items'}`} size="sm" disabled={busy || issues.length === 0} onClick={() => { void create(); }} />
        </>
      )}
    >
      <div class="lin-stack">
        <div class="sui-small sui-muted">
          Child issues are required for the planned issue's acceptance criteria. Blocks and blockedBy create dependency relations. Related is for independent follow-up work. Nothing is created until you click the create button.
        </div>
        {locked && <Banner tone="warning" title="A previous write needs retry" body="Retry keeps the original work items so an issue already created is never duplicated." />}
        {issues.map((issue, index) => (
          <section class="lin-work-item" key={`${index}:${issue.title}`}>
            <div class="lin-work-item-head">
              <strong>Work item {index + 1}</strong>
              <span class="sui-grow" />
              {!locked && <Button label="Remove" variant="ghost" size="xs" disabled={busy} onClick={() => setIssues((current) => current.filter((_, at) => at !== index))} />}
            </div>
            <TextField label="Title" value={issue.title} onChange={(title) => update(index, { title })} disabled={locked || busy} />
            <Select label="Relationship" value={issue.relationship ?? 'related'} options={RELATIONSHIPS} onChange={(relationship) => update(index, { relationship: relationship as WorkItemRelationship })} disabled={locked || busy} />
            <TextField label="Target repository" value={issue.repository ?? ''} onChange={(repository) => update(index, { repository })} placeholder="gitlab.com/group/repository" mono disabled={locked || busy} />
            <TextField label="Description" value={issue.description} onChange={(description) => update(index, { description })} multiline rows={3} disabled={locked || busy} />
            <TextField label="Acceptance criteria" value={issue.acceptance ?? ''} onChange={(acceptance) => update(index, { acceptance })} multiline rows={2} disabled={locked || busy} />
          </section>
        ))}
        {error && <Banner tone="error" title="Could not create the work items" body={error} />}
      </div>
    </Modal>
  );
};

/** Work Status row for plans with proposed work items. Creation stays behind this explicit review click. */
export const PlanExtrasReview = ({ directory, viewerId }: { directory: string; viewerId: string | null }) => {
  const extras = usePlanExtras(directory);
  const [reviewing, setReviewing] = useState<ExtrasState | null>(null);
  const pending = (extras.data ?? []).filter((state) => state.state === 'pending' && state.extras.issues.length > 0);
  return (
    <>
      {pending.map((state) => (
        <div class="lin-status-draft" key={state.sessionId} data-review-extras={state.sessionId}>
          <div class="lin-status-line lin-status-line--wrap">
            <span class="lin-status-label">Plan for <span class="sui-mono lin-status-ref">{state.identifier}</span>: {state.extras.issues.length} proposed work {state.extras.issues.length === 1 ? 'item' : 'items'}</span>
            <span class="lin-status-actions"><Button label="Review Work Items" size="xs" onClick={() => setReviewing(state)} /></span>
          </div>
        </div>
      ))}
      {reviewing && <WorkItemsDialog state={reviewing} viewerId={viewerId} onClose={() => setReviewing(null)} onCreated={() => { setReviewing(null); extras.refresh(); }} />}
    </>
  );
};

// Reviews planned work items before Linear+ creates them. Child, dependency and related links are explicit.
// Opened on its own from the Plan & Build card, or by Write Plan when the plan proposes work items: then the same
// confirm writes the plan text and creates the reviewed work items, with a plan-only escape hatch beside it.
import { toast } from '@openchamber-ext/shared-ui';
import { useState } from 'preact/hooks';
import { invalidate } from './cache.ts';
import { reportExtras } from './handoff.ts';
import type { BuildSource } from './handoff-rules.ts';
import { host } from './host.ts';
import { PRIORITY_NAMES } from './grouping.ts';
import { useIssueDetail } from './issues.ts';
import { Banner, Button, Select, TextField } from './kit.tsx';
import { Modal } from './modal.tsx';
import { applyEstimateOnly, applyPlanExtras } from './plan-extras-apply.ts';
import { extrasSummary, type ExtraIssue, type ExtrasState, type WorkItemRelationship } from './plan-extras.ts';
import { useProjectMilestones } from './projects.ts';
import { planAddedToast, writePlan, type WritePlanOutcome } from './start-build.ts';
import { writeErrorText } from './writes.ts';

const RELATIONSHIPS: { id: WorkItemRelationship; label: string }[] = [
  { id: 'child', label: 'Child of the planned issue' },
  { id: 'blocks', label: 'Blocks the planned issue' },
  { id: 'blockedBy', label: 'Blocked by the planned issue' },
  { id: 'related', label: 'Related follow-up' },
];

export type CombinedPlan = {
  source: BuildSource;
  force?: boolean;
  planText?: string;
  /** Called after the plan text reached the issue, whichever action wrote it. */
  onWritten?: (written: WritePlanOutcome) => void;
};

export type BuildGate = {
  /** Starts the build after the reviewed work items were created. */
  onContinue: () => void;
  /** Starts the build without creating the proposed work items. */
  onSkip: () => void;
};

type Props = {
  state: ExtrasState;
  viewerId: string | null;
  onClose: () => void;
  onCreated?: () => void;
  /** Write Plan opened this: the confirm also writes the plan text and offers Write Plan Only. */
  combined?: CombinedPlan;
  /** Start Build opened this: the confirm creates the work items and then starts the build. */
  buildGate?: BuildGate;
  /** Inside a chat block: draw in the card's flow, so the block grows with the form. */
  inline?: boolean;
};

const countLabel = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;
const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const NO_MILESTONE = '__none__';

export const WorkItemsDialog = ({ state, viewerId, onClose, onCreated, combined, buildGate, inline }: Props) => {
  const [current, setCurrent] = useState(state);
  const [issues, setIssues] = useState<ExtraIssue[]>(state.extras.issues.map((issue) => ({ ...issue, relationship: issue.relationship ?? 'related' })));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [milestoneChoice, setMilestoneChoice] = useState<string | null>(null);
  const [priorityChoice, setPriorityChoice] = useState<string | null>(null);
  const detail = useIssueDetail(state.identifier);
  const projectId = detail.data?.project?.id ?? null;
  const milestoneData = useProjectMilestones(projectId);
  const milestones = milestoneData.data ?? [];
  const showMilestone = Boolean(projectId && milestones.length > 0);
  const selectedMilestone = milestoneChoice ?? detail.data?.projectMilestone?.id ?? NO_MILESTONE;
  const projectMilestoneId = showMilestone && selectedMilestone !== NO_MILESTONE ? selectedMilestone : null;
  const selectedPriority = priorityChoice ?? String(detail.data?.priority ?? 0);
  const waitingForIssue = detail.loading || Boolean(projectId && milestoneData.loading);
  const locked = current.state === 'failed' || (current.created?.length ?? 0) > 0;
  const title = buildGate ? `Start build for ${current.identifier}` : combined ? `Write plan for ${current.identifier}` : `Review work items for ${current.identifier}`;

  const update = (index: number, patch: Partial<ExtraIssue>) => setIssues((value) => value.map((issue, at) => at === index ? { ...issue, ...patch } : issue));
  const create = async () => {
    setBusy(true);
    setError(null);
    try {
      const reviewed = await reportExtras({ sessionId: current.sessionId, action: current.state === 'failed' ? 'retry-extras' : 'update-extras', ...(current.state === 'failed' ? {} : { issues }) });
      if (!reviewed) throw new Error('Linear+ could not save the reviewed work items.');
      let written: WritePlanOutcome | null = null;
      if (combined) {
        written = await writePlan({ identifier: current.identifier }, combined.source, combined.force, combined.planText);
        combined.onWritten?.(written);
        invalidate('issue');
      }
      const outcome = await applyPlanExtras(reviewed, viewerId, { projectMilestoneId, priority: Number(selectedPriority) });
      if (!outcome) throw new Error('Another Linear+ frame is writing these work items.');
      if (outcome.state.state === 'failed') {
        setCurrent(outcome.state);
        throw new Error(outcome.state.error ?? 'Linear refused a work item.');
      }
      const summary = extrasSummary(outcome.state, outcome.label);
      await toast(host, 'success', combined
        ? `${written?.document ? `Wrote a concise plan to ${current.identifier}, with the full plan in a linked document` : `Wrote the plan to ${current.identifier}`}. ${capitalize(summary)}.`
        : `Plan for ${current.identifier}: ${summary}.`);
      invalidate('issue');
      invalidate('children:');
      invalidate('status-');
      invalidate('plan-extras');
      if (buildGate) {
        onClose();
        buildGate.onContinue();
        return;
      }
      onCreated?.();
    } catch (failure) {
      setError(writeErrorText(failure));
    } finally {
      setBusy(false);
    }
  };
  const writeOnly = async () => {
    if (!combined) return;
    setBusy(true);
    setError(null);
    try {
      const written = await writePlan({ identifier: current.identifier }, combined.source, combined.force, combined.planText);
      combined.onWritten?.(written);
      const estimate = await applyEstimateOnly(current.identifier, current.extras.estimate).catch(() => null);
      invalidate('issue');
      await toast(host, 'success', `${planAddedToast(current.identifier, written)}${estimate?.estimateSet !== null && estimate?.estimateSet !== undefined ? ` and set its estimate to ${estimate.label(estimate.estimateSet)}` : ''}`);
      onClose();
    } catch (failure) {
      setError(writeErrorText(failure));
    } finally {
      setBusy(false);
    }
  };

  const items = countLabel(issues.length, 'Work Item', 'Work Items');
  const primaryLabel = buildGate
    ? locked ? `Retry ${items} and Start Build` : `Create ${items} and Start Build`
    : locked
      ? combined ? `Write Plan and Retry ${items}` : 'Retry Work Items'
      : combined ? `Write Plan and Create ${items}` : `Create ${items}`;
  const footer = (
    <>
      <Button label="Cancel" variant="ghost" size="sm" disabled={busy} onClick={onClose} />
      {buildGate && <Button label="Start Build Without Creating" variant="outline" size="sm" disabled={busy} onClick={() => { onClose(); buildGate.onSkip(); }} />}
      {combined && <Button label="Write Plan Only" variant="outline" size="sm" disabled={busy} onClick={() => { void writeOnly(); }} />}
      <Button label={busy ? 'Creating...' : primaryLabel} size="sm" disabled={busy || issues.length === 0 || waitingForIssue} onClick={() => { void create(); }} />
    </>
  );
  const content = (
    <>
      <div class="sui-small sui-muted">
        {buildGate && `Starting the build also ${current.extras.estimate !== null ? 'sets its estimate and ' : ''}creates the work items below.`}
        {combined && `Writing ${current.identifier}'s plan also ${current.extras.estimate !== null ? 'sets its estimate and ' : ''}creates the work items below.`}
        {' '}Child issues are required for the planned issue's acceptance criteria. Blocks and blockedBy create dependency relations. Related is for independent follow-up work. Nothing is created until you click the create button.
      </div>
      <Select
        label="Priority"
        value={selectedPriority}
        options={[0, 1, 2, 3, 4].map((priority) => ({ id: String(priority), label: PRIORITY_NAMES[priority]! }))}
        onChange={setPriorityChoice}
        disabled={busy}
      />
      {showMilestone && (
        <Select
          label="Project milestone"
          value={selectedMilestone}
          options={[{ id: NO_MILESTONE, label: 'No milestone' }, ...milestones.map((milestone) => ({ id: milestone.id, label: milestone.name }))]}
          searchable={milestones.length >= 8}
          searchPlaceholder="Find a milestone..."
          onChange={setMilestoneChoice}
          disabled={busy}
        />
      )}
      {locked && <Banner tone="warning" title="A previous write needs retry" body="Retry keeps the original work items so an issue already created is never duplicated." />}
      {issues.map((issue, index) => (
        <section class="lin-work-item" key={`${index}:${issue.title}`}>
          <div class="lin-work-item-head">
            <strong>Work item {index + 1}</strong>
            <span class="sui-grow" />
            {!locked && <Button label="Remove" variant="ghost" size="xs" disabled={busy} onClick={() => setIssues((value) => value.filter((_, at) => at !== index))} />}
          </div>
          <TextField label="Title" value={issue.title} onChange={(value) => update(index, { title: value })} disabled={locked || busy} />
          <Select label="Relationship" value={issue.relationship ?? 'related'} options={RELATIONSHIPS} onChange={(relationship) => update(index, { relationship: relationship as WorkItemRelationship })} disabled={locked || busy} />
          <TextField label="Target repository" value={issue.repository ?? ''} onChange={(repository) => update(index, { repository })} placeholder="gitlab.com/group/repository" mono disabled={locked || busy} />
          <TextField label="Description" value={issue.description} onChange={(description) => update(index, { description })} multiline rows={3} disabled={locked || busy} />
          <TextField label="Acceptance criteria" value={issue.acceptance ?? ''} onChange={(acceptance) => update(index, { acceptance })} multiline rows={2} disabled={locked || busy} />
        </section>
      ))}
      {error && <Banner tone="error" title={combined ? 'Could not write the plan and work items' : 'Could not create the work items'} body={error} />}
    </>
  );
  if (inline) {
    return (
      <section class="lin-block-start lin-work-items-inline" role="dialog" aria-label={title}>
        <h3 class="lin-modal-title">{title}</h3>
        <div class="lin-stack">{content}</div>
        <div class="lin-modal-foot">{footer}</div>
      </section>
    );
  }
  return (
    <Modal title={title} onClose={onClose} footer={footer}>
      <div class="lin-stack">{content}</div>
    </Modal>
  );
};

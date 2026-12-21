// Write Plan: writes the planning session's plan into the issue's description and starts nothing, for when someone
// else picks the work up in a session of their own. A Linear write, on the click. When the plan proposes work items,
// the click opens their review instead, so one confirm writes the plan and creates the reviewed work items. A reply
// that is not a plan is refused with the reason; Start build's panel can still use it anyway.
import { toast } from '@openchamber-ext/shared-ui';
import { useState } from 'preact/hooks';
import { invalidate } from './cache.ts';
import { fetchSessionExtras, previewPlan } from './handoff.ts';
import { NOT_A_PLAN_TEXT, type BuildSource } from './handoff-rules.ts';
import { host } from './host.ts';
import { Button } from './kit.tsx';
import { hasReviewableWorkItems, type ExtrasState } from './plan-extras.ts';
import { planAddedToast, writePlan, type WritePlanOutcome } from './start-build.ts';
import { WorkItemsDialog } from './work-items-dialog.tsx';
import { viewerIdNow } from './workspace.ts';
import { writeErrorText } from './writes.ts';

type Props = {
  identifier: string;
  source: BuildSource;
  label?: string;
  /** The label once the plan is in the description. */
  doneLabel?: string;
  size?: 'xs' | 'sm';
  variant?: 'outline' | 'ghost';
  disabled?: boolean;
  /** Inside a chat block: draw the work item review in the card, not as a modal in the block frame. */
  inline?: boolean;
  /** Told when a write starts and ends, so the caller can hold its other buttons meanwhile. */
  onBusy?: (busy: boolean) => void;
};

export const AddPlanButton = ({ identifier, source, label = 'Write Plan', doneLabel = 'Plan Written', size = 'sm', variant = 'outline', disabled, inline, onBusy }: Props) => {
  const [busy, setBusy] = useState(false);
  const [added, setAdded] = useState(false);
  const [review, setReview] = useState<ExtrasState | null>(null);
  const markWritten = (_written: WritePlanOutcome) => {
    setAdded(true);
    invalidate('issue');
  };
  const add = async () => {
    setBusy(true);
    onBusy?.(true);
    try {
      const extras = await fetchSessionExtras(source.sessionId).catch(() => null);
      if (extras && hasReviewableWorkItems(extras)) {
        const preview = await previewPlan({ source, identifier });
        if (!preview.isPlan) throw new Error(NOT_A_PLAN_TEXT);
        setReview(extras);
        return;
      }
      const written = await writePlan({ identifier }, source);
      markWritten(written);
      await toast(host, 'success', planAddedToast(identifier, written));
    } catch (error) {
      await toast(host, 'error', `Could not add the plan to ${identifier}: ${writeErrorText(error)}`);
    } finally {
      setBusy(false);
      onBusy?.(false);
    }
  };
  return (
    <>
      <span class="lin-inline" title={`Adds the plan from ${source.title} to the end of ${identifier}'s description and starts nothing. If the plan proposes work items, you review and create them first. A plan added before is replaced.`}>
        <Button label={added ? doneLabel : label} variant={variant} size={size} loading={busy} disabled={disabled || busy} onClick={() => { void add(); }} />
      </span>
      {review && (
        <WorkItemsDialog
          state={review}
          viewerId={viewerIdNow()}
          inline={inline}
          combined={{ source, onWritten: markWritten }}
          onClose={() => setReview(null)}
          onCreated={() => setReview(null)}
        />
      )}
    </>
  );
};

// "Plan ready for ENG-123" with Start Build, Write Plan and Dismiss, in the Work Status section. Starting the build is a
// click here; the service only listed the plan. When the plan proposes work items, Start Build opens their review first.
import { toast } from '@openchamber-ext/shared-ui';
import { useState } from 'preact/hooks';
import { invalidate } from './cache.ts';
import { dismissHandoff, fetchSessionExtras } from './handoff.ts';
import type { Handoff } from './handoff-rules.ts';
import { host } from './host.ts';
import { Button } from './kit.tsx';
import { BlockerGate } from './blocker-gate.tsx';
import { readUnresolvedBlockers, type Blocker } from './blockers.ts';
import { AddPlanButton } from './add-plan-button.tsx';
import { hasReviewableWorkItems, type ExtrasState } from './plan-extras.ts';
import { sourceOfHandoff, startBuildFromHandoff } from './start-build.ts';
import { openStartedSession } from './start-session.ts';
import { WorkItemsDialog } from './work-items-dialog.tsx';
import { viewerIdNow } from './workspace.ts';
import { writeErrorText } from './writes.ts';

export const HandoffRow = ({ handoff, onDone }: { handoff: Handoff; onDone: () => void }) => {
  const [busy, setBusy] = useState<'build' | 'plan' | 'dismiss' | null>(null);
  const [blockers, setBlockers] = useState<Blocker[]>([]);
  const [acceptBlockers, setAcceptBlockers] = useState(false);
  const [review, setReview] = useState<ExtrasState | null>(null);

  const startNow = async () => {
    setBusy('build');
    try {
      const outcome = await startBuildFromHandoff(handoff);
      if (outcome.moveError) await toast(host, 'error', `Build started, but ${handoff.identifier} was not moved: ${outcome.moveError}`);
      await toast(host, 'success', `${outcome.postedDocument ? 'Added a concise plan and full plan document to the issue and started' : outcome.posted ? 'Added the plan to the issue and started' : 'Started'} a build for ${handoff.identifier}${outcome.moved ? ` and moved it to ${outcome.target!.name}` : ''}.`);
      if (outcome.moved) invalidate('status-');
      onDone();
      await openStartedSession(outcome.sessionId);
    } catch (error) {
      await toast(host, 'error', `Could not start the build: ${writeErrorText(error)}`);
      setBusy(null);
    }
  };
  const build = async () => {
    setBusy('build');
    try {
      // This row has only the handoff. Read the issue once before the first start; unresolved blockers then need
      // an explicit opt-in below. The build itself still reads the issue again for its statuses.
      if (!acceptBlockers) {
        const found = await readUnresolvedBlockers(handoff.identifier);
        if (found.length) {
          setBlockers(found);
          setBusy(null);
          return;
        }
      }
      const extras = await fetchSessionExtras(handoff.sessionId).catch(() => null);
      if (extras && hasReviewableWorkItems(extras)) {
        setReview(extras);
        setBusy(null);
        return;
      }
      await startNow();
    } catch (error) {
      await toast(host, 'error', `Could not start the build: ${writeErrorText(error)}`);
      setBusy(null);
    }
  };
  const dismiss = async () => {
    setBusy('dismiss');
    if (await dismissHandoff(handoff.id)) onDone();
    else {
      await toast(host, 'error', 'Could not dismiss the plan. Try again.');
      setBusy(null);
    }
  };

  return (
    <div class="lin-status-draft" data-handoff={handoff.id}>
      <BlockerGate blockers={blockers} accepted={acceptBlockers} onChange={setAcceptBlockers} action="Start build anyway" />
      <div class="lin-status-line lin-status-line--wrap lin-status-line--static">
        <span class="lin-status-label" title={handoff.sessionTitle}>Plan ready for <span class="sui-mono lin-status-ref">{handoff.identifier}</span></span>
        <span class="lin-status-actions">
          <Button label={handoff.postPlan ? 'Write Plan and Build' : 'Start Build'} size="xs" loading={busy === 'build'} disabled={busy !== null || (blockers.length > 0 && !acceptBlockers)} onClick={() => { void build(); }} />
          <AddPlanButton identifier={handoff.identifier} source={sourceOfHandoff(handoff)} size="xs" disabled={busy !== null && busy !== 'plan'} onBusy={(on) => setBusy(on ? 'plan' : null)} />
          <Button label="Dismiss" variant="ghost" size="xs" loading={busy === 'dismiss'} disabled={busy !== null} onClick={() => { void dismiss(); }} />
        </span>
      </div>
      {review && (
        <WorkItemsDialog
          state={review}
          viewerId={viewerIdNow()}
          buildGate={{ onContinue: () => { void startNow(); }, onSkip: () => { void startNow(); } }}
          onClose={() => setReview(null)}
        />
      )}
    </div>
  );
};

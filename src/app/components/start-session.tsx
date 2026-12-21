// Start session from an issue: a new OpenChamber session with the issue attached, in a worktree on
// Linear's branch name by default, and the issue moved to its team's first started status.
import { toast } from '@openchamber-ext/shared-ui';
import { useEffect, useState } from 'preact/hooks';
import { host, useReady } from '../../shared/host.ts';
import { Banner, Button, Switch } from '../../shared/kit.tsx';
import { BlockerGate } from '../../shared/blocker-gate.tsx';
import { unresolvedBlockers } from '../../shared/blockers.ts';
import { ModelPick } from '../../shared/model-pick.tsx';
import { MoveRow, useMoveChoice } from '../../shared/move-row.tsx';
import { retryBranchName } from '../../shared/moves.ts';
import { branchExists, findIssueWorktree, openStartedSession, startPlanFor, startSessionFor } from '../../shared/start-session.ts';
import { getLeadMode, getStartMoves, getStartState, setStartState } from '../../shared/storage.ts';
import type { IssueDetail } from '../../shared/types.ts';
import { Modal } from '../../shared/modal.tsx';

/** `plan`: Start plan, the plan session with the folder's plan agent and model; else Start session. */
export const StartSessionDialog = ({ issue, plan, onClose }: { issue: IssueDetail; plan?: boolean; onClose: () => void }) => {
  const noun = plan ? 'plan' : 'session';
  const [worktree, setWorktree] = useState(true);
  const [allowMove, setAllowMove] = useState(true);
  const [busy, setBusy] = useState(false);
  const [reason, setReason] = useState<string | null>(null);
  // A worktree that was made for a session that then failed to start: retry there, never make a second.
  const [made, setMade] = useState<string | null>(null);
  // The lead session made with that worktree, to send the plan step to on retry.
  const [madeSession, setMadeSession] = useState<string | null>(null);
  const [lead, setLead] = useState<boolean | null>(null);
  // A worktree that already holds the issue's branch: the session starts there, as a second one would be refused.
  const [found, setFound] = useState<string | null>(null);
  const directory = useReady()?.directory ?? null;
  const existing = made ?? found;
  // New-worktree starts the host refused: each one moves to the next branch name, in case the name is taken.
  const [refused, setRefused] = useState(0);
  const [skippedBranch, setSkippedBranch] = useState(false);
  const branch = retryBranchName(issue.branchName, refused);
  const [lastState, setLastState] = useState<string | null>(null);
  // The remembered status is read before the first click can use it.
  const [prefLoaded, setPrefLoaded] = useState(false);
  const choice = useMoveChoice(plan ? 'plan' : 'session', issue, lastState, allowMove);
  const [model, setModel] = useState('');
  const [effort, setEffort] = useState('');
  const [acceptBlockers, setAcceptBlockers] = useState(false);
  const blockers = unresolvedBlockers(issue);
  useEffect(() => { void getStartMoves().then(setAllowMove); }, []);
  useEffect(() => { if (plan) void getLeadMode().then(setLead, () => setLead(false)); }, [plan]);
  useEffect(() => { void getStartState(issue.team.id).then(setLastState, () => undefined).finally(() => setPrefLoaded(true)); }, [issue.team.id]);
  useEffect(() => { void findIssueWorktree(directory, issue.branchName).then(setFound); }, [directory, issue.branchName]);
  // A branch left behind by a removed worktree would make the new worktree start fail. Check first and move to
  // the next free suffix, so the dialog shows the branch it will really create.
  useEffect(() => {
    if (!worktree || existing || busy || refused >= 20) return undefined;
    let live = true;
    void branchExists(directory, branch).then((taken) => {
      if (!live || !taken) return;
      setSkippedBranch(true);
      setRefused((n) => n + 1);
    });
    return () => { live = false; };
  }, [directory, issue.branchName, refused, worktree, existing, busy]);

  const start = async () => {
    setBusy(true);
    try {
      const outcome = await (plan ? startPlanFor : startSessionFor)(issue, { worktree, move: choice.move, existing, branch, state: choice.selected, directoryHint: directory, ...(plan && model ? { model } : {}), ...(plan && effort ? { variant: effort } : {}), ...(plan && lead !== null ? { lead, existingSession: madeSession } : {}) });
      if (!outcome.started) {
        setMade(outcome.directory);
        setMadeSession(outcome.session ?? null);
        setReason(outcome.error ?? null);
        return;
      }
      if (!plan && outcome.moved && outcome.target) void setStartState(issue.team.id, outcome.target.name).catch(() => undefined);
      if (outcome.moveError) await toast(host, 'error', `The ${noun} started, but ${issue.identifier} was not moved: ${outcome.moveError}`);
      await toast(host, 'success', `Started a ${noun} for ${issue.identifier}${outcome.moved ? ` and moved it to ${outcome.target!.name}` : ''}`);
      onClose();
      await openStartedSession(outcome.sessionId);
    } catch (error) {
      const newWorktree = worktree && !existing;
      if (newWorktree) setRefused((n) => n + 1);
      const hint = newWorktree ? ` A branch named ${branch} may already exist; starting again tries ${retryBranchName(issue.branchName, refused + 1)}.` : '';
      await toast(host, 'error', `Could not start a ${noun}: ${(error instanceof Error ? error.message : String(error)).replace(/\.+$/, '')}.${hint}`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal
      title={`Start a ${noun} for ${issue.identifier}`}
      onClose={onClose}
      footer={(
        <>
          <Button label="Cancel" variant="ghost" size="sm" onClick={onClose} />
          <Button label={busy ? 'Starting...' : made ? 'Retry in That Worktree' : plan ? 'Start Plan' : 'Start Session'} size="sm" disabled={busy || !prefLoaded || (blockers.length > 0 && !acceptBlockers)} onClick={() => { void start(); }} />
        </>
      )}
    >
      <div class="sui-small">{issue.title}</div>
      {made && (
        <Banner tone="warning" title={`The worktree is ready, but the ${noun} did not start`} body={reason ? `${reason} Retry starts it in ${made}.` : `Retry starts the ${noun} in ${made}.`} />
      )}
      {!made && found && <Banner tone="info" title="This issue already has a worktree" body={`The session starts in ${found}, on branch ${issue.branchName}.`} />}
      {!existing && worktree && skippedBranch && (
        <Banner tone="info" title="Using a fresh branch name" body={`The branch ${issue.branchName} already exists without an active worktree, so a new worktree will be created on ${branch}.`} />
      )}
      <Switch
        label={existing ? 'Work in the existing worktree' : 'Work in a new worktree'}
        description={`Branch ${branch}`}
        checked={worktree || Boolean(existing)}
        disabled={Boolean(existing) || busy}
        onChange={setWorktree}
      />
      <BlockerGate blockers={blockers} accepted={acceptBlockers} onChange={setAcceptBlockers} action={plan ? 'Start plan anyway' : 'Start session anyway'} />
      <MoveRow choice={choice} disabled={busy} />
      {plan && <ModelPick role="plan" directory={directory} value={model} onChange={setModel} effort={effort} onEffortChange={setEffort} disabled={busy} />}
      <div class="sui-muted sui-small">
        {!plan
          ? "The session gets the issue's title, status, description and latest comments."
          : lead
            ? "The first session in the worktree is the lead. It starts the plan as a session nested under it, with the issue's title, status, description and latest comments, repository scope and related plans, the plan agent from Settings and the model above. When you click Start build, the lead starts the build the same way. The plan changes no files."
            : "The plan session gets the issue's title, status, description and latest comments, repository scope and related plans, and the plan agent from Settings, on the model above. It plans and stops: it changes no files. An empty first session also appears: the host needs it to make the worktree. Turn on the lead in Settings to use that session instead."}
      </div>
    </Modal>
  );
};

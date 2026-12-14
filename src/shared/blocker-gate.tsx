// A warning and an explicit opt-in shared by plan, build and coordinated-run dialogs. The action stays disabled
// in the caller until `accepted` is true; creating a worktree needs no such confirmation.
import { Banner, Switch } from './kit.tsx';
import type { Blocker } from './blockers.ts';

export const BlockerGate = ({ blockers, accepted, onChange, action }: {
  blockers: readonly Blocker[];
  accepted: boolean;
  onChange: (accepted: boolean) => void;
  action: string;
}) => {
  if (blockers.length === 0) return null;
  const identifiers = [...new Set(blockers.map((blocker) => blocker.identifier))];
  const body = blockers.map((blocker) =>
    `${blocker.blockedIdentifier ? `${blocker.blockedIdentifier} is blocked by ` : ''}${blocker.identifier}: ${blocker.title} (${blocker.state.name}).`,
  ).join(' ');
  return (
    <>
      <Banner tone="warning" title={`Unresolved ${identifiers.length === 1 ? 'blocking issue' : 'blocking issues'}: ${identifiers.join(', ')}`} body={body} />
      <Switch label={action} description="Proceed even though these blocking issues are not done." checked={accepted} onChange={onChange} />
    </>
  );
};

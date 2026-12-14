// Bulk actions for the issue list. One choice applies to every selected issue; where Linear scopes a value to a
// team or project, the dialog asks once per team or project. Writes run through the same path as single edits.
import { toast } from '@openchamber-ext/shared-ui';
import { useState } from 'preact/hooks';
import { labelsChange, type LabelMode } from '../../shared/bulk.ts';
import { estimateLabel } from '../../shared/format.ts';
import { compareStates, PRIORITY_NAMES } from '../../shared/grouping.ts';
import { host } from '../../shared/host.ts';
import { Banner, Button, Select } from '../../shared/kit.tsx';
import { estimateScale, type Change } from '../../shared/moves.ts';
import { useProjectMilestones, useTeamProjects } from '../../shared/projects.ts';
import { useTeamPeople } from '../../shared/team-data.ts';
import type { IssueRow, Label, Team, WorkflowState } from '../../shared/types.ts';
import { updateIssue } from '../../shared/writes.ts';
import { useWorkspace } from '../../shared/workspace.ts';
import { LabelPicker } from './property-editors.tsx';
import { Modal } from './modal.tsx';

type Action = 'status' | 'priority' | 'assignee' | 'project' | 'milestone' | 'labels' | 'estimate';
type TeamGroup = { id: string; key: string; team: Team | undefined };
type ProjectGroup = { id: string; name: string };
type ChangeMap = Record<string, Change>;

const NONE = '__none__';
const ACTIONS: { id: Action; label: string }[] = [
  { id: 'status', label: 'Change status' }, { id: 'priority', label: 'Change priority' }, { id: 'assignee', label: 'Assign to' },
  { id: 'project', label: 'Move to project' }, { id: 'milestone', label: 'Move to milestone' },
  { id: 'labels', label: 'Change or add labels' }, { id: 'estimate', label: 'Set estimate' },
];

const StatusChoices = ({ teams, states, values, onChange }: { teams: TeamGroup[]; states: ReadonlyMap<string, WorkflowState[]> | undefined; values: ChangeMap; onChange: (id: string, change: Change) => void }) => (
  <>
    {teams.map(({ id, key }) => {
      const options = [...(states?.get(id) ?? [])].sort(compareStates);
      return (
        <Select
          key={id}
          value={String(values[id]?.input.stateId ?? '')}
          placeholder={`${key}: choose status`}
          options={[{ id: '', label: `${key}: choose status` }, ...options.map((state) => ({ id: state.id, label: state.name }))]}
          onChange={(stateId) => {
            const state = options.find((item) => item.id === stateId);
            if (state) onChange(id, { input: { stateId }, patch: { state } });
          }}
        />
      );
    })}
  </>
);

const AssigneeChoice = ({ group, value, onChange }: { group: TeamGroup; value: Change | undefined; onChange: (change: Change) => void }) => {
  const people = useTeamPeople(group.id);
  const members = people.data?.members ?? [];
  return (
    <Select
      value={value?.input.assigneeId === null ? NONE : String(value?.input.assigneeId ?? '')}
      searchable
      placeholder={`${group.key}: choose assignee`}
      options={[
        { id: '', label: `${group.key}: choose assignee` }, { id: NONE, label: 'No assignee' },
        ...members.map((member) => ({ id: member.id, label: member.name })),
      ]}
      onChange={(id) => {
        if (!id) return;
        const assignee = members.find((member) => member.id === id) ?? null;
        onChange({ input: { assigneeId: id === NONE ? null : id }, patch: { assignee } });
      }}
    />
  );
};

const ProjectChoice = ({ group, value, onChange }: { group: TeamGroup; value: Change | undefined; onChange: (change: Change) => void }) => {
  const query = useTeamProjects([group.id]);
  const projects = query.data ?? [];
  return (
    <Select
      value={value?.input.projectId === null ? NONE : String(value?.input.projectId ?? '')}
      searchable
      placeholder={`${group.key}: choose project`}
      options={[{ id: '', label: `${group.key}: choose project` }, { id: NONE, label: 'No project' }, ...projects.map((project) => ({ id: project.id, label: project.name }))]}
      onChange={(id) => {
        if (!id) return;
        const project = projects.find((item) => item.id === id) ?? null;
        onChange({ input: { projectId: id === NONE ? null : id }, patch: { project, projectMilestone: null } });
      }}
    />
  );
};

const MilestoneChoice = ({ project, value, onChange }: { project: ProjectGroup; value: Change | undefined; onChange: (change: Change) => void }) => {
  const query = useProjectMilestones(project.id);
  const milestones = query.data ?? [];
  return (
    <Select
      value={value?.input.projectMilestoneId === null ? NONE : String(value?.input.projectMilestoneId ?? '')}
      searchable
      placeholder={`${project.name}: choose milestone`}
      options={[{ id: '', label: `${project.name}: choose milestone` }, { id: NONE, label: 'No milestone' }, ...milestones.map((milestone) => ({ id: milestone.id, label: milestone.name }))]}
      onChange={(id) => {
        if (!id) return;
        const projectMilestone = milestones.find((item) => item.id === id) ?? null;
        onChange({ input: { projectMilestoneId: id === NONE ? null : id }, patch: { projectMilestone } });
      }}
    />
  );
};

const EstimateChoice = ({ group, value, onChange }: { group: TeamGroup; value: Change | undefined; onChange: (change: Change) => void }) => {
  const scale = estimateScale(group.team);
  const type = group.team?.issueEstimationType;
  return (
    <Select
      value={value?.input.estimate === null ? NONE : String(value?.input.estimate ?? '')}
      placeholder={`${group.key}: choose estimate`}
      options={[{ id: '', label: `${group.key}: choose estimate` }, { id: NONE, label: 'No estimate' }, ...scale.map((estimate) => ({ id: String(estimate), label: `${estimateLabel(estimate, type) ?? estimate}${type === 'tShirt' ? '' : ' points'}` }))]}
      onChange={(id) => {
        if (!id) return;
        onChange({ input: { estimate: id === NONE ? null : Number(id) }, patch: { estimate: id === NONE ? null : Number(id) } });
      }}
    />
  );
};

export const BulkActionDialog = ({ issues, onClose, onDone }: { issues: IssueRow[]; onClose: () => void; onDone: () => void }) => {
  const workspace = useWorkspace();
  const [action, setAction] = useState<Action>('status');
  const [values, setValues] = useState<ChangeMap>({});
  const [priority, setPriority] = useState('');
  const [labelMode, setLabelMode] = useState<LabelMode>('add');
  const [labelValues, setLabelValues] = useState<Record<string, Label[]>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const teams = [...new Map(issues.map((issue) => [issue.team.id, { id: issue.team.id, key: issue.team.key, team: workspace.data?.teamsById.get(issue.team.id) }])).values()];
  const projects = [...new Map(issues.flatMap((issue) => issue.project ? [[issue.project.id, { id: issue.project.id, name: issue.project.name }] as const] : [])).values()];
  const chooseAction = (next: Action) => {
    setAction(next);
    setValues({});
    setPriority('');
    setLabelValues({});
    setError(null);
  };
  const ready = (() => {
    if (action === 'priority') return priority !== '';
    if (action === 'labels') return Object.values(labelValues).some((labels) => labels.length > 0);
    if (action === 'milestone') return projects.length > 0 && projects.every((project) => values[project.id]);
    return teams.every((team) => values[team.id]);
  })();
  const changeFor = (issue: IssueRow): Change | null => {
    if (action === 'labels') {
      const labels = labelValues[issue.team.id] ?? [];
      return labels.length ? labelsChange(issue, labels, labelMode) : null;
    }
    if (action === 'priority') {
      const value = Number(priority) as IssueRow['priority'];
      return { input: { priority: value }, patch: { priority: value } };
    }
    if (action === 'milestone') return issue.project ? values[issue.project.id] ?? null : null;
    return values[issue.team.id] ?? null;
  };
  const apply = async () => {
    if (!ready || busy) return;
    setBusy(true);
    setError(null);
    const failed: string[] = [];
    let updated = 0;
    for (const issue of issues) {
      const change = changeFor(issue);
      if (!change) continue;
      try {
        await updateIssue(issue, change);
        updated += 1;
      } catch {
        failed.push(issue.identifier);
      }
    }
    if (failed.length) {
      setError(`${failed.join(', ')} could not be updated. Successful changes were kept; retry applies the remaining changes.`);
      setBusy(false);
      return;
    }
    await toast(host, 'success', `Updated ${updated} ${updated === 1 ? 'issue' : 'issues'}.`);
    onDone();
    onClose();
  };
  return (
    <Modal
      title={`Bulk actions for ${issues.length} ${issues.length === 1 ? 'issue' : 'issues'}`}
      onClose={onClose}
      footer={(
        <>
          <Button label="Cancel" variant="ghost" size="sm" disabled={busy} onClick={onClose} />
          <Button label={busy ? 'Applying...' : `Apply to ${issues.length} ${issues.length === 1 ? 'issue' : 'issues'}`} size="sm" disabled={!ready || busy} onClick={() => { void apply(); }} />
        </>
      )}
    >
      <div class="lin-stack">
        <Select value={action} options={ACTIONS} onChange={(id) => chooseAction(id as Action)} />
        {action === 'status' && <StatusChoices teams={teams} states={workspace.data?.statesByTeam} values={values} onChange={(id, change) => setValues((current) => ({ ...current, [id]: change }))} />}
        {action === 'priority' && <Select value={priority} placeholder="Choose priority" options={[{ id: '', label: 'Choose priority' }, ...[1, 2, 3, 4, 0].map((value) => ({ id: String(value), label: PRIORITY_NAMES[value]! }))]} onChange={setPriority} />}
        {action === 'assignee' && teams.map((group) => <AssigneeChoice key={group.id} group={group} value={values[group.id]} onChange={(change) => setValues((current) => ({ ...current, [group.id]: change }))} />)}
        {action === 'project' && teams.map((group) => <ProjectChoice key={group.id} group={group} value={values[group.id]} onChange={(change) => setValues((current) => ({ ...current, [group.id]: change }))} />)}
        {action === 'milestone' && (
          <>
            {projects.map((project) => <MilestoneChoice key={project.id} project={project} value={values[project.id]} onChange={(change) => setValues((current) => ({ ...current, [project.id]: change }))} />)}
            {projects.length < issues.length && <div class="sui-muted sui-small">Issues without a project keep their current milestone.</div>}
          </>
        )}
        {action === 'labels' && (
          <>
            <Select value={labelMode} options={[{ id: 'add', label: 'Add these labels' }, { id: 'remove', label: 'Remove these labels' }]} onChange={(id) => setLabelMode(id as LabelMode)} />
            {teams.map((group) => (
              <div key={group.id}>
                <div class="sui-small sui-muted">{group.key}</div>
                <LabelPicker teamId={group.id} chosen={labelValues[group.id] ?? []} onChange={(labels) => setLabelValues((current) => ({ ...current, [group.id]: labels }))} startOpen />
              </div>
            ))}
          </>
        )}
        {action === 'estimate' && teams.map((group) => <EstimateChoice key={group.id} group={group} value={values[group.id]} onChange={(change) => setValues((current) => ({ ...current, [group.id]: change }))} />)}
        {error && <Banner tone="error" title="Some changes were not saved" body={error} />}
      </div>
    </Modal>
  );
};

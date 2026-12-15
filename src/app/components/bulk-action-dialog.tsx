// Linear's command palette for a multi-selection. Property choices come from the same menu model as
// right-clicking one issue. Team- and project-scoped choices stay separate when a selection needs them.
import { toast } from '@openchamber-ext/shared-ui';
import { useEffect, useRef, useState } from 'preact/hooks';
import { issueCopyText, labelsChange, linkedPullRequestUrls, matchesChange, type IssueCopy } from '../../shared/bulk.ts';
import { host } from '../../shared/host.ts';
import { copyText } from '../../shared/icon-buttons.tsx';
import { filterItems, isShortcut, issueMenu, reminderTimes, type GlyphName, type MenuItem } from '../../shared/issue-menu.ts';
import { useQuery } from '../../shared/cache.ts';
import { acceptStateOf, estimateScale, type Change } from '../../shared/moves.ts';
import { gql } from '../../shared/linear.ts';
import { CUSTOMERS, ISSUE_RELEASES } from '../../shared/queries.ts';
import { useProjectMilestones, useTeamProjects } from '../../shared/projects.ts';
import { useOpenCycles, useTeamPeople } from '../../shared/team-data.ts';
import type { CustomersResult, IssueReleasesResult, IssueRow, Label, Team } from '../../shared/types.ts';
import { addCustomerRequest, deleteIssue, favoriteIssue, moveIssueToTeam, remindIssue, updateIssue } from '../../shared/writes.ts';
import { useWorkspace } from '../../shared/workspace.ts';
import { Banner, Button, Select, TextField } from '../../shared/kit.tsx';
import { MenuItemIcon } from './issue-menu.tsx';

export type PropertyAction = 'status' | 'priority' | 'assignee' | 'due' | 'labels' | 'project' | 'milestone' | 'estimate' | 'cycle';
type PaletteAction = PropertyAction | 'release' | 'team' | 'customer' | 'reminder' | 'delete';
type Group = { id: string; key: string; team: Team | undefined; issues: IssueRow[] };
type ChangeMap = Record<string, Change>;
type Target = { issue: IssueRow; change: Change };
type Operation = { issue: IssueRow; run: () => Promise<unknown> };

const action = (id: PropertyAction, label: string, shortcut: string, name: GlyphName): MenuItem => ({
  id, label, shortcut, icon: { kind: 'glyph', name }, children: [],
});

const ACTIONS: MenuItem[] = [
  action('assignee', 'Assign to...', '⌘A', 'assignee'),
  action('status', 'Change status...', '⌘S', 'status'),
  action('priority', 'Change priority...', '⌘P', 'priority'),
  action('project', 'Move to project...', '⌘⇧P', 'project'),
  action('milestone', 'Move to milestone...', '⌘⇧M', 'milestone'),
  action('labels', 'Change or add labels...', '⌘L', 'labels'),
  action('estimate', 'Change estimate...', '⌘⇧E', 'estimate'),
  action('due', 'Change due date...', '⌘⇧D', 'due'),
  action('cycle', 'Move to cycle...', '⌘⇧C', 'cycle'),
];
const command = (id: string, label: string, name: GlyphName, shortcut?: string): MenuItem => ({
  id, label, shortcut, icon: { kind: 'glyph', name },
});
const copyCommand = (id: string, label: string, text: string, what: string, shortcut?: string): MenuItem => ({
  ...command(id, label, 'copy', shortcut), action: { kind: 'copy', text, what },
});

const PROPERTY_ACTIONS = new Set(ACTIONS.map((item) => item.id));
const isPropertyAction = (id: PaletteAction | null): id is PropertyAction => Boolean(id && PROPERTY_ACTIONS.has(id));

const localToday = (): string => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
};

const choiceShortcut = (items: MenuItem[], index: number, enabled: boolean): string | undefined => {
  const item = items[index]!;
  if (!enabled) return item.shortcut;
  const clears = (choice: MenuItem) => choice.id.endsWith(':none') || choice.id === 'priority:0';
  if (clears(item)) return '0';
  const ordinal = items.slice(0, index + 1).filter((choice) => !clears(choice)).length;
  return ordinal <= 9 ? String(ordinal) : undefined;
};

const CommandRow = ({ item, rowKey, active, shortcut, busy, onHover, onChoose }: {
  item: MenuItem;
  rowKey: string;
  active: boolean;
  shortcut?: string;
  busy: boolean;
  onHover: () => void;
  onChoose: () => void;
}) => (
  <button
    type="button"
    role="menuitem"
    class="lin-menu-item lin-command-row"
    data-command-item={item.id}
    data-command-key={rowKey}
    data-shortcut={shortcut}
    data-active={active ? 'true' : undefined}
    data-danger={item.danger ? 'true' : undefined}
    aria-checked={item.checked === undefined ? undefined : item.checked ? 'true' : 'false'}
    disabled={busy}
    onMouseEnter={onHover}
    onFocus={onHover}
    onClick={onChoose}
  >
    <MenuItemIcon icon={item.icon} />
    <span class="lin-menu-label">{item.label}</span>
    {item.checked && <span class="lin-menu-check" aria-hidden="true">✓</span>}
    {shortcut && <kbd class="lin-menu-key lin-command-key">{shortcut}</kbd>}
  </button>
);

const PropertyGroup = ({ group, action, query, selectedId, numeric, busy, activeKey, onHover, onChange, onLabel }: {
  group: Group;
  action: PropertyAction;
  query: string;
  selectedId: string | undefined;
  numeric: boolean;
  busy: boolean;
  activeKey: string | null;
  onHover: (key: string) => void;
  onChange: (group: Group, item: MenuItem, change: Change) => void;
  onLabel: (group: Group, label: Label, checked: boolean) => void;
}) => {
  const workspace = useWorkspace();
  const issue = group.issues[0]!;
  const teamId = issue.team.id;
  const team = workspace.data?.teamsById.get(teamId);
  const people = useTeamPeople(action === 'assignee' || action === 'labels' ? teamId : null);
  const projects = useTeamProjects(action === 'project' ? [teamId] : []);
  const milestones = useProjectMilestones(action === 'milestone' ? issue.project?.id ?? null : null);
  const cycles = useOpenCycles(action === 'cycle' && team?.cyclesEnabled ? teamId : null, team?.activeCycle?.number);
  const sections = issueMenu(issue, {
    states: workspace.data?.statesByTeam.get(teamId) ?? [],
    team,
    estimates: estimateScale(team),
    members: people.data?.members,
    labels: people.data?.labels,
    projects: projects.data,
    milestones: issue.project ? milestones.data : [],
    cycles: team?.cyclesEnabled ? cycles.data : [],
    today: localToday(),
    now: new Date(),
  });
  const parent = sections[0]?.find((item) => item.id === action);
  const choices = [...(parent?.children ?? [])];
  if (action === 'due' && group.issues.some((candidate) => candidate.dueDate) && !choices.some((item) => item.id === 'due:none')) {
    choices.push({
      id: 'due:none', label: 'Remove due date', icon: { kind: 'glyph', name: 'none' },
      action: { kind: 'change', change: { input: { dueDate: null }, patch: { dueDate: null } } },
    });
  }
  const items = filterItems(choices, query);
  return (
    <>
      {parent?.loading && !items.length && <div class="lin-command-empty">Loading</div>}
      {!parent?.loading && !items.length && <div class="lin-command-empty">{query ? 'No match' : 'Nothing to choose'}</div>}
      {items.map((item, index) => {
        const key = `${group.id}:${item.id}`;
        const label = action === 'labels'
          ? [...issue.labels.nodes, ...(people.data?.labels ?? [])].find((candidate) => candidate.id === item.id.slice('label:'.length))
          : undefined;
        const change = item.action?.kind === 'change' ? item.action.change : null;
        const checked = label
          ? group.issues.every((candidate) => candidate.labels.nodes.some((current) => current.id === label.id))
          : change ? group.issues.every((candidate) => matchesChange(candidate, change)) : item.checked;
        const shown = { ...item, checked: selectedId ? selectedId === item.id : checked };
        const choose = () => {
          if (label) onLabel(group, label, checked === true);
          else if (change) onChange(group, item, change);
        };
        return <CommandRow key={key} item={shown} rowKey={key} active={activeKey === key} shortcut={choiceShortcut(items, index, numeric)} busy={busy} onHover={() => onHover(key)} onChoose={choose} />;
      })}
    </>
  );
};

const SimpleChoices = ({ items, query, loading, error, busy, activeKey, onHover, onChoose }: {
  items: MenuItem[];
  query: string;
  loading?: boolean;
  error?: boolean;
  busy: boolean;
  activeKey: string | null;
  onHover: (key: string) => void;
  onChoose: (item: MenuItem) => void;
}) => {
  const filtered = filterItems(items, query);
  return (
    <>
      {loading && !filtered.length && <div class="lin-command-empty">Loading</div>}
      {error && <div class="lin-command-empty">Could not load choices</div>}
      {!loading && !error && !filtered.length && <div class="lin-command-empty">{query ? 'No match' : 'Nothing to choose'}</div>}
      {filtered.map((item, index) => (
        <CommandRow key={item.id} item={item} rowKey={item.id} active={activeKey === item.id} shortcut={choiceShortcut(filtered, index, true)} busy={busy} onHover={() => onHover(item.id)} onChoose={() => onChoose(item)} />
      ))}
    </>
  );
};

const ReleaseChoices = ({ issue, query, busy, activeKey, onHover, onChoose }: {
  issue: IssueRow;
  query: string;
  busy: boolean;
  activeKey: string | null;
  onHover: (key: string) => void;
  onChoose: (item: MenuItem) => void;
}) => {
  const result = useQuery(`issue-releases:${issue.id}`, async () => gql<IssueReleasesResult>(ISSUE_RELEASES, { id: issue.id }));
  const items = [...(result.data?.releaseSearch ?? [])]
    .sort((a, b) => a.name.localeCompare(b.name) || (a.version ?? '').localeCompare(b.version ?? ''))
    .map((release): MenuItem => ({
      id: `release:${release.id}`, label: `${release.name}${release.version ? ` ${release.version}` : ''}`, icon: { kind: 'glyph', name: 'project' },
      action: { kind: 'change', change: { input: { addedReleaseIds: [release.id] }, patch: {} } },
    }));
  return <SimpleChoices items={items} query={query} loading={result.loading} error={Boolean(result.error)} busy={busy} activeKey={activeKey} onHover={onHover} onChoose={onChoose} />;
};

const CustomerForm = ({ customerId, body, busy, onCustomer, onBody }: {
  customerId: string;
  body: string;
  busy: boolean;
  onCustomer: (id: string) => void;
  onBody: (body: string) => void;
}) => {
  const customers = useQuery('customers', async () => (await gql<CustomersResult>(CUSTOMERS)).customers.nodes);
  return (
    <div class="lin-stack lin-command-form">
      {customers.loading && <div class="lin-command-empty">Loading customers</div>}
      {customers.error && <div class="lin-command-empty">Could not load customers</div>}
      {customers.data && !customers.data.length && <div class="lin-command-empty">No customers yet. Create one in Linear first.</div>}
      {(customers.data?.length ?? 0) > 0 && (
        <Select
          value={customerId}
          searchable
          disabled={busy}
          placeholder="Choose a customer"
          options={[{ id: '', label: 'Choose a customer' }, ...(customers.data ?? []).map((customer) => ({ id: customer.id, label: customer.name }))]}
          onChange={onCustomer}
        />
      )}
      <TextField label="Request" value={body} onChange={onBody} multiline rows={5} placeholder="What does the customer need?" disabled={busy} />
    </div>
  );
};

export const BulkActionDialog = ({ issues, viewerId, initialAction = null, onClose, onDone }: { issues: IssueRow[]; viewerId: string; initialAction?: PropertyAction | null; onClose: () => void; onDone: () => void }) => {
  const workspace = useWorkspace();
  const [actionId, setActionId] = useState<PaletteAction | null>(initialAction);
  const [values, setValues] = useState<ChangeMap>({});
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [teamId, setTeamId] = useState('');
  const [customerId, setCustomerId] = useState('');
  const [customerBody, setCustomerBody] = useState('');
  const [query, setQuery] = useState('');
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const writing = useRef(false);
  const panel = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);

  const teams: Group[] = [...new Map(issues.map((issue) => [issue.team.id, issue.team.id])).keys()].map((id) => ({
    id,
    key: issues.find((issue) => issue.team.id === id)?.team.key ?? id,
    team: workspace.data?.teamsById.get(id),
    issues: issues.filter((issue) => issue.team.id === id),
  }));
  const projects: Group[] = [...new Map(issues.flatMap((issue) => issue.project ? [[issue.project.id, issue.project.name] as const] : [])).entries()].map(([id, name]) => ({
    id,
    key: name,
    team: undefined,
    issues: issues.filter((issue) => issue.project?.id === id),
  }));
  const eligibleTeams = actionId === 'estimate'
    ? teams.filter((group) => estimateScale(group.team).length > 0)
    : actionId === 'cycle' ? teams.filter((group) => group.team?.cyclesEnabled) : teams;
  const groups = actionId === 'milestone' ? projects : actionId === 'priority' || actionId === 'due'
    ? [{ id: 'all', key: '', team: undefined, issues }]
    : eligibleTeams;
  const targetCount = groups.reduce((count, group) => count + group.issues.length, 0);
  const ready = groups.length > 0 && groups.every((group) => values[group.id]);

  const topItems = ACTIONS.filter((item) => {
    if (item.id === 'estimate') return teams.some((group) => estimateScale(group.team).length > 0);
    if (item.id === 'cycle') return teams.some((group) => group.team?.cyclesEnabled);
    if (item.id === 'milestone') return projects.length > 0;
    return true;
  });
  if (issues.some((issue) => issue.assignee?.id === viewerId)) {
    topItems.splice(1, 0, {
      id: 'unassign', label: 'Un-assign from me', shortcut: '⌘I', icon: { kind: 'glyph', name: 'assignee' },
      action: { kind: 'change', change: { input: { assigneeId: null }, patch: { assignee: null } } },
    });
  }
  const releaseAt = topItems.findIndex((item) => item.id === 'due');
  const scopedActions = [{ ...command('release', 'Add to release...', 'project', '⌘⌥R'), children: [] }];
  if ((workspace.data?.teams ?? []).some((team) => issues.some((issue) => issue.team.id !== team.id) && acceptStateOf(team, workspace.data?.statesByTeam.get(team.id) ?? []))) {
    scopedActions.push({ ...command('team', 'Move to a different team...', 'assignee'), children: [] });
  }
  topItems.splice(releaseAt, 0, ...scopedActions);
  const copies: [string, IssueCopy, string, string, string | undefined][] = [
    ['copy-ids', 'ids', 'Copy issue IDs', 'issue IDs', '⌘.'],
    ['copy-urls', 'urls', 'Copy issue URLs', 'issue URLs', '⌘⇧,'],
    ['copy-titles', 'titles', 'Copy issue titles', 'issue titles', "⌘⇧'"],
    ['copy-title-links', 'title-links', 'Copy titles as links', 'titles as links', '⌘C'],
    ['copy-markdown', 'markdown', 'Copy issues as Markdown', 'issues as Markdown', undefined],
  ];
  topItems.push(...copies.map(([id, kind, label, what, shortcut]) => copyCommand(id, label, issueCopyText(issues, kind), what, shortcut)));
  if (issues.some((issue) => issue.branchName)) topItems.push(copyCommand('copy-branches', 'Copy branch name', issueCopyText(issues, 'branches'), 'branch names', '⌘⇧.'));
  const pullRequestUrls = linkedPullRequestUrls(issues);
  if (pullRequestUrls.length) topItems.push(copyCommand('copy-pull-requests', 'Copy linked pull request URLs', pullRequestUrls.join('\n'), 'linked pull request URLs'));
  if (issues.some((issue) => issue.parent)) topItems.push(command('remove-parent', 'Remove from parent', 'remove'));
  topItems.push(command('remove-subscribers', 'Remove all subscribers', 'remove'));
  topItems.push({ ...command('favorite', 'Favorite issues', 'favorite', '⌘⌥F'), action: { kind: 'favorite' } });
  topItems.push({ ...command('customer', 'Add customer request to issue...', 'assignee', '⌃R'), children: [] });
  topItems.push({ ...command('reminder', 'Remind me about these issues...', 'reminder', '⌘⇧H'), children: [] });
  topItems.push({ ...command('delete', 'Delete issues', 'delete'), danger: true });
  const visibleTop = filterItems(topItems, query);
  const currentAction = topItems.find((item) => item.id === actionId);

  const finish = () => { onDone(); onClose(); };
  const operate = async (operations: Operation[], keepOpen = false, verb = 'Updated') => {
    if (!operations.length || writing.current) return;
    writing.current = true;
    setBusy(true);
    setError(null);
    const failed: string[] = [];
    let updated = 0;
    for (const { issue, run } of operations) {
      try {
        await run();
        updated += 1;
      } catch {
        failed.push(issue.identifier);
      }
    }
    if (failed.length) {
      setError(`${failed.join(', ')} could not be updated. Successful changes were kept. Try again to retry the selection.`);
      writing.current = false;
      setBusy(false);
      return;
    }
    await toast(host, 'success', `${verb} ${updated} ${updated === 1 ? 'issue' : 'issues'}.`);
    if (!keepOpen) finish();
    writing.current = false;
    if (keepOpen) setBusy(false);
  };
  const write = (targets: Target[], keepOpen = false) => operate(
    targets.map(({ issue, change }) => ({ issue, run: () => updateIssue(issue, change) })), keepOpen,
  );

  const openAction = (item: MenuItem) => {
    if (item.action?.kind === 'copy') {
      void copyText(item.action.text, item.action.what);
      onClose();
      return;
    }
    if (item.id === 'favorite') {
      void operate(issues.map((issue) => ({ issue, run: () => favoriteIssue(issue) })), false, 'Favorited');
      return;
    }
    if (item.id === 'remove-parent') {
      void write(issues.filter((issue) => issue.parent).map((issue) => ({ issue, change: { input: { parentId: null }, patch: { parent: null } } })));
      return;
    }
    if (item.id === 'remove-subscribers') {
      void write(issues.map((issue) => ({ issue, change: { input: { subscriberIds: [] }, patch: {} } })));
      return;
    }
    if (item.id === 'unassign') {
      const targets = issues.filter((issue) => issue.assignee?.id === viewerId).map((issue) => ({
        issue, change: { input: { assigneeId: null }, patch: { assignee: null } },
      }));
      void write(targets);
      return;
    }
    setActionId(item.id as PaletteAction);
    setValues({});
    setSelected({});
    setTeamId('');
    setCustomerId('');
    setCustomerBody('');
    setQuery('');
    setActiveKey(null);
    setError(null);
  };
  const back = () => {
    setActionId(null);
    setValues({});
    setSelected({});
    setTeamId('');
    setCustomerId('');
    setCustomerBody('');
    setQuery('');
    setActiveKey(null);
    setError(null);
  };
  const choose = (group: Group, item: MenuItem, change: Change) => {
    setError(null);
    if (groups.length === 1) {
      void write(group.issues.map((issue) => ({ issue, change })));
      return;
    }
    setSelected((current) => ({ ...current, [group.id]: item.id }));
    setValues((current) => ({ ...current, [group.id]: change }));
  };
  const apply = () => {
    if (actionId === 'team') {
      const team = workspace.data?.teamsById.get(teamId);
      const state = team ? acceptStateOf(team, workspace.data?.statesByTeam.get(team.id) ?? []) : null;
      if (!team || !state) return;
      const targets = issues.filter((issue) => issue.team.id !== team.id);
      void operate(targets.map((issue) => ({ issue, run: () => moveIssueToTeam(issue, team.id, state.id) })), false, 'Moved');
      return;
    }
    if (actionId === 'customer') {
      if (!customerId || !customerBody.trim()) return;
      const body = customerBody.trim();
      void operate(issues.map((issue) => ({ issue, run: () => addCustomerRequest(issue, { customerId, body }) })), false, 'Added a customer request to');
      return;
    }
    if (actionId === 'delete') {
      void operate(issues.map((issue) => ({ issue, run: () => deleteIssue(issue) })), false, 'Deleted');
      return;
    }
    if (!ready) return;
    const targets = groups.flatMap((group) => {
      const change = values[group.id];
      return change ? group.issues.map((issue) => ({ issue, change })) : [];
    });
    void write(targets);
  };
  const chooseLabel = (group: Group, label: Label, checked: boolean) => {
    void write(group.issues.map((issue) => ({ issue, change: labelsChange(issue, [label], checked ? 'remove' : 'add') })), true);
  };
  const chooseRelease = (item: MenuItem) => {
    if (item.action?.kind !== 'change') return;
    const change = item.action.change;
    void write(issues.map((issue) => ({ issue, change })), true);
  };
  const chooseReminder = (item: MenuItem) => {
    if (item.action?.kind !== 'reminder') return;
    const at = item.action.at;
    void operate(issues.map((issue) => ({ issue, run: () => remindIssue(issue, at) })), false, 'Reminder set for');
  };
  const reminderItems: MenuItem[] = reminderTimes(new Date()).map((reminder) => ({
    id: `reminder:${reminder.id}`, label: reminder.label, icon: { kind: 'glyph', name: 'reminder' },
    action: { kind: 'reminder', at: reminder.at },
  }));
  const teamItems: MenuItem[] = (workspace.data?.teams ?? []).flatMap((team) => {
    const state = acceptStateOf(team, workspace.data?.statesByTeam.get(team.id) ?? []);
    const targets = issues.filter((issue) => issue.team.id !== team.id);
    return state && targets.length ? [{ id: `team:${team.id}`, label: team.name, icon: { kind: 'glyph', name: 'assignee' } as const }] : [];
  });

  useEffect(() => {
    const timer = setTimeout(() => search.current?.focus(), 0);
    return () => clearTimeout(timer);
  }, [actionId]);

  const keys = useRef<(event: KeyboardEvent) => void>(() => undefined);
  keys.current = (event: KeyboardEvent) => {
    event.stopPropagation();
    if (event.isComposing) return;
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); return; }
    if (event.key === 'Escape') {
      event.preventDefault();
      if (!busy) { if (actionId) back(); else onClose(); }
      return;
    }
    if (event.key === 'Tab') return;
    if (busy) return;
    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter' && actionId) {
      event.preventDefault();
      if (actionId === 'labels' || actionId === 'release') finish();
      else if (groups.length > 1 || actionId === 'team' || actionId === 'customer' || actionId === 'delete') apply();
      return;
    }
    if (event.key === 'ArrowLeft' && actionId && !query) { event.preventDefault(); back(); return; }
    if (event.key === 'Backspace' && actionId && !query) { event.preventDefault(); back(); return; }
    if (event.target instanceof HTMLElement && event.target.closest('.lin-command-foot')) return;
    const rows = [...(panel.current?.querySelectorAll<HTMLButtonElement>('[data-command-key]') ?? [])].filter((row) => !row.disabled);
    if (!rows.length) return;
    const at = rows.findIndex((row) => row.dataset.commandKey === activeKey);
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      const next = rows[at < 0 ? (step > 0 ? 0 : rows.length - 1) : (at + step + rows.length) % rows.length];
      if (next) {
        setActiveKey(next.dataset.commandKey ?? null);
        next.scrollIntoView({ block: 'nearest' });
      }
      return;
    }
    if (event.key === 'Enter' || (event.key === 'ArrowRight' && !actionId)) {
      event.preventDefault();
      (rows[Math.max(0, at)] ?? rows[0])?.click();
      return;
    }
    if (event.target === search.current && event.key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey && !/^[0-9]$/.test(event.key)) return;
    const key = event.code.startsWith('Key') ? event.code.slice(3) : event.key;
    const hit = rows.find((row) => {
      const shortcut = row.dataset.shortcut;
      const ctrlAsCommand = event.ctrlKey && !event.metaKey && Boolean(shortcut?.includes('⌘'));
      return isShortcut(shortcut, key, event.shiftKey, event.metaKey, event.altKey, event.ctrlKey)
        || (ctrlAsCommand && isShortcut(shortcut, key, event.shiftKey, true, event.altKey, false));
    });
    if (hit) {
      event.preventDefault();
      setActiveKey(hit.dataset.commandKey ?? null);
      hit.click();
    }
  };
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => keys.current(event);
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, []);

  const applyLabel = busy ? 'Applying...'
    : actionId === 'team' ? `Move to ${workspace.data?.teamsById.get(teamId)?.name ?? 'team'}`
      : actionId === 'customer' ? 'Add Request'
        : actionId === 'delete' ? 'Delete Issues'
          : `Apply to ${targetCount} ${targetCount === 1 ? 'issue' : 'issues'}`;
  const applyEnabled = actionId === 'team' ? Boolean(teamId)
    : actionId === 'customer' ? Boolean(customerId && customerBody.trim())
      : actionId === 'delete' ? true : ready;

  return (
    <div class="lin-modal-backdrop lin-command-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget && !busy) onClose(); }}>
      <div ref={panel} class="lin-command" role="dialog" aria-modal="true" aria-label={`Actions for ${issues.length} ${issues.length === 1 ? 'issue' : 'issues'}`}>
        <div class="lin-command-head"><span class="lin-command-count">{issues.length} {issues.length === 1 ? 'issue' : 'issues'}</span></div>
        {actionId !== 'customer' && actionId !== 'delete' && (
          <input
            ref={search}
            class="lin-command-search"
            value={query}
            placeholder={currentAction?.label ?? 'Type a command or search...'}
            aria-label={currentAction ? `Filter ${currentAction.label.replace(/\.\.\.$/, '').toLowerCase()}` : 'Type a command or search'}
            onInput={(event) => { setQuery((event.target as HTMLInputElement).value); setActiveKey(null); }}
          />
        )}
        {(actionId === 'customer' || actionId === 'delete') && <div class="lin-command-dialog-title">{currentAction?.label}</div>}
        <div class="lin-command-scroll" role="menu" aria-label={currentAction?.label ?? 'Issue actions'}>
          {!actionId && visibleTop.map((item) => (
            <CommandRow key={item.id} item={item} rowKey={item.id} active={activeKey === item.id} shortcut={item.shortcut} busy={busy} onHover={() => setActiveKey(item.id)} onChoose={() => openAction(item)} />
          ))}
          {!actionId && !visibleTop.length && <div class="lin-command-empty">No matching action</div>}
          {isPropertyAction(actionId) && groups.map((group) => (
            <section class="lin-command-group" key={group.id}>
              {groups.length > 1 && <div class="lin-command-group-title">{group.key}</div>}
              <PropertyGroup
                group={group}
                action={actionId}
                query={query}
                selectedId={selected[group.id]}
                numeric={groups.length === 1}
                busy={busy}
                activeKey={activeKey}
                onHover={setActiveKey}
                onChange={choose}
                onLabel={chooseLabel}
              />
            </section>
          ))}
          {actionId === 'release' && (
            <ReleaseChoices issue={issues[0]!} query={query} busy={busy} activeKey={activeKey} onHover={setActiveKey} onChoose={chooseRelease} />
          )}
          {actionId === 'reminder' && (
            <SimpleChoices items={reminderItems} query={query} busy={busy} activeKey={activeKey} onHover={setActiveKey} onChoose={chooseReminder} />
          )}
          {actionId === 'team' && (
            <>
              <SimpleChoices items={teamItems.map((item) => ({ ...item, checked: item.id === `team:${teamId}` }))} query={query} busy={busy} activeKey={activeKey} onHover={setActiveKey} onChoose={(item) => setTeamId(item.id.slice('team:'.length))} />
              <div class="lin-command-note">Issues get new identifiers and start in the destination team's default status. Team-only labels and cycles may be removed.</div>
            </>
          )}
          {actionId === 'customer' && <CustomerForm customerId={customerId} body={customerBody} busy={busy} onCustomer={setCustomerId} onBody={setCustomerBody} />}
          {actionId === 'delete' && (
            <div class="lin-command-confirm">
              <strong>Delete {issues.length} {issues.length === 1 ? 'issue' : 'issues'}?</strong>
              <div class="sui-muted sui-small">Linear moves them to the trash. You can restore them there for 30 days.</div>
            </div>
          )}
          {actionId === 'reminder' && <div class="lin-command-note">A new reminder replaces your existing reminder for each issue.</div>}
          {actionId === 'milestone' && targetCount < issues.length && <div class="lin-command-note">Issues without a project keep their current milestone.</div>}
          {actionId === 'estimate' && targetCount < issues.length && <div class="lin-command-note">Issues in teams without estimates keep their current estimate.</div>}
          {actionId === 'cycle' && targetCount < issues.length && <div class="lin-command-note">Issues in teams without cycles keep their current cycle.</div>}
        </div>
        {error && <div class="lin-command-error"><Banner tone="error" title="Some changes were not saved" body={error} /></div>}
        {actionId && (actionId === 'labels' || actionId === 'release' || actionId === 'team' || actionId === 'customer' || actionId === 'delete' || groups.length > 1) && (
          <div class="lin-command-foot">
            <Button label="Back" variant="ghost" size="sm" disabled={busy} onClick={back} />
            <span class="sui-grow" />
            {actionId === 'labels' || actionId === 'release'
              ? <Button label="Done" size="sm" disabled={busy} onClick={finish} />
              : <Button label={applyLabel} variant={actionId === 'delete' ? 'destructive' : undefined} size="sm" disabled={!applyEnabled || busy} onClick={apply} />}
          </div>
        )}
      </div>
    </div>
  );
};

// Every GraphQL document the extension sends. Validated against Linear's published schema by
// `bun run validate-queries`. Field sets are plain strings, not fragments, so the same set works on
// `Issue` and on search results (`IssueSearchResult`), which are separate types.

const PAGE = 'pageInfo { hasNextPage endCursor }';

const USER = 'id name displayName avatarUrl avatarBackgroundColor';

const STATE = 'id name type color position';

const LABEL = 'id name color';

export const ISSUE_ROW = `
  id identifier number title priority estimate dueDate sortOrder url branchName createdAt updatedAt completedAt
  slaBreachesAt slaType startedAt canceledAt addedToCycleAt
  creator { id name avatarUrl }
  state { ${STATE} }
  assignee { ${USER} }
  labels(first: 20) { nodes { ${LABEL} } }
  team { id key }
  project { id name color icon }
  projectMilestone { id name }
  cycle { id number name }
  parent { id identifier title }
  attachments(first: 4) { nodes { id url title sourceType metadata } }
  outRelations: relations(first: 5) { nodes { id type relatedIssue { id identifier title url state { ${STATE} } } } }
  inRelations: inverseRelations(first: 5) { nodes { id type issue { id identifier title url state { ${STATE} } } } }
`;

const PROJECT_SUMMARY = `
  id name slugId url icon color health progress startDate targetDate updatedAt
  status { id name type color }
  lead { ${USER} }
  teams(first: 10) { nodes { id key name } }
`;

const CYCLE_SUMMARY = 'id number name startsAt endsAt progress isActive isFuture isPast completedAt';

export const VIEWER = `
  query Viewer {
    viewer { ${USER} email organization { id name urlKey } teams(first: 50) { nodes { id } } }
  }
`;

// Workflow states come from WORKFLOW_STATES, not nested here: teams(100) x states(100) is over
// Linear's 10,000-point limit for one query.
export const TEAMS = `
  query Teams {
    teams(first: 100) {
      nodes {
        id key name color icon cyclesEnabled triageEnabled issueEstimationType issueEstimationAllowZero issueEstimationExtended
        defaultIssueState { id }
        parent { id }
        activeCycle { ${CYCLE_SUMMARY} }
      }
    }
  }
`;

/** Every team's workflow states in one flat list. Page with `after` when `hasNextPage`. */
export const WORKFLOW_STATES = `
  query WorkflowStates($after: String) {
    workflowStates(first: 250, after: $after) {
      nodes { ${STATE} team { id } }
      ${PAGE}
    }
  }
`;

export const TEAM_PEOPLE = `
  query TeamPeople($teamId: String!) {
    team(id: $teamId) {
      id
      members(first: 250) { nodes { ${USER} active } }
      labels(first: 250) { nodes { ${LABEL} } }
    }
  }
`;

export const WORKSPACE_LABELS = `
  query WorkspaceLabels {
    issueLabels(first: 250) { nodes { ${LABEL} team { id } } }
  }
`;

export const PROJECTS = `
  query Projects($after: String, $filter: ProjectFilter) {
    projects(first: 100, after: $after, filter: $filter) {
      nodes { ${PROJECT_SUMMARY} }
      ${PAGE}
    }
  }
`;

export const PROJECT_DETAIL = `
  query ProjectDetail($id: String!) {
    project(id: $id) {
      ${PROJECT_SUMMARY}
      description content priority createdAt
      members(first: 50) { nodes { ${USER} } }
      projectMilestones(first: 50) { nodes { id name description targetDate progress sortOrder } }
      lastUpdate { id health createdAt }
      projectUpdates(first: 5) { nodes { id body health createdAt url user { ${USER} } } }
      documents(first: 50) { nodes { id title url updatedAt } }
    }
  }
`;

/** The workspace's project statuses (Backlog, Planned, In Progress, ...), for the status menu. */
export const PROJECT_STATUSES = `
  query ProjectStatuses {
    projectStatuses(first: 50) { nodes { id name type color position } }
  }
`;

/** The milestones an issue in this project can be assigned to, in Linear's planned order. */
export const PROJECT_MILESTONES = `
  query ProjectMilestones($projectId: String!) {
    project(id: $projectId) {
      id
      projectMilestones(first: 250) { nodes { id name sortOrder } }
    }
  }
`;

/** Releases available to the issue and the ones already linked, for the Release dialog. */
export const ISSUE_RELEASES = `
  query IssueReleases($id: String!) {
    issue(id: $id) { id releases(first: 250) { nodes { id name version } } }
    releaseSearch(first: 50) { id name version }
  }
`;

/** Customers that a new request on an issue can belong to. */
export const CUSTOMERS = `
  query Customers {
    customers(first: 250) { nodes { id name } }
  }
`;

/** The caller's favorite reference for an issue; its id, not the issue id, removes it. */
export const ISSUE_FAVORITE = `
  query IssueFavorite($id: String!) {
    issue(id: $id) { id favorite { id } }
  }
`;

/** Similar issues for Find suggestions. This is semantic search, not Linear's internal triage suggestions. */
export const SEMANTIC_ISSUES = `
  query SemanticIssues($query: String!) {
    semanticSearch(query: $query, types: [issue], maxResults: 10) {
      results { id type issue {${ISSUE_ROW}} }
    }
  }
`;

/** Any issue list: a project, a team, a cycle, triage, my issues. Pass an `IssueFilter`. */
export const ISSUES = `
  query Issues($filter: IssueFilter, $after: String) {
    issues(first: 100, after: $after, filter: $filter) {
      nodes { ${ISSUE_ROW} }
      ${PAGE}
    }
  }
`;

export const PARENT_SUMMARY = `
  query ParentSummary($id: String!) {
    issue(id: $id) {
      id identifier title url
      state { ${STATE} }
      children(first: 50) { nodes { id state { type } } }
    }
  }
`;

export const ISSUE_DETAIL = `
  query IssueDetail($id: String!) {
    issue(id: $id) {
      ${ISSUE_ROW}
      description
      creator { ${USER} }
      team { id key name issueEstimationType issueEstimationAllowZero issueEstimationExtended states(first: 100) { nodes { ${STATE} } } }
      children(first: 50) { nodes { ${ISSUE_ROW} } pageInfo { hasNextPage endCursor } }
      comments(first: 100) { nodes { id body createdAt editedAt url user { ${USER} } parent { id } } }
      links: attachments(first: 50) { nodes { id title subtitle url sourceType metadata createdAt } }
      documents(first: 50) { nodes { id title url updatedAt } }
      relations(first: 25) { nodes { id type relatedIssue { id identifier title url state { ${STATE} } } } }
      inverseRelations(first: 25) { nodes { id type issue { id identifier title url state { ${STATE} } } } }
      subscribers(first: 25) { nodes { ${USER} } }
      history(first: 40) {
        nodes {
          id createdAt updatedDescription fromPriority toPriority fromEstimate toEstimate fromTitle toTitle
          actor { id name avatarUrl }
          fromState { name type color } toState { name type color }
          fromAssignee { name } toAssignee { name }
          addedLabels { name color } removedLabels { name color }
          fromCycle { number } toCycle { number }
          fromProject { name } toProject { name }
          toParent { identifier }
          relationChanges { identifier type }
        }
      }
    }
  }
`;

/** Saved views of a team: the strip of tabs above its issues. Pass `customViewsFilter`. */
export const CUSTOM_VIEWS = `
  query CustomViews($filter: CustomViewFilter) {
    customViews(first: 50, filter: $filter) {
      nodes { id name icon color shared team { id } }
    }
  }
`;

/** A saved view's issues, narrowed by an extra filter (the folder's scope). The view applies its own. */
export const CUSTOM_VIEW_ISSUES = `
  query CustomViewIssues($id: String!, $filter: IssueFilter, $after: String) {
    customView(id: $id) {
      issues(first: 100, after: $after, filter: $filter) {
        nodes { ${ISSUE_ROW} }
        ${PAGE}
      }
    }
  }
`;

/** Every sub-issue of the given issues, for the "Show all" nesting. */
export const CHILD_ISSUES = `
  query ChildIssues($ids: [ID!], $after: String) {
    issues(first: 100, after: $after, filter: { parent: { id: { in: $ids } } }) {
      nodes { ${ISSUE_ROW} }
      ${PAGE}
    }
  }
`;

/**
 * Properties Linear shows that cost too much to ask for on every row: releases, customers and the
 * time in the current status. Asked for only when one of those properties is on.
 */
export const ISSUE_EXTRAS = `
  query IssueExtras($ids: [ID!], $after: String) {
    issues(first: 100, after: $after, filter: { id: { in: $ids } }) {
      nodes {
        id
        releases(first: 2) { nodes { id name version } }
        needs(first: 3) { nodes { id customer { id name revenue } } }
        stateHistory(last: 1) { nodes { startedAt } }
      }
      ${PAGE}
    }
  }
`;

/** Sub-issues of loaded issues, for the "2/3" progress on each row: only parent and state. */
/** Which milestone each of a project's issues is in, every state, for the overview's "12 issues" counts. */
export const MILESTONE_ISSUES = `
  query MilestoneIssues($projectId: ID!, $after: String) {
    issues(first: 250, after: $after, filter: { project: { id: { eq: $projectId } } }) {
      nodes { createdAt startedAt completedAt canceledAt estimate state { type } projectMilestone { id } }
      ${PAGE}
    }
  }
`;

/** A project's activity: Linear records changes as JSON entries, described in shared/activity.ts. */
export const PROJECT_ACTIVITY = `
  query ProjectActivity($id: String!) {
    project(id: $id) { id history(first: 25) { nodes { id createdAt entries } } }
  }
`;

/** People by id, to name the actors in a project's activity. */
export const USERS = `
  query Users($filter: UserFilter) {
    users(first: 50, filter: $filter) { nodes { ${USER} } }
  }
`;

/** Triage issues of the given teams, for the counts beside Triage in the sidebar. */
export const TRIAGE_COUNTS = `
  query TriageCounts($teamIds: [ID!]) {
    issues(first: 250, filter: { team: { id: { in: $teamIds } }, state: { type: { eq: "triage" } } }) {
      nodes { team { id } }
      ${PAGE}
    }
  }
`;

export const CHILD_STATES = `
  query ChildStates($ids: [ID!], $after: String) {
    issues(first: 250, after: $after, filter: { parent: { id: { in: $ids } } }) {
      nodes { parent { id } state { type } }
      ${PAGE}
    }
  }
`;

/** The Work Status section's counts: only the status of each open issue in scope, 250 a page. */
export const STATUS_COUNTS = `
  query StatusCounts($filter: IssueFilter, $after: String) {
    issues(first: 250, after: $after, filter: $filter) {
      nodes { state { ${STATE} } team { id } }
      ${PAGE}
    }
  }
`;

/** The Work Status section's "my issues": a short row, no labels, relations or attachments. */
export const STATUS_MINE = `
  query StatusMine($filter: IssueFilter) {
    issues(first: 50, filter: $filter) {
      nodes { id identifier title url priority updatedAt state { ${STATE} } team { id key } project { id name } }
      ${PAGE}
    }
  }
`;

/** Several issues by identifier (`ENG-123`). Built per call with one alias per identifier. */
export const issuesByIdentifier = (identifiers: readonly string[]): string => `
  query IssuesByIdentifier {
    ${identifiers.map((id, index) => `i${index}: issue(id: ${JSON.stringify(id)}) { ${ISSUE_ROW} }`).join('\n    ')}
  }
`;

/**
 * The issues behind a chat block, found by team key and number (`ENG-123` is team ENG, number 123).
 * One request whatever the count, and an identifier that does not exist is simply absent: an
 * `issue(id:)` alias for a missing issue makes Linear answer with an error for the whole request.
 */
export const ISSUES_BY_KEYS = `
  query IssuesByKeys($filter: IssueFilter) {
    issues(first: 25, filter: $filter) { nodes { ${ISSUE_ROW} } }
  }
`;

/** Issues with a number, as little of each as a slash command needs to name them. */
export const SLASH_BY_NUMBER = `
  query SlashByNumber($filter: IssueFilter) {
    issues(first: 6, filter: $filter) { nodes { identifier title } }
  }
`;

/** Linear's search for some words, for /linear-issue. */
export const SLASH_SEARCH = `
  query SlashSearch($term: String!) {
    searchIssues(term: $term, first: 3) { nodes { identifier title } }
  }
`;

/** Issues for the service's `@` rows, with the optional API key: by key, or Linear's search for some words. */
export const MENTION_ISSUE = `
  query MentionIssue($id: String!) {
    issue(id: $id) { identifier title url state { name } }
  }
`;

export const MENTION_SEARCH = `
  query MentionSearch($term: String!) {
    searchIssues(term: $term, first: 8) { nodes { identifier title url state { name } } }
  }
`;

/** The issue a branch name carries, with its description, for the service's agent instructions. */
export const BRANCH_ISSUE = `
  query BranchIssue($filter: IssueFilter) {
    issues(first: 1, filter: $filter) { nodes { identifier title url description state { name } } }
  }
`;

/** The started states of some teams, to draw a block's status pie as full as the dashboard does. */
export const BLOCK_STATES = `
  query BlockStates($teamIds: [ID!]) {
    workflowStates(first: 100, filter: { team: { id: { in: $teamIds } }, type: { eq: "started" } }) {
      nodes { id position team { id } }
    }
  }
`;

/** A team's cycles from `$minNumber` up: the recent past, the active one and every upcoming one. */
export const TEAM_CYCLES = `
  query TeamCycles($teamId: String!, $minNumber: Float!) {
    team(id: $teamId) {
      id key name
      cycles(first: 25, filter: { number: { gte: $minNumber } }) { nodes { ${CYCLE_SUMMARY} } }
    }
  }
`;

/** A cycle's description. Its burn-up is built from the cycle's issues: Linear's own daily history is one nightly snapshot. */
export const CYCLE_DETAIL = `
  query CycleDetail($id: String!) {
    cycle(id: $id) { ${CYCLE_SUMMARY} description }
  }
`;

// Only fields Linear publishes: since November 2026 its schema leaves out the [Internal] ones (the unread count, a
// notification's title, subtitle and urls), so the text is made from the category and what the notification is about.
export const NOTIFICATIONS = `
  query Notifications($after: String) {
    notifications(first: 50, after: $after) {
      nodes {
        id type category readAt createdAt
        actor { ${USER} }
        ... on IssueNotification {
          reactionEmoji
          issue { id identifier title url state { ${STATE} } team { id key } project { id } }
          comment { id body }
        }
        ... on ProjectNotification {
          reactionEmoji
          project { id name url teams(first: 5) { nodes { id } } }
          projectUpdate { health url }
          comment { id body }
          document { title url }
        }
      }
      ${PAGE}
    }
  }
`;

/** Merge and pull requests linked to Linear issues whose url contains a repository path. */
export const REPO_ATTACHMENTS = `
  query RepoAttachments($url: String!) {
    attachments(first: 100, filter: { url: { contains: $url } }) {
      nodes { url issue { id identifier team { id } project { id } } }
    }
  }
`;

export const SEARCH_ISSUES = `
  query SearchIssues($term: String!, $filter: IssueFilter) {
    searchIssues(term: $term, first: 20, filter: $filter) { nodes { ${ISSUE_ROW} } }
  }
`;

/** Recently changed open issues, offered under Recent before a search in the issue pickers. */
export const RECENT_ISSUES = `
  query RecentIssues($filter: IssueFilter) {
    issues(first: 8, filter: $filter, orderBy: updatedAt) { nodes { ${ISSUE_ROW} } }
  }
`;

// The dialog's issue picker: two lines per issue (parent, title, key, assignee, time, sub-issues,
// priority, labels), and the preview's status, team and project. Lean, since it lists 50 at a time.
const PICKER_ROW = `
  id identifier title priority updatedAt url branchName
  state { ${STATE} }
  team { id key name }
  assignee { ${USER} }
  labels(first: 6) { nodes { ${LABEL} } }
  project { id name color icon }
  parent { id identifier title state { ${STATE} } }
  children(first: 25) { nodes { id state { type } } }
`;

/** Issues for the picker before a term is typed, newest change first. Also reads one pasted key (`first: 1`). */
export const PICKER_ISSUES = `
  query PickerIssues($filter: IssueFilter, $first: Int) {
    issues(first: $first, filter: $filter, orderBy: updatedAt) { nodes { ${PICKER_ROW} } }
  }
`;

export const PICKER_SEARCH = `
  query PickerSearch($term: String!, $filter: IssueFilter) {
    searchIssues(term: $term, first: 30, filter: $filter) { nodes { ${PICKER_ROW} } }
  }
`;

export const SEARCH_PROJECTS = `
  query SearchProjects($term: String!) {
    searchProjects(term: $term, first: 20) { nodes { ${PROJECT_SUMMARY} } }
  }
`;

export const SEARCH_DOCUMENTS = `
  query SearchDocuments($term: String!) {
    searchDocuments(term: $term, first: 20) { nodes { id title url updatedAt project { id name } } }
  }
`;

export const DOCUMENTS = `
  query Documents($filter: DocumentFilter) {
    documents(first: 100, filter: $filter) { nodes { id title url updatedAt project { id name } } }
  }
`;

export const DOCUMENT = `
  query Document($id: String!) {
    document(id: $id) { id title content url updatedAt project { id name } creator { ${USER} } }
  }
`;

// Writes. Each runs only from a user's click.

export const ISSUE_UPDATE = `
  mutation IssueUpdate($id: String!, $input: IssueUpdateInput!) {
    issueUpdate(id: $id, input: $input) { success issue { ${ISSUE_ROW} } }
  }
`;

/** Moves an issue to Linear's trash, where it can be restored for 30 days. */
export const ISSUE_DELETE = `
  mutation IssueDelete($id: String!) {
    issueDelete(id: $id) { success }
  }
`;

export const ISSUE_RELATION_CREATE = `
  mutation IssueRelationCreate($input: IssueRelationCreateInput!) {
    issueRelationCreate(input: $input) { success }
  }
`;

export const ISSUE_RELATION_UPDATE = `
  mutation IssueRelationUpdate($id: String!, $input: IssueRelationUpdateInput!) {
    issueRelationUpdate(id: $id, input: $input) { success }
  }
`;

export const ISSUE_RELATION_DELETE = `
  mutation IssueRelationDelete($id: String!) {
    issueRelationDelete(id: $id) { success }
  }
`;

export const ATTACHMENT_CREATE = `
  mutation AttachmentCreate($input: AttachmentCreateInput!) {
    attachmentCreate(input: $input) { success attachment { id url title } }
  }
`;

export const CUSTOMER_NEED_CREATE = `
  mutation CustomerNeedCreate($input: CustomerNeedCreateInput!) {
    customerNeedCreate(input: $input) { success need { id } }
  }
`;

export const DOCUMENT_CREATE = `
  mutation DocumentCreate($input: DocumentCreateInput!) {
    documentCreate(input: $input) { success document { id title url updatedAt } }
  }
`;

export const DOCUMENT_UPDATE = `
  mutation DocumentUpdate($id: String!, $input: DocumentUpdateInput!) {
    documentUpdate(id: $id, input: $input) { success document { id title url updatedAt } }
  }
`;

export const FAVORITE_CREATE = `
  mutation FavoriteCreate($input: FavoriteCreateInput!) {
    favoriteCreate(input: $input) { success favorite { id } }
  }
`;

export const FAVORITE_DELETE = `
  mutation FavoriteDelete($id: String!) {
    favoriteDelete(id: $id) { success }
  }
`;

export const ISSUE_REMINDER = `
  mutation IssueReminder($id: String!, $reminderAt: DateTime!) {
    issueReminder(id: $id, reminderAt: $reminderAt) { success }
  }
`;

export const PROJECT_CREATE = `
  mutation ProjectCreate($input: ProjectCreateInput!) {
    projectCreate(input: $input) { success project { id name url } }
  }
`;

export const PROJECT_EDIT = `
  mutation ProjectEdit($id: String!, $input: ProjectUpdateInput!) {
    projectUpdate(id: $id, input: $input) { success }
  }
`;

export const MILESTONE_CREATE = `
  mutation MilestoneCreate($input: ProjectMilestoneCreateInput!) {
    projectMilestoneCreate(input: $input) { success }
  }
`;

export const MILESTONE_EDIT = `
  mutation MilestoneEdit($id: String!, $input: ProjectMilestoneUpdateInput!) {
    projectMilestoneUpdate(id: $id, input: $input) { success }
  }
`;

export const MILESTONE_DELETE = `
  mutation MilestoneDelete($id: String!) {
    projectMilestoneDelete(id: $id) { success }
  }
`;

export const ISSUE_CREATE = `
  mutation IssueCreate($input: IssueCreateInput!) {
    issueCreate(input: $input) { success issue { ${ISSUE_ROW} } }
  }
`;

export const COMMENT_CREATE = `
  mutation CommentCreate($input: CommentCreateInput!) {
    commentCreate(input: $input) { success comment { id body createdAt url user { ${USER} } } }
  }
`;

export const PROJECT_UPDATE_CREATE = `
  mutation ProjectUpdateCreate($input: ProjectUpdateCreateInput!) {
    projectUpdateCreate(input: $input) { success projectUpdate { id body health createdAt url user { ${USER} } } }
  }
`;

export const NOTIFICATION_MARK_READ = `
  mutation NotificationMarkRead($id: String!, $readAt: DateTime!) {
    notificationUpdate(id: $id, input: { readAt: $readAt }) { success }
  }
`;

export const NOTIFICATION_MARK_ALL_READ = `
  mutation NotificationMarkAllRead($input: NotificationEntityInput!, $readAt: DateTime!) {
    notificationMarkReadAll(input: $input, readAt: $readAt) { success }
  }
`;

/** Marks several notifications read in one request, one alias per notification. */
export const markReadMany = (ids: readonly string[]): string => `
  mutation NotificationsMarkRead($readAt: DateTime!) {
    ${ids.map((id, index) => `n${index}: notificationUpdate(id: ${JSON.stringify(id)}, input: { readAt: $readAt }) { success }`).join('\n    ')}
  }
`;

/** Every static document, for validation. */
export const ALL_DOCUMENTS: Record<string, string> = {
  VIEWER, TEAMS, WORKFLOW_STATES, TEAM_PEOPLE, WORKSPACE_LABELS, PROJECTS, PROJECT_DETAIL, PROJECT_STATUSES, PROJECT_MILESTONES, ISSUE_RELEASES, CUSTOMERS, ISSUE_FAVORITE, SEMANTIC_ISSUES, ISSUES, CHILD_STATES, CHILD_ISSUES, ISSUE_EXTRAS, ISSUE_DETAIL, PARENT_SUMMARY,
  STATUS_COUNTS, STATUS_MINE,
  ISSUES_BY_IDENTIFIER: issuesByIdentifier(['ENG-1', 'ENG-2']),
  ISSUES_BY_KEYS, SLASH_BY_NUMBER, SLASH_SEARCH, MENTION_ISSUE, MENTION_SEARCH, BRANCH_ISSUE, BLOCK_STATES,
  TEAM_CYCLES, CYCLE_DETAIL, CUSTOM_VIEWS, CUSTOM_VIEW_ISSUES, NOTIFICATIONS, REPO_ATTACHMENTS, SEARCH_ISSUES, RECENT_ISSUES, SEARCH_PROJECTS, SEARCH_DOCUMENTS, DOCUMENTS, DOCUMENT, PICKER_ISSUES, PICKER_SEARCH, MILESTONE_ISSUES, PROJECT_ACTIVITY, USERS, TRIAGE_COUNTS,
  ISSUE_UPDATE, ISSUE_DELETE, ISSUE_CREATE, ISSUE_RELATION_CREATE, ISSUE_RELATION_UPDATE, ISSUE_RELATION_DELETE, ATTACHMENT_CREATE, CUSTOMER_NEED_CREATE, DOCUMENT_CREATE, DOCUMENT_UPDATE, FAVORITE_CREATE, FAVORITE_DELETE, ISSUE_REMINDER, PROJECT_CREATE, PROJECT_EDIT, MILESTONE_CREATE, MILESTONE_EDIT, MILESTONE_DELETE, COMMENT_CREATE, PROJECT_UPDATE_CREATE, NOTIFICATION_MARK_READ, NOTIFICATION_MARK_ALL_READ,
  NOTIFICATIONS_MARK_READ: markReadMany(['n1', 'n2']),
};

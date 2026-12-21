# Linear+ testing

How Linear+ is checked, and what still needs a try by hand on real data before and after a release.

## Automated checks

Run all of these before a release. Each must pass.

| Command | What it checks |
|---|---|
| `bun run typecheck` | TypeScript, the whole project |
| `bun test` | 555 unit and route tests in `test/` (see below) |
| `bun run validate-queries` | Every GraphQL query and mutation against Linear's published schema, and its complexity score under Linear's 10,000 point limit. No call to your workspace. Run it with `--refresh` before a release: since November 2026 the published schema leaves out Linear's `[Internal]` fields, and a query that uses one fails here |
| `bun run build` | Bundles the panel, dialog, Work Status, blocks, background and service |
| `bun run check` | `openchamber-guest-check`: the manifest and built files are ready to install |
| `bun run smoke` | Starts the built service against a fake host and calls every route, including the plan to build handoff and lead mode |
| `bun run e2e` | Builds, writes the fixtures, then drives the built frames in headless Chrome against a mock host (`e2e/`): 30 screen tests, fake data only |

Also check by grep:

- No hex, `rgb(` or `hsl(` colors in `src` (Linear's own data colors are set at runtime only).
- Every local CSS class in `src/shared/local.css` starts with `lin-`.
- No em or en dashes in code, docs or UI text.

### What the unit tests cover

`bun test` covers the pure rules and the service, with fakes for the host, the disk and Linear:

- **Service** (`service.test.ts`, `service-app.test.ts`, `mention-issues.test.ts`): folder resolution, agent instructions, `@` rows (issues, projects, documents; cached, and live with the API key), session events, finish-comment drafts, plan to build, Start plan, lead mode (plan and build steps sent to the lead, every plan question relayed to the user, its progress lines are no plan rows), agent and model choice (folder, all folders, one-off override), plan extras (claim, done, failed, retry, never twice).
- **Plan and build** (`handoff.test.ts`, `plan-extras.test.ts`, `plan-repositories.test.ts`, `planning-scope.test.ts`, `workflow-fit.test.ts`, `coordinated-builds.test.ts`, `moves.test.ts`): which session to build from, the plan section in a description, repositories linked from other issues in the plan, pre-plan repository scope and related-plan discovery, scope confirmations and additions, coordinating-plan prompts, workflow fit evidence and execution handoff, child dependency order and coordinated-build progress, direct versus whole-subtree discovery, which status to move to, the `linear-plan` block, estimate snapping.
- **Dashboard rules**: the issue menu (`issue-menu.test.ts`), the Inbox's notification text (`inbox.test.ts`), task boxes in a description (`tasks.test.ts`), the rich editor's Markdown round trip and editing commands (`rich.test.ts`), grouping, board columns and drag, view options, nesting, burn-up (cycles and projects), project activity text, detection, view state, the sidebar tree (`nav.test.ts`), milestones, the dialog's picker (`picker.test.ts`), blocks and slash commands, status rows, colors, the cache.

### Screen tests (`bun run e2e`)

`e2e/run.ts` serves the built pages inside `e2e/harness.html`, a mock OpenChamber host that answers the SDK (projects, sessions, storage, start session, attach, close, clipboard, toasts) and replays `harness/fixtures/workspace.json` or `plan-extras.json`. It records every host message and every Linear and service call, and checks:

| Test | Checks |
|---|---|
| `picker` | The dialog lists the folder's issues with a preview; a pasted Linear link lists only that issue; Enter attaches it and closes the dialog |
| `dialog-escape` | Escape with the filter open closes only the filter; the next Escape closes the dialog |
| `issue-pane` | An issue from a list opens in the right-hand pane with its trail, the list stays beside it, a milestone can be assigned, another row swaps it, Escape closes it; a cycle's issue opens in the same pane |
| `workflow-runs-usage` | The build panel shows the source session's context percent and total tokens, lists its OpenChamber Workflow runs with state, current phase and agent progress, and Open opens the run in Workflows |
| `model-picker` | Settings shows the current model without a model dropdown, aligns the agent, model and effort controls, and offers an effort level that saves; Choose in OpenChamber opens the host model picker on the current model and saves the chosen model, including one missing from the local catalogue |
| `subissue-menu` | Right clicking a sub-issue row opens its own issue menu, and changing status saves on that sub-issue rather than the parent |
| `issue-relations` | Lists count only unfinished dependencies; completed prerequisites and dependents leave Blocked by or Blocking and appear under Related. Right click changes a relation's type or direction, and the hover X removes it |
| `issue-documents` | Resources sits under the always-visible sub-issue list and combines links with documents; its plus menu opens the resource actions, and documents expand inline without opening an external link. An empty Sub-issues section opens a drawer that creates a linked child |
| `issue-planning` | Planning carries the Linear+ glyph and OpenChamber caption, names Related Linear plans, and shows direct and related-plan repositories with Confirmed or Possible scope, collapsing the possible list when no confirmed links remain, names a downstream plan, confirms and removes repositories, adds one by hand, and stores the choice locally. A linked investigation without a plan reply still reads Not planned. A plan linked in another registered project shows Plan ready and Revise Plan. Coordinate Builds blocks a child without a local plan before anything starts, then prepares its worktree in the registered project and starts a local plan there without opening the session. Refresh Plans replaces stale local-plan blocks while preserving completed or active builds |
| `subtree-mode` | The Coordinate Builds scope switch selects Whole subtree, explains leaf-only coordination, and reloads the open leaf |
| `issue-rail` | On the rail the issue replaces the view, with its trail; Back returns to the list |
| `worktree-fallback` | An unusable saved route, issue or project opens the issue named by the worktree prefix, including a prefix after the main checkout's name |
| `sidebar` | The folder's team is open with Home, Triage (count 1), Issues, Projects, Views; the sub-team sits under it and opens; a saved view opens the team's issues with it picked; open teams are remembered |
| `milestones` | A milestone's issue count opens its three issues; closing an issue and remounting the list keep the milestone and text filters; a half-done milestone shows 50% (Linear gives milestones a percent, projects a fraction) and only finished ones count as done. The project link icon copies the project URL left of Attach; Attach adds the project overview, and More links it to this session or opens it in Linear |
| `project-edit` | A project's name, status and lead save from its overview, its properties include Priority, and a milestone's description saves; each sends the matching mutation. The side column draws the burn-up chart and lists the activity; the main column keeps the full milestone descriptions |
| `copy-buttons` | Copy ID copies the key |
| `assign-to-me` | With the Settings default on, New issue starts assigned to you and says so |
| `plan-extras` | Work Status shows no separate Review Work Items row: Write Plan opens the work item review and says it will write the plan, set the estimate and create the items. The Priority picker starts on the parent issue's priority; a parent issue in a project with milestones shows the Project milestone picker. The chosen priority and milestone are sent on each created issue. Write Plan and Create Work Items saves the review, writes the plan text, claims the plan, sets the estimate, creates the child with parentId, priority and milestone once, and reports it done in one toast. Write Plan Only writes the plan text and estimate and creates nothing |
| `plan-extras-block` | In a chat block the work item review opens inline in the card, below the whole button row, with Build still beside Write Plan. The Build panel lists the proposed work items with their relationship, title and repository, says the review comes first, and labels its primary action Review Work Items and Build. Confirming writes the plan and creates the work item |
| `plan-extras-build` | With pending work items, Start Build opens their review first. Create Work Items and Start Build saves the review, sets the estimate, creates the work item once, then starts the build from the same plan. Start Build Without Creating starts the build and creates nothing |
| `description` | A click in the description does not edit it; a checklist draws boxes with no bullets, a click ticks a box and saves the description; Edit description still edits |
| `rich-editor` | Edit description opens rich text with headings, bold and the checklist drawn; Cancel on untouched text saves nothing; Enter after a task adds an unticked one, the toolbar's Bold applies; the Markdown tab shows what Linear will store; Save sends it. Runs on a real clock: ProseMirror tells clicks apart by time |
| `rail-settings` | The rail header has Settings, the view dropdown does not; a second click goes back |
| `bulk-actions` | Cmd+K opens the selected-issue command palette only with a selection; one selected issue shows its key and title instead of a count, two show the count; Cmd+S opens Status from the root palette, search filters actions and choices, every bulk property is offered, full-width rows place shortcuts at the right without a single-team footer, one status choice updates both issues, mixed teams apply each team's status as it is chosen without an Apply button, unsupported cycle teams are skipped with an explanation, and success closes the palette and clears the selection |
| `issue-direct-commands` | While viewing an issue directly, Cmd+K opens the command palette named for that issue and Cmd+S opens Change status, which saves the change on that issue |
| `bulk-shortcuts` | With no palette previously open, Cmd+A opens Assign to and Cmd+S opens Change status directly from a fresh selection without changing search text |
| `bulk-extras` | Copy IDs uses one line per issue; release, favorite, reminder, customer request, team move and confirmed delete all execute against fake Linear |
| `issue-menu` | A right click on a row opens Linear's menu without opening the issue; Status and Milestone fly out, tick the current value and save a pick; P opens Priority, Escape closes the submenu, then the menu |
| `issue-menu-position` | A short submenu stays beside its anchor and clamps using its real height after the main menu settles |
| `issue-menu-rail` | On the rail the menu fits and a submenu opens in place with a Back row; Copy ID copies |
| `issue-menu-actions` | More properties lists every added action; link, customer request, document, release, SLA, semantic suggestions, favorite, reminder and rename all work against fake Linear |
| `issue-menu-create` | Mark as starts with Parent of and Sub-issue of: their pickers show Related issues (the target issue's parent, sub-issues and relations) and Recent before typing; Sub-issue of sets the chosen related issue as parent, Parent of makes a chosen recent issue a sub-issue, and Related to searches and links an issue; Create related creates then links; Make a copy prefills the form; Convert to project uses Linear's native conversion input |
| `board-delete` | Board columns are one darker panel from the header down; Delete from a card's menu asks first, moves the issue to the trash and says how to get it back |
| `inbox` | Notifications read only published fields: each says who did what (comment, assignment, new status, project update with its health); opening one opens the issue and marks it read |
| `status-plan-row` | A session sees only its own plan, not another session's plan for the folder. At 280 px the plan row's buttons are in title case, nothing scrolls sideways, Dismiss stays inside, the row draws no hover; Write Plan writes the plan and starts no build |
| `long-plan` | A plan over 6,500 characters creates an issue-linked full-plan document with no model call; the issue keeps a concise source-only summary with the document link and no `[cut]` marker. An existing plan document updates in place |
| `plan-message` | Start build from this plan on a message previews and writes that exact message, not the session's latest reply. The build shows the checked workflow recommendation and its reason |
| `add-plan-only` | The LinearIssue card and the issue view's bar share their buttons, in title case and with no orange one: Start Session, Plan, Write Plan, Build (the bar starts with Attach); a plan with no proposed work items writes the plan into the description and says so; an issue with no plan shows Write Plan and Build disabled with a Plan first hint |
| `block-properties` | Right-click LinearIssue and LinearIssueList rows opens the dashboard's property menu without its other issue actions; status choices use the available height and stay open on wheel scroll; status and project changes save, and the card shows its saved status |
| `list-surface` | My issues and a cycle's issues sit on the same card; a project's list uses its section's card |

Run one with `bun e2e/run.ts --only <name>` after `bun run build` and `bun run fixtures`. Needs Google Chrome (`CHROME_PATH` to point elsewhere).

### What they do not cover

- **Not every screen has a test.** The rest are checked by screenshots: `bun run fixtures` writes fake Linear data to `harness/fixtures/`, and the shot lists in `harness/shots/` are shot with shared-ui's harness (see "Screenshots" below). Look at every shot.
- **Nothing runs against a real OpenChamber host or the real Linear workspace.** That is the hand testing below.

### Screenshots

From `../shared-ui`, without changing it:

```bash
bun harness/server.ts --root "<this folder>" --port 4812 --replay "<this folder>/harness/fixtures/workspace.json"
bun harness/shoot.ts "<this folder>/harness/shots/phase12.json" <temp dir>/p12 --base http://localhost:4812
```

Some phase 12 shots need more than the shared harness gives:

- Shots with `type` or `press` steps need a copy of `shoot.ts` that fills `.lin-picker-head input`.
- Shots on port 4813 need a copy of `harness.html` that answers `workspace-read` (projects, sessions) and `storage`.
- `p12-extras-status` (port 4814) replays `harness/fixtures/plan-extras.json`, where the Work Status frame writes a plan's estimate and split-out issue on fake data.

Keep those copies in a temp folder, never in `../shared-ui`.

## By hand on real data

Reload Linear+ in Settings, Extensions first.

### Plan estimates and reviewed work items: test these first

Use a throwaway issue in a team that uses estimates, with no estimate set.

1. Click **Start plan**. The session sizes the work and ends with a `linear-plan` block.
2. A plan with no work items can set the estimate automatically. An estimate already set by hand is kept.
3. A plan with proposed work items: **Write Plan** in Work Status or the issue card opens their review and says it will write the plan, set the estimate and create them; **Start Build** opens the same review with **Create Work Items and Start Build** and **Start Build Without Creating**. The issue's Plan & Build card also offers **Review Work Items** without writing the plan. Nothing is created in the background.
4. Review the title, description, relationship, repository and acceptance criteria. Child means required for the parent's acceptance criteria; blocks and blockedBy create dependency links; related is independent follow-up work. Check the Priority picker (defaults to the parent's priority). If the parent is in a project with milestones, pick the project milestone for the new issues (defaulting to the parent's, with No milestone available).
5. Click **Write Plan and Create Work Items**. In Linear, check the plan is in the description, the estimate, one target repository and acceptance text per issue, the correct parent or relation, Backlog rather than Triage, and assignment only when "Assign new issues to me" is on. **Write Plan Only** writes the plan and estimate and leaves the proposals for later.
6. On a failure, retry creates only issues still missing. A retry after a partial write keeps the original work items to avoid duplicates.

Things to watch:

- How good the agent's sizing and relationship choices are. The prompt is `planPrompt` in `src/service/handoff.ts`.
- A child created just before a failed later write stays on the parent; a related issue created just before a failed relation stays unlinked and should be linked by hand.

### Plan and build

- [ ] Settings, Start plan and Start build: **All folders** agent and model apply in a folder that is not pinned; **This folder** overrides them in a pinned folder.
- [ ] Start plan and Start build: the **Plan model** or **Build model** dropdown starts on "From Settings: <model>"; a pick is used for that start only and Settings stay as they were.
- [ ] Lead on (Settings, Plan and build): Start plan makes one session in the worktree, and it starts "<KEY> plan" nested under it on the plan agent and model. Every question from the plan session is shown to you, and your answer goes back to it; the lead never answers one itself. When the plan is done, the lead repeats it with the card, and the Work Status row offers Start build. Start build opens the lead, which starts "<KEY> build" under it on the build agent and model. No empty session is left.
- [ ] Lead off: Start plan makes the worktree, an empty first session and "<KEY> plan"; Start build makes "<KEY> build".
- [ ] A local branch left behind by a removed worktree: the Start plan or Start session dialog shows the fresh suffixed branch it will use and starts without a branch-exists error.
- [ ] A plan naming an issue linked to another repository: Write Plan and Start Build both include a Related repositories entry for it, while an issue in the planned issue's own repository adds none.
- [ ] An unplanned issue with repositories in its comments, dependency links and a downstream plan document shows them as Possible in Planning, with source links and the related plan's relationship. Confirm, Remove and Add Repository survive reload. Start plan includes the resulting scope and related-plan excerpts, and asks for per-repository ordering, validation and rollback without promising automatic build fan-out.
- [ ] Workflow fit: a plan with 3 similar independent units in one checkout shows Workflow recommended; fewer, dependent or dissimilar units show Single build recommended; multi-repository work shows Lead sessions recommended. Start build on a fitting plan asks the agent for workflow.check and workflow.run, with the build session's agent and model and no acceptance-model setting. With the Workflow tool off, the build says so and continues directly.
- [ ] A sub-issue shows its title first, then Sub-issue of with the parent's status icon, identifier, full title and direct-child done/total progress. Clicking the parent line opens the parent.
- [ ] Select two issues with the row checkboxes or `x`, then use Actions or Cmd+K. Cmd plus a property key, such as Cmd+A or Cmd+S, opens that submenu directly. The command palette searches actions and opens a submenu for status, priority, assignee, project, milestone, labels, estimate, due date and cycle. Cross-team selections ask once per team, Select all covers the filtered list, Clear and Escape clear the selection, and a failed issue is named while successful changes stay.
- [ ] The bulk palette also copies IDs, URLs, titles, links, Markdown, branches and linked change URLs; adds releases, favorites, reminders and customer requests; moves teams; removes parents and subscribers; and deletes only after confirmation. Check mixed selections and partial failures on real data.
- [ ] A description with `+++ Agent notes` shows a collapsed Agent notes section, not literal plus signs; opening it reveals the notes, and plus signs inside code fences stay literal.
- [ ] An issue with an unfinished `blocks` relation names the blocker and requires start-anyway before Start plan or Start build. Work Status one-click builds and coordinated runs ask too, while creating a worktree alone stays allowed. Completed, canceled and duplicate blockers do not ask.
- [ ] With a coordinator present, Write Plans on the card and Write plans to Linear in the dialog send one instruction to that coordinator. It writes current plans, verified findings and amendments to parent and children, reports written/current/skipped/failed per issue, and changes no code, statuses or running builds.
- [ ] A coordinator writes each checked plan to the child issue before starting its build, replacing an existing Plan section and linking a full-plan document for a long plan. A second run does not duplicate it. New evidence that changes the plan stops the affected build, gets a full amended plan from the existing plan session, writes it to the issue, and only then resumes the build.
- [ ] Coordinate Builds on a parent with children in different repositories: every child needs its own local plan. Missing projects are named. Manual steps and Automatic coordinator each explain what their buttons do. Create worktrees creates empty linked sessions and worktrees for the parent issue in its project and for each child in the matching projects without planning or changing code. Start plan starts or continues planning in those worktrees without opening the sessions or starting a build; an idle empty session is reused, and a running or waiting plan gets no second prompt. Start coordinator runs the coordinator and the parent plan or build in the parent issue worktree, never the repository's main checkout, and is disabled while the parent issue or any needed child needs a worktree; it never creates one itself. A linked session in the main checkout is not used as the parent plan. Once the worktrees exist, it reuses each unfinished plan session instead of creating a second plan session in the same worktree. Missing plans and external blockers start no builds, and the build button says Build children rather than Start 0 Builds. Children start in dependency order in their own plan worktrees, a failure blocks only dependents, Resume retries without repeating Done children, MR links appear after completion, and the parent still needs final validation.
- [ ] Coordinate Builds, Whole subtree: only open leaves are build units. Umbrellas are linked but not built, completed umbrellas still reveal open descendants, cross-level blockers order the leaves, and cycles, read failures, depth, node and issue limits are reported. Direct children remains the default and keeps its own saved progress.
- [ ] After the build: the **All folders** choice and AI reviewers reach the build in a folder left on "All folders"; **This folder** (Off included) overrides it in a pinned folder. Saving All folders with an empty reviewer field stores CodeRabbit explicitly, and it still shows after switching projects.
- [ ] After the build: a silent AI reviewer produces Request Review and Request Full Review cards, and no comment is posted without a click. Outstanding required approvals keep the MR watch active; optional approvals do not. A mergeable MR with all required approvals gets Merge and Cancel, and only Merge merges it.
- [ ] Finish comments and Add the plan: the **All folders** choice applies in a pinned folder left on "All folders" (an existing folder that was Off follows it); **This folder** (Off included) overrides it.
- [ ] Finish comments (Settings, Draft): a draft appears in Work Status after a turn; Post comments, Discard drops it.

### Dashboard

- [ ] Sidebar: Your teams opens and closes, and each team shows Home, Triage (with its count, only where the team uses triage), Issues, Projects and Views. Sub-teams sit under their parent. Which teams are open is remembered.
- [ ] Views: a saved view opens the team's Issues with that view picked.
- [ ] Inbox: each notification says who did what (comments, assignments, mentions, status changes, reactions, project updates); a project or document one opens in Linear.
- [ ] Issue pane: from a list, a project, a cycle and the Inbox the issue opens in the same right-hand pane, with a trail of where it came from. Close, Escape, and clicking another row work. On the rail panel the issue shows alone and Back returns to where you were. The open issue is remembered per worktree: open one in a worktree, switch to another worktree of the same project and back, and each restores its own.
- [ ] Project overview: a milestone's name or issue count opens its issues, done ones included.
- [ ] Project overview layout: Properties and Milestones sit in a right-hand column; on a narrow panel they stack under the main content.
- [ ] Project editing on a real project: rename it, set a summary, change status, priority and lead, tick members and teams (the last team cannot be unticked), set and clear both dates, edit the description (rich text and Markdown), then add, rename, re-date and delete a milestone. Check each in Linear. A read-only connection toasts the refusal and the value snaps back.
- [ ] Projects page and a team's overview: the same table (health, lead, target, progress).
- [ ] Issue view: copy link, ID and branch (left of Plan) copy and toast; text in the description can be selected, and only Edit description edits it.
- [ ] Rich text editing on real descriptions: open, change one word, save, and check in Linear that the rest is unchanged (lists, links, mentions, images). Try one with a table and one with a `+++` collapsible section: both show as they render and come back exactly as written. Shortcuts: Cmd+B, I, E, K, Cmd+Shift+7/8/9, `# `, `- `, `[] `, `> `, ``` then space, Tab and Shift+Tab in lists.
- [ ] Checklists: an issue with `- [ ]` steps (NIL-784) shows boxes, not bullets; ticking one saves in Linear and the box stays ticked after Refresh.
- [ ] Right click on a list row and a board card: every property and action works, including Team, Release, SLA day counting, links, customer requests, documents, relations, Mark as Parent of and Sub-issue of, Remove, Convert to, Make a copy, Favorite and Remind me. Find suggestions returns semantic matches, not Linear's internal triage suggestions. On the rail the submenus open in place. The issue side panel's Set milestone saves too.
- [ ] Rail header: Settings opens Settings and a second click goes back.
- [ ] List surface: My issues, a cycle, a team's issues and Triage sit on the same grey card as a project's Issues tab.
- [ ] New issue: the **Assign to me** switch starts from Settings, New issues.
- [ ] Board: a drag to a status only another team has moves the issue to that team. Not yet checked: whether its sub-issues move with it (say what happened, so the confirm dialog can say it).

### `@` in the composer

- [ ] Without the API key: `@` alone lists the branch's issue and your open issues; `@` plus words finds an issue you opened in the dashboard; picking it attaches its full text (description and latest comments).
- [ ] A typed key (`@NIL-784`) is offered even when nothing cached it; picking it gives the agent the key and link.
- [ ] With the API key: `@` plus words finds any issue through Linear's search, and a pick reads it fresh.
- [ ] A folder with no Linear team still lists your issues.

### Dialog (+ menu and New worktree)

- [ ] New worktree, PR or issue, **Linear+**: the two-pane picker; a pasted key or Linear link finds that issue; Up, Down and Enter work; Choose makes the worktree with the issue attached.
- [ ] Escape closes the dialog; with a dropdown open, the first Escape closes only the dropdown.
- [ ] Create Linear issue from a message, a selection, a chat and a diff: the Small Model drafts the title and description.

### Known limits

- The extension dialog is 672 px wide at most. OpenChamber fixes that size and offers no setting for it.
- Linear+ never posts a comment, a project update or a status change on its own; those are clicks. The plan extras above are the only automatic writes.

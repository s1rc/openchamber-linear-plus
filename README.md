# Linear+

A Linear dashboard and agent toolkit for [OpenChamber](https://openchamber.dev). Browse and edit issues, follow projects and cycles, attach Linear work to sessions, and move from a plan to a build without leaving OpenChamber.

[Install Linear+](openchamber://extensions/install?url=https%3A%2F%2Fgithub.com%2Fs1rc%2Fopenchamber-linear-plus)

![Linear+ team overview with cycle progress and active projects](docs/screenshots/dashboard.png)

## Requirements

- OpenChamber desktop 2.11.1 or later. Extensions are not available in VS Code or on the phone.
- A Linear workspace connected to OpenChamber.
- Optional: a Linear personal API key. It keeps agent context and `@` rows fresh while the dashboard is closed.

For development, you also need [Bun](https://bun.sh), a `shared-ui` checkout at `../shared-ui`, and Google Chrome for the browser tests.

## Install

1. Click [Install Linear+](openchamber://extensions/install?url=https%3A%2F%2Fgithub.com%2Fs1rc%2Fopenchamber-linear-plus) and approve the requested capabilities.
2. In OpenChamber, open **Settings → Integrations → Linear+** and connect Linear. Add a personal API key only if you want the optional background refresh.
3. Open **Linear+** from the rail or the full page. Its Work Status section appears when a project is open.

You can also add `https://github.com/s1rc/openchamber-linear-plus` directly in **Settings → Extensions**.

## Usage

### Dashboard

- Use **Inbox**, **My issues**, and the folder overview for your current work.
- Browse team **Home**, **Triage**, **Issues**, **Projects**, **Views**, and **Cycles**. Sub-teams appear under their parent.
- Switch issues between list and board, filter and group them, and drag cards between statuses. Blocking badges count only unfinished dependencies; completed dependencies appear under Related in the issue view.
- Right-click an issue row or card for an expanded Linear-style menu: edit properties, move teams, link releases, set SLA day counting, add links, customer requests and documents, create or mark relations, remove parent or dependency links, convert or copy issues, favorite, set reminders, open and delete. **Mark as** includes **Parent of...** and **Sub-issue of...**; their picker and relation pickers show the target issue's **Related issues** and **Recent** issues before typing, then search all of Linear. Find suggestions uses Linear's semantic issue search. Linear's shortcut keys work while the menu is open.
- Open an issue beside the list to edit its description and properties, including its project milestone, copy its ID, link or branch, and work with comments, relations, links, and sub-issues. A sub-issue's parent line sits below its title with the parent's status, full title and direct-child progress. Right-clicking a sub-issue row opens that sub-issue's own menu instead of the parent's. Right-click a relation to change or remove it, or use its hover X to remove it. Sub-issues stay visible when empty and can be created in an inline drawer. Resources combines links and documents under the description, with add actions and inline document reading.
- Issue lists have per-row checkboxes, Select all and `x` on the current row. The selection bar or Cmd+K opens a Linear-style bulk command palette, and Command property shortcuts open their submenus directly. One selected issue is named by its key and title at the top of the palette. While viewing an issue directly, Cmd+K and the same Command property shortcuts act on that issue. Actions cover properties, releases, team moves, parents, subscribers, favorites, reminders, customer requests, copy formats, and confirmed deletion. Cross-team choices are made once per team, and failed issues are named without rolling back successful changes.
- The description edits as rich text, with a toolbar and Markdown shortcuts (`# `, `- `, `[] `, `> `); a Markdown tab shows what Linear stores. Linear's `+++ Agent notes` sections render collapsed, as they do in Linear. Tick a checklist box right in the description without opening the editor.
- Open a project for health, progress, updates, documents, and milestones. Select a milestone count to see its issues. Edit a project in place: its name, summary and description, status, priority, lead, members, teams and dates, and add, edit or delete milestones.
- Pin the detected team or project when a folder should keep a particular Linear scope. If the saved view, issue, project or team cannot be restored, Linear+ opens the issue named by the worktree prefix when one exists.

![Issue list and issue details using fake Linear data](docs/screenshots/issue.png)

![The right-click issue menu with its Status submenu, using fake Linear data](docs/screenshots/menu.png)

### Plan and build

The issue's **Plan & Build** card carries a Linear+ pill and an OpenChamber caption to distinguish agent coordination from Linear data. Plans begin with a **Target repository:** line naming the repository they change, and every split-out work item description carries its own **Target repository:** section, before and after the plan is written. It shows whether a plan exists, repositories found on the issue and its dependencies, and related Linear plan documents that mention it. The details under the caption, repositories, Add Repository and related plans, start collapsed and open with a click. Planning sessions are discovered across all registered OpenChamber projects, not only the project currently open. Direct repository links are confirmed; other discoveries stay possible until you confirm them. You can confirm, remove, or add repositories without changing Linear. Start plan includes this scope and bounded excerpts from related plans. With multiple repositories, the agent writes one coordinating plan with per-repository changes, ordering, validation, rollback, and any separate issues needed. Linear+ does not automatically fan out builds across those repositories.

Every finished plan also carries execution-fit evidence. Linear+ recommends a **Workflow** only for at least three similar, independent units in one checkout. Small, sequential, or dissimilar work stays a single build. Multi-repository or cross-folder work recommends lead sessions instead, because workflow agents inherit the proposing session's folder. The build panel shows the recommendation and reason, and when the plan proposes work items it lists them with their relationship, title and target repository, and its start button opens their review first (**Review Work Items and Build**). A workflow build asks the build agent to check and run a workflow with one task per unit, using the build session's agent and model with no separate acceptance-model setting. OpenChamber still shows its workflow approval card. The Workflow tool must be enabled in **Settings → General → OpenChamber Tools**, and the server must support workflows.

A parent issue with open children offers **Coordinate Builds**. **Direct children** is the default. **Whole subtree** recursively selects open leaf issues, treats umbrella issues as linked grouping and validation nodes, and resolves formal blocking relations across hierarchy levels. Direct and subtree runs keep separate saved progress, and partial discovery or capacity limits are reported without discarding active builds. Every target repository must be a registered OpenChamber project; missing projects are named in the Plan & Build card and dialog. The dialog separates **Manual steps** from the **Automatic coordinator**, and explains beside each button whether it prepares, plans, or builds. **Create worktrees** makes an empty linked session and worktree for the parent issue in its project and for each child in the matching projects without planning or changing code. **Start plan** starts or continues planning in those sessions without opening them or starting a build; an idle empty session is reused, while a running or waiting plan is left alone. After the local plans finish, **Build children** starts builds in dependency order. Every child builds from its own plan session and worktree, including children in other repositories. Linear+ waits for each build, blocks dependents after a failure, and stores progress locally for resume. Completed child MR links appear in the dialog. Final cross-repository validation and completion stay on the parent. Children still need their own issues and local plans first; coordination does not create them.

**Coordinate from one session** starts one coordinator session for the parent instead. Choose plans only, builds whose plans are ready, or plans and builds together: the coordinator starts each child in its worktree, relays every child question to you, checks each answer, and reports every result in that one chat. **Write Plans** on the Plan & Build card, or **Write plans to Linear** in the coordinator dialog, asks the existing coordinator to write every current plan, verified finding and plan adjustment to the parent and each child. It reports written, already current, skipped without a finished plan, or failed for each issue, and never edits code, changes statuses or restarts builds. Before each build, the coordinator also writes the checked plan to the child's Linear issue, replacing an existing `## Plan` section rather than duplicating it. Long plans use a concise section and a linked full-plan document. If new evidence materially changes an earlier plan, the affected build stops, the existing plan session produces a full amended plan, and the coordinator writes that amendment to the issue before the build resumes. The coordinator runs its own session and the parent step in the parent issue's worktree and uses existing child worktrees; it does not create missing ones. Start coordinator is disabled until the parent worktree exists and, outside build-only mode, every child has one. A linked session in the repository's main checkout does not count as the parent worktree or its plan. A plan session that exists but has no finished plan is continued, never duplicated. When Prepare Worktrees made an empty session in the child's worktree, the coordinator sends the plan prompt to that session with the configured plan agent and model; a running or waiting plan is relayed instead. Naming one child later does just that child or step. An existing child build is adopted, not started again, and the service wakes the coordinator when such a build finishes a turn so it reports without being asked. The Plan & Build card shows the coordinator's live state, and the dialog links to it. The dialog buttons keep running the same work from the dialog for a deterministic run.

1. Open an issue and click **Start plan**. Linear+ starts a planning session with the issue context and the team's estimate scale. The session interviews you about meaningful choices before finishing; a recommendation is not treated as your answer.
2. Review the plan. Estimate-only plans can set the estimate automatically. When the plan proposes work items, **Write Plan** opens their review, where you can edit their titles, descriptions, repositories, acceptance criteria, and relationships before **Write Plan and Create Work Items** writes the plan and creates them together. The review asks for the new issues' **Priority**, defaulting to the parent issue's priority, and when the parent issue is in a project that has milestones it asks which **Project milestone** they go to, defaulting to the parent issue's milestone and allowing **No milestone**. **Write Plan Only** in that review writes just the plan and its estimate. The Plan & Build card's **Review Work Items** opens the same review at any time, without writing the plan.
3. Click **Start build** to hand the finished plan to a build session. If the plan proposes work items that are still pending, Start build opens their review first: **Create Work Items and Start Build** creates them and then starts the build, while **Start Build Without Creating** leaves the proposals and builds only the parent work. Or click **Write Plan** to put the plan in the issue's description and stop, when someone else picks the work up. A plan over 6,500 characters is stored in full in an issue-linked document; the issue gets a concise plan of 2,500 to 6,500 characters with a link, aiming for 3,000 to 5,000 when the source has enough detail.

When a plan names other Linear issues, Write Plan and Start Build add a **Related repositories** section from their merge request, pull request, and project links. Repositories shared with the planned issue are left out. Split-out issues also name a different target repository in their descriptions.

Before Start plan, Start build, a one-click Work Status build, or a coordinated run, Linear+ checks the issue's unresolved `blocks` relations. If any are unfinished, it names them and requires an explicit start-anyway confirmation. Creating a worktree alone does not need that confirmation.

When a session contains several plan replies, its **Start build from this plan** action includes a **Plan message** picker. The same action on a message uses exactly that message, for both Write Plan and Start build.

With **Run the plan and the build under one lead session** on (Settings, Plan and build), Start plan makes the worktree with one session, the lead. The lead starts the plan, and on Start build the build, as sessions nested under it. It always asks you every plan question and passes your answer back; during the build it answers questions itself where it can. Pick **Make this session a lead** in that session's sidebar menu to get OpenChamber's native Lead brief, digest and Overview, and let the lead run a Squad for larger batches of work. Linear+ cannot mark the session as a Lead itself because the extension SDK does not expose Lead or Squad controls. With lead mode off, the plan and the build are sessions of their own, and the host leaves an empty first session in the worktree. Linear+'s glyph is also offered to the Lead symbol picker as a tinted icon pack.

A worktree Linear+ makes, or starts a plan or build in, is named after its issue: the worktree title OpenChamber shows in the sidebar is `KEY Title`, and it follows a title change in Linear. A name you set yourself in OpenChamber is left alone. **Name worktree from issue** in the issue menu does the same for a worktree that already exists. Turn on **Name worktrees by branch** in the sidebar's display menu to see branch names instead. When a branch is left behind by a removed worktree, the Start plan and Start session dialogs detect it and use the next free suffixed branch, showing the branch they will create.

Agent, model and effort defaults live in **Settings** (in the rail panel, the Settings button beside Refresh). The current model is shown with **Choose in OpenChamber**, which opens OpenChamber's live model picker so a model a provider added after OpenCode cached its catalogue can still be chosen for Settings or a one-off start. **Plan effort** and **Build effort** choose an OpenCode model variant (Low, Medium, High, Extra high or Max; Default uses the model's own default), passed as the session's variant. **Use default** and **Use All folders** clear a chosen model, and **Use Settings** clears a one-off choice on Start plan or Start build. A one-off model or effort choice on Start plan or Start build does not change those defaults. The plan and build agents and models, After the build, Finish comments and Add the plan to the issue each have an **All folders** choice, and **This folder** overrides it in a pinned folder. When **After the build** watches a merge request, the build polls the pipeline and AI reviewers every 15 seconds, stops waiting for a review as soon as it finishes, and batches a round's fixes into one push so it does not supersede a running review. When the plan needs more than one merge request, non-final merge requests write `Refs KEY` (or `Part of KEY`) in the description instead of `Closes KEY`; Linear links them without moving the issue to a finished status when they merge. Only the final merge request uses `Closes KEY`.

**Better reviews with the CodeRabbit CLI:** install and sign in to the `coderabbit` CLI to review faster and catch findings before a hosted review round. Before committing, the build checks `command -v coderabbit` and `coderabbit auth status`; when both succeed it runs `coderabbit review --agent` locally and fixes the actionable findings before opening the merge request. If the CLI is missing or not signed in, the build skips the local check without asking and relies on the hosted CodeRabbit review as before. Linear+ never installs or signs in to the CLI for you.

**OpenChamber notifications and workflow progress:** Linear+ can notify you when a plan is ready, a build finishes a turn, or a plan or build needs permission, asks a question, or stops with an error. Enable Linear+ under **Settings → Notifications**, and click the notification to open its panel. When a session has OpenChamber Workflow runs, the Plan & Build card, build panel, and coordinator dialog list the latest runs with state, current phase and agent progress, and **Open** opens the run in Workflows. The Plan & Build card and build panel also show the session's context use and total tokens. These features require OpenChamber 2.11.1 or newer and approval of the extension's `notify` and `workflows` capabilities. To show Linear+ only in chosen projects, set **Settings → Extensions → Linear+ → Folders**.

Work items use explicit relationships: **child** for work required by the parent's acceptance criteria, **blocks** or **blockedBy** for external dependencies, and **related** for independent follow-ups. Each work item names one target repository and its own acceptance criteria. Child issues use Linear's parent field, so they enable the parent's build coordinator.

Only estimate-only plans can write without a click. Work items, comments, status changes, and project updates require an action from you. A failed work-item write retries only the issues still missing.

### Attach Linear work

Use the **+** menu, then **Linear+**, to attach an issue to a session or a new worktree. Search all of Linear, paste an issue key or URL, preview the issue, and choose it.

![Issue picker using fake Linear data](docs/screenshots/picker.png)

### Agent tools

- `@Linear+` attaches issues, projects, and documents as context. `@` alone lists the branch's issue and your open issues; type words or a key such as `ENG-123` to find one. Without the API key it finds the issues Linear+ has seen (yours, and any you opened in the dashboard); with the key it searches all of Linear.
- `/linear-issue ENG-123` shows a live issue card.
- `/linear-list ENG-1 ENG-2 My heading` shows a live issue list.
- `/linear-pick ENG-1 ENG-2 Which issue?` asks you to choose an issue for the agent.
- Right-click a `LinearIssue` card or a `LinearIssueList` row to edit status, priority, assignee, project, milestone, estimate, cycle, due date, and labels without leaving chat.
- Message, selection, chat, and diff actions can draft a new Linear issue.
- Session actions can start a build from a plan or comment on a linked issue.

### Work Status

The Work Status section summarizes open work and your assigned issues for the current folder. Beside a session, it surfaces only that session's finished plan and build handoff, plus draft finish comments.

## Development

Clone `shared-ui` beside this repository so `../shared-ui` exists, then run:

```bash
bun install
bun run build
bun run check
```

Useful checks:

```bash
bun run typecheck
bun test
bun run validate-queries
bun run smoke
bun run e2e
```

The screenshots in `docs/screenshots/` use only fake data from `scripts/fixtures.ts`. No real Linear workspace is contacted. See [TESTING.md](TESTING.md) for the full test matrix, screenshot harness, and manual checks.

## CI and releases

GitHub Actions runs `openchamber-guest-check` on pushes to `main` and on pull requests. The check validates the manifest and the committed built files without requiring the local `shared-ui` checkout.

To publish a release:

1. Raise `version` in `package.json`, and add the version's section at the top of [CHANGELOG.md](CHANGELOG.md).
2. Run the checks in [TESTING.md](TESTING.md), rebuild, and commit the source and built `.js` files.
3. Tag the commit as `vX.Y.Z`, matching the package version.
4. Push the commit and tag. The release workflow validates the package again and creates a GitHub release with the version's CHANGELOG section as its notes (generated notes when there is none).

OpenChamber installs from the repository, not from release assets. After a version increase, users update in **Settings → Extensions**.

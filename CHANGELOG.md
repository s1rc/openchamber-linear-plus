# Changelog

What changed in each Linear+ release. The newest is first. The release workflow uses a version's section as the notes of its GitHub release.

## 1.4.6 (2026-12-21)

### Added

- OpenChamber 2.11.1 integration: plan and build notifications for ready plans, finished turns, permission requests, questions and errors; live Workflow run summaries in the Plan & Build card, build panel and coordinator dialog; and session context and token usage in the Plan & Build card and build panel.
- **Choose in OpenChamber** opens OpenChamber's live model picker for agent settings and one-off plan/build starts, so newly available provider models can be selected. Plan effort and Build effort selectors pass OpenCode model variants for every folder or a single start.
- Linear+ offers a tinted icon pack to OpenChamber's Lead symbol picker.
- **Mark as** supports Parent of and Sub-issue of, with Related and Recent suggestions in issue pickers. Right-clicking a sub-issue opens its own menu.
- Write Plan and Start build share a Work Items review with priority and project milestone choices, **Write Plan Only**, and **Create Work Items and Start Build**. Builds check for and run the CodeRabbit CLI locally when it is installed and signed in.
- Plan and build prompts name the target repository, and non-final merge requests use `Refs KEY` or `Part of KEY` instead of closing the issue.
- Start plan and Start session detect stale branches and choose the next free suffixed branch.
- Cmd+K and Command property shortcuts work while viewing an issue directly.

### Changed

- Linear+ now requires OpenChamber 2.11.1 or later and declares the `notify` and `workflows` capabilities and additional session events.
- Settings shows the current model and effort controls without a static model dropdown.
- The Plan & Build card starts with its repository and related-plan details collapsed.

### Fixed

- Agent and model settings save even when only one of the agent or model fields is set.
- Issue details and menus keep completed dependencies under Related, preserve selected-issue command shortcuts, and keep sub-issue actions scoped to the sub-issue.

## 1.4.5 (2026-12-17)

### Fixed

- Bulk label changes render as one group across teams. A workspace label updates every selected issue, and a team-owned label updates the selected issues in that team.
- Coordinator parent worktree lookup ignores plan sessions in another issue's worktree, so a missing parent worktree is created on the parent issue's own branch instead of adopting a sibling issue's worktree.

## 1.4.4 (2026-12-16)

### Fixed

- Create worktrees prepares the parent issue's worktree in its project as well as the child worktrees, and Start coordinator runs the coordinator and its parent step there instead of the repository's main checkout.

## 1.4.3 (2026-12-15)

### Changed

- Choice-based bulk submenu actions apply as soon as a value is picked, with no Apply step. Mixed-team choices apply to each team as it is chosen, and the palette closes after the last team. Assign, priority, due date, and team move apply to the whole selection at once; customer requests and delete keep their submit and confirmation buttons.

### Fixed

- Bulk assignee changes update the issue list immediately, including rows loaded from nested sub-issues.
- Assignee pickers list No assignee first, then the signed-in user, then everyone else by name.

## 1.4.2 (2026-12-15)

### Added

- Issue multi-selection opens a Linear-style command palette with Cmd+K. Direct Command property shortcuts open the matching submenu. Bulk actions cover properties, releases, team moves, parents, subscribers, favorites, reminders, customer requests, confirmed deletion, and the available copy formats.
- Coordinate Builds adds an opt-in Whole subtree mode. It discovers open leaf issues recursively, links but does not build umbrella issues, and resolves formal blocking relations across hierarchy levels.

### Changed

- Direct and subtree coordination keep separate saved progress. Partial discovery, pagination, cycles, and capacity limits are reported without discarding active build progress. Automatic coordination accepts a parent plus 12 child issues without silently dropping the last child.

### Fixed

- The bulk palette uses full-width rows with right-aligned shortcuts and no unnecessary single-team footer. Command shortcuts work directly from a selection without falling through to browser Select All.
- Mixed-team actions collect valid choices before applying, skip unsupported teams with an explanation, and prevent overlapping writes. Failed writes retain selection and report the affected issues.

## 1.4.1 (2026-12-14)

### Added

- Coordinator sessions plan and build a parent and its children in dependency order, adopt existing work, reuse prepared worktree sessions, and report results in one chat. Write Plans syncs current plans, verified findings, and amendments to the parent and child issues on demand.
- Issue lists support checkboxes, Select all, and an `x` selection shortcut. Bulk actions cover status, priority, assignee, project, milestone, labels, and estimate, with per-team choices and per-issue failure reporting.
- Unresolved blocking issues require an explicit start-anyway confirmation before plans, builds, or coordinated runs.
- Linear collapsible sections such as `+++ Agent notes` render collapsed. Sub-issue headers show the parent's status, full title, and direct-child progress below the issue title.
- Worktree display names come from the issue, with manual names preserved.

### Changed

- The coordinator dialog separates manual steps from automatic coordination and explains each action. Cross-status nesting follows Linear, with context parents repeated where needed.
- Repository discovery matches registered projects by remote or unambiguous project name, filters junk links, and offers a searchable project picker.

### Fixed

- Coordinator plan readiness is based on a finished plan reply rather than the mere presence of a session. Material new evidence requires a full amended plan written to the issue before a build resumes.
- Repository matching no longer assigns a child to an unrelated linked session, and project discovery no longer depends on opening each project root.
- Coordination loading no longer freezes after results arrive, and cached writes are serialized with revision checks and delayed read-back.

## 1.4.0 (2026-12-07)

### Added

- The Linear+ Planning card shows plan state, repository scope with sources, related Linear plans, and workflow-fit recommendations. Repository confirmations and additions stay local until the user writes to Linear.
- Planned work items have a relationship, target repository, acceptance criteria, and estimate. Review Work Items edits or removes proposals before Create Work Items writes child, dependency, or related links.
- Parent issues can prepare child worktrees in registered OpenChamber projects, start local plans in them, and coordinate dependency-ordered builds with saved progress, resume, and MR links.
- Issue property shortcuts work on hovered or keyboard-highlighted rows. The `@` issue lookup accepts compact keys such as `nil784` as well as `nil-784`.

### Changed

- Work items require explicit review and creation instead of being written automatically after planning. Estimate-only plans can still write automatically.
- Possible repositories collapse by default when no confirmed links remain. The Linear+ pill, primary accent, and OpenChamber caption distinguish agent coordination from Linear data.

### Fixed

- Plan discovery searches every registered project, so an issue shows the same Plan ready state when opened from another project.
- Refresh Plans clears stale local-plan blocks without losing completed or active builds. A linked investigation without a plan-like reply no longer reads as Plan ready.

## 1.3.5 (2026-11-26)

### Added

- Project pages have an Attach button beside Copy project link. More contains Link to this session and Open in Linear.
- LinearIssue cards and LinearIssueList rows support the dashboard's property menu on right click: status, priority, assignee, due date, labels, project, milestone, estimate and cycle. Changes save in place and roll back when Linear refuses them.
- The issue view's Resources section combines links and documents under the description. Its circular plus button adds links, documents and customer requests. Sub-issues stay visible when empty, and Add sub-issues opens an inline creation drawer linked to the parent.
- Write Plan and Start Build record repositories linked from other Linear issues named by the plan. Split-out issues name a different target repository in their descriptions.

### Fixed

- Issue property submenus use the available viewport height instead of a fixed 320 px. Scrolling inside a submenu no longer closes it.

## 1.3.4 (2026-11-25)

### Added

- Issue lists remember search, assignee, status, priority, label, closed-issue and project milestone filters after closing an issue, remounting or reloading. Projects also have a copy-link icon beside Open in Linear.
- When a saved view, issue, project or team cannot be restored, Linear+ can open the issue named by the worktree prefix. Branch names and linked sessions remain fallbacks too.
- Plans over 6,500 characters are kept in full in an issue-linked Linear document. The issue gets a concise plan of 2,500 to 6,500 characters, aiming for 3,000 to 5,000, with a link to the document. Attached documents expand inline under the sub-issue list.
- Sessions with several plan replies get a Plan message picker. Start build from this plan on a message uses exactly that message for Write Plan and Start build.
- Related and dependency issues can be changed or removed in the issue view. Right click offers Change to, Remove relation, Copy link and Open in new tab, and a hover X removes the relation. The properties column opens the full issue menu, including its empty space below the footer.

### Changed

- Planning sessions interview you about meaningful unsettled choices. Recommendations are not treated as answers, and lead sessions reject plans that leave those choices unasked under Open decisions.
- Work Status beside a session shows only that session's plan, not every pending plan for the folder.
- Remove in the issue menu lists the actual parent issue and each blocked or blocking issue, rather than unrelated property shortcuts.
- Relation titles and status icons use the full column width. The remove X overlays the row only on hover or focus instead of compressing the title.

### Fixed

- Long-plan writes no longer wait for a model call or append `[cut]`. Writing again updates the existing plan document instead of adding duplicates.
- A revised plan can add split-out issues after the first plan was written. Only newly named issues are created, and Work Status recognizes the revision as new work.
- Relation menus open beside the pointer, including when the host reports zero coordinates. Submenus re-anchor after the main menu moves and clamp to the viewport using their real height.

## 1.3.3 (2026-11-25)

### Added

- Projects can be edited in place, as in Linear: name, short summary and description (rich text or Markdown), status, priority, lead, members, teams, and start and target dates. Changes show at once and roll back with a toast when Linear refuses them.
- Milestones can be added, edited and deleted from the project overview. Deleting one asks first and leaves its issues in the project.
- The project overview has Linear's right-hand column: Properties and a compact Milestones panel whose rows open that milestone's issues. The main column keeps the full milestone descriptions and progress bars.
- A Progress panel draws the project's burn-up, with Scope, Started and Completed, in the same style as the cycle chart. It counts issues, since a project can span teams with different estimate scales, and hides when there is nothing to draw.
- An Activity panel lists the project's changes: status, lead, members, teams, milestones, priority, dates, renames and description edits, with who made them and when.

### Changed

- The issue description reads as page text, without a card, border or background, as in Linear. Edit Description is now an outline button, like Plan and Build. The project's description looks the same.
- The open issue is remembered per worktree rather than per project, so two worktrees of one project each restore their own issue. The view, tabs and list options stay shared per project. Issues saved under the old project-wide key are not restored once.

## 1.3.2 (2026-11-24)

### Added

- Project milestones can be assigned or cleared from the issue side panel and the right-click menu (Shift+M).
- The issue menu now includes More properties, Create related, Mark as, Remove, Convert to, Make a copy, Open in, Favorite and Remind me. Links, customer requests, documents, releases, relations and project conversion use Linear's public API. Find suggestions uses semantic issue search.

### Fixed

- Lead mode always relays every plan session question to you and waits for your answer, rather than answering questions itself when it thinks they are obvious.
- Blocking badges and groups now reflect open work: completed issues show no list badges, and completed dependencies appear under Related instead of Blocked by or Blocking.

## 1.3.1 (2026-11-24)

### Added

- After the build offers Request Review and Request Full Review cards when an AI reviewer stays silent. CodeRabbit requests use the actual bot account on the merge request, and nothing is posted without a click.
- A mergeable merge request with a green pipeline and every required approval gets Merge and Cancel cards. Optional approvals do not block, and only clicking Merge authorizes the merge.

### Fixed

- Saving All folders with an empty AI reviewers field stores CodeRabbit explicitly, so the reviewer choice persists across folders and projects.

## 1.3.0 (2026-11-23)

### Added

- **Lead mode** (Settings, Plan and build). Start plan makes the issue's worktree with one session, the lead. The lead starts the plan as a session nested under it, on the plan agent and model. When you click Start build, it starts the build the same way, on the build agent and model. It answers their questions itself and asks you only what it cannot settle. Off by default. Needs OpenChamber 2.7.3 or later.
- **Write Plan** on the issue card in chat and in the issue view, next to Build. It writes the plan into the issue's description and starts nothing, for when someone else picks the work up in a session of their own. Work Status already had it.
- **All folders settings** for After the build (with its AI reviewers), Finish comments and Add the plan to the issue. This folder overrides each one in a pinned folder, as the plan and build agents and models already did.

### Changed

- Sub-issues sit on a card, like the description and the comments.
- Buttons are in title case everywhere (Start Session, Edit Description, New Issue). Add plan only is now **Write Plan**, in the Work Status row, the Start build panel and everywhere else.
- The issue card in chat and the issue view share one set of buttons, none of them orange: Start Session, Plan, Write Plan and Build. Before an issue has a planning session, Write Plan and Build show disabled, and hovering them says to plan first. The issue view starts with Attach, and in the rail and the side pane its buttons take a row of their own under Close and More. The longer "Start plan", "Start session", "Start build" and "Attach to message" labels are gone.
- Add the plan to the issue has its own section in Settings, and so does After the build.
- A folder whose finish comments were left at Off now follows All folders. A folder set to Draft keeps it.

### Fixed

- The Work Status section no longer scrolls sideways, which also made it scroll up and down: the plan row's buttons wrap inside its width and Dismiss stays inside it. The row no longer draws a hover behind its buttons.
- Changing a folder's team or projects kept only its finish comments. It now keeps the folder's agents, models, After the build, reviewers and Add the plan choice too.

## 1.2.0 (2026-11-23)

### Added

- Rich text description editor: a toolbar, shortcuts and Markdown input rules, and a Markdown tab that shows what Linear stores. Untouched text is never saved; tables, `+++` sections, HTML and indented code stay as written.

### Changed

- The issue description sits on a card like the comments, with Edit description in its footer.

## 1.1.1 (2026-11-23)

### Fixed

- Milestone progress: a started milestone no longer reads as 100% and done.
- Cycles of a team at cycle 6 or below, and the cycle picker of a team with no active cycle, load again.
- The Inbox reads only the fields Linear still publishes, after Linear dropped its internal notification fields.

## 1.1.0 (2026-11-23)

### Added

- Issue menu on right click, on rows and cards: status, priority, assignee, due date, labels, project, estimate, cycle, open, copy, and delete with a confirmation. Linear's shortcut keys work, and submenus open in place on the rail.
- `@Linear+` lists the branch's issue, your open issues, the issues you opened in the dashboard and any key you type, with live search when a personal API key is set.
- Settings button in the rail header.

### Changed

- A click in the description no longer edits it, so its text can be selected. Task lists draw boxes, and a box ticks and saves.
- Every issue list sits on the same card as the project view; board columns are one darker panel from the header down.

## 1.0.0 (2026-11-21)

First release: the Linear dashboard (teams, issues, board, projects, cycles, Inbox), issue editing, attaching Linear work to sessions, the Work Status section, chat blocks, and Start plan and Start build.

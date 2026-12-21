// The first message of a build session started from a plan. Pure.
import { EXTRAS_FENCE } from '../shared/plan-extras.ts';
import { WORKFLOW_FENCE, type WorkflowAssessment } from '../shared/workflow-fit.ts';
import type { AgentDefaults, ReviewMode } from './types.ts';

/** The host allows 64,000 characters in a prompt. The plan gets most of that; the rest is framing. */
export const PLAN_LIMIT = 40_000;

export type HandoffPromptInput = {
  /** What the build does after the code is written. Missing or `off` stops at the code. */
  review?: { mode: ReviewMode; reviewers: string };
  identifier: string;
  issueTitle?: string | null;
  branch: string | null;
  directory: string;
  planSessionTitle: string | null;
  plan: string;
  /** Titles of the issues the plan split out: separate work the build leaves alone. */
  splitOut?: string[];
  /** The plan's checked execution recommendation. Missing means an ordinary build. */
  workflow?: WorkflowAssessment | null;
};

export const handoffPrompt = (input: HandoffPromptInput): string => {
  const plan = input.plan.trim();
  const body = plan.length > PLAN_LIMIT ? `${plan.slice(0, PLAN_LIMIT).trimEnd()}\n[plan cut]` : plan;
  const head = `Build the plan below for Linear issue ${input.identifier}${input.issueTitle ? ` (${input.issueTitle.replace(/\s+/g, ' ').trim().slice(0, 160)})` : ''}.`;
  const where = [
    `Work in ${input.directory}${input.branch ? `, on branch ${input.branch}` : ''}.`,
    `Reference ${input.identifier} in commit messages and the pull request title so Linear links them.`,
    input.planSessionTitle ? `The plan came from the session "${input.planSessionTitle.replace(/\s+/g, ' ').trim().slice(0, 120)}".` : '',
  ].filter(Boolean);
  const split = (input.splitOut ?? []).filter(Boolean).slice(0, 10);
  if (split.length) {
    where.push(`The plan split these parts into separate Linear issues; leave them out of this build: ${split.map((t) => `"${t.replace(/\s+/g, ' ').trim().slice(0, 160)}"`).join(', ')}.`);
  }
  const finish = input.review && input.review.mode !== 'off' ? reviewSteps(input.review.mode, input.identifier, input.review.reviewers) : ['Implement this plan now. Follow its steps in order, run the project\'s tests, and report what changed.'];
  const amendment = [
    'If new evidence means the plan itself must change, stop and report the evidence to the user or coordinator. Do not implement an unrecorded amendment. The plan must be amended and written to the issue before you continue.',
    '',
  ];
  const execution = input.workflow?.recommendation === 'workflow'
    ? [
      `The plan has ${input.workflow.units.length} similar, independent units in this checkout. Use the openchamber_workflow tool for implementation: ${input.workflow.units.map((unit) => JSON.stringify(unit)).join(', ')}.`,
      'Write one agent task per unit, with the relevant plan steps and a required report of changes and tests. Use parallel only for independent units and preserve every dependency in the plan. Omit agent and model so each workflow agent inherits this build session\'s settings. Do not add a separate acceptance model.',
      'Call workflow.check first, then workflow.run with the checked script. Show the workflow plan and models and wait for the user\'s approval when OpenChamber asks. If the Workflow tool is unavailable or disabled, say so and build the plan directly instead. When the run reports back, inspect the resulting changes and run the cross-unit checks before finishing.',
      '',
    ]
    : input.workflow?.recommendation === 'lead'
      ? [
        'The plan crosses repository or permission boundaries. Do not use Workflow for this build: workflow agents inherit this session\'s folder. Work only in the current repository and leave work assigned to separate issues or repositories out of this build.',
        '',
      ]
      : [];
  return [head, '', ...where, '', 'Plan:', '---', body, '---', '', ...execution, ...amendment, ...finish].join('\n');
};

/** The names of the AI reviewers as a sentence part: `CodeRabbit`, or `CodeRabbit and Greptile`. */
export const reviewerNames = (reviewers: string | undefined): string[] => {
  const names = (reviewers ?? '').split(/[,;\n]/).map((n) => n.trim().replace(/\s+/g, ' ').slice(0, 40)).filter(Boolean).slice(0, 5);
  return names.length ? names : ['CodeRabbit'];
};

/**
 * What the build does once the code is written, in numbered steps: commit, push and open the merge request (asked for,
 * or done at once), watch the pipeline, then close out the AI reviewers' comments until none are left. It offers
 * review requests after a silent wait, watches outstanding required approvals, and offers a merge only when ready.
 */
export const reviewSteps = (mode: ReviewMode, identifier: string, reviewers: string | undefined): string[] => {
  const names = reviewerNames(reviewers);
  const who = names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names[0]!;
  const open = mode === 'auto'
    ? `2. Commit with a message that starts with ${identifier}, push this branch, and open a merge request (or pull request) assigned to me, with a title that starts with "${identifier}:" and a link to the Linear issue. In the merge request description, write Closes ${identifier} only when this merge request completes the whole issue. When the plan has more than one merge request, or work remains after this one, write Refs ${identifier} instead (or Part of ${identifier}), so merging it does not move the issue to a finished status. I authorize these three steps.`
    : `2. Commit, push and open the merge request the way you normally offer them: show me those options and wait for my choice. Once the merge request exists, keep going without asking except for the review-request, decision and merge cards below. In the merge request description, write Closes ${identifier} only when this merge request completes the whole issue; otherwise write Refs ${identifier} (or Part of ${identifier}), so merging it does not move the issue to a finished status.`;
  return [
    'Implement this plan now. Follow its steps in order, then finish the work in these steps:',
    '',
    '1. Run the project\'s tests and linters, and fix what fails. Before committing, check whether the CodeRabbit CLI is usable: when `command -v coderabbit` succeeds and `coderabbit auth status` reports it is signed in, run `coderabbit review --agent` on the changes and fix its actionable findings locally. Do not install or sign in to it, and skip this step without asking when it is absent or not signed in.',
    open,
    '3. Watch the merge request\'s pipeline until it passes or fails: check every 15 seconds with short sleeps, for at most 20 minutes. Stop watching as soon as it finishes. Fix failures you caused, push, and watch again.',
    `4. Read every unresolved review comment written by ${who} (AI reviewers) on the merge request. Match the configured name or the bot account's username; CodeRabbit can use an instance-specific bot account. Collect every comment from the completed review and fix them in one batch rather than pushing after each comment. For each comment, fix it, or if you disagree, say why in a reply. You may reply to and resolve the threads those AI reviewers started, and only those: do not reply to, resolve or edit anyone else's threads.`,
    `5. After each push, watch the pipeline and every AI reviewer in the same polling loop: check them every 15 seconds with short sleeps, for at most 15 minutes, and handle each one as soon as it finishes rather than waiting for the others first. Stop waiting for a reviewer as soon as its review finishes, its review check completes, or its latest comment says "Review finished", "already reviewed" or that it does not re-review already reviewed commits; handle its new comments at once and do not wait out the rest of the timeout. A reviewer that gives one of those answers has nothing new for this push: stop asking it, treat its threads as done, and go on. If a reviewer says reviews are paused, comment @coderabbitai resume once and keep polling; for an instance bot account use that account's username instead. If one reports a rate limit or usage limit, stop waiting for it and report that in your final message. A reviewer that stays silent gets no request from you: say so in your final message instead of requesting it. Do not post a review command on your own; a reviewer that reviews on push already has it, and repeating the plain review command is a no-op when there are no new commits. If I ask for a re-review, use the reviewer's full-review command, which re-reads every commit: for CodeRabbit that is @coderabbitai full review, and when its comments come from an instance bot account, that account's username instead. Never push while a review is still running: a push supersedes the running review and wastes a review. Fix every new comment from that round in one batch, push once, then poll again. Repeat until the pipeline is green and no AI thread is unresolved, at most 5 rounds.`,
    '6. If a comment needs a decision from me, ask me. When I answer, apply it, push, and go back to step 5: close out any new AI comments before you finish. Never finish while an AI comment is unresolved without telling me why.',
    '7. When the pipeline is green and no AI thread is unresolved, read the merge request\'s approval rules and merge status. If any required approval is outstanding, watch the merge request for changes and check again when it changes. Optional approvals never block. Do not offer a merge while a required approval is outstanding.',
    '8. When every required approval is satisfied (zero required approvals counts) and the merge request is mergeable, stop watching and show me one card with "Merge" and "Cancel". Do not merge unless I click Merge; that click authorizes the merge. Cancel leaves the merge request unmerged. If it is not mergeable, report the blocker instead of showing the card. Finish with one message: the merge request link, pipeline status, approval and merge state, a list of the AI comments you fixed, replied to or left for me, and any reviewer that stayed silent.',
  ];
};

/** `provider/model` as the host takes it, or undefined for the host's default. */
export const cleanModel = (value: string | undefined): string | undefined => {
  const text = value?.trim();
  return text && /^[^\s/]+\/\S+$/.test(text) ? text : undefined;
};

export const cleanAgent = (value: string | undefined, fallback = 'build'): string => {
  const text = value?.trim();
  return text && /^[A-Za-z0-9._-]{1,64}$/.test(text) ? text : fallback;
};

/** An OpenCode model variant id such as low, medium, high, xhigh or max. */
export const cleanVariant = (value: string | undefined): string | undefined => {
  const text = value?.trim().toLowerCase();
  return text && /^[a-z0-9][a-z0-9._-]{0,31}$/.test(text) ? text : undefined;
};

/**
 * The agent, model and effort a plan or build session starts with: the folder's own choice, else the one set for
 * every folder, else `plan` or `build` on the host's default model and effort. A one-off override from the click
 * wins over both.
 */
export const sessionChoice = (
  role: 'plan' | 'build',
  folder: { planAgent?: string; planModel?: string; planEffort?: string; buildAgent?: string; buildModel?: string; buildEffort?: string } | undefined,
  defaults: AgentDefaults | undefined,
  override: { agent?: unknown; model?: unknown; variant?: unknown } = {},
): { agent: string; model?: string; variant?: string } => {
  const agentKey = role === 'plan' ? 'planAgent' : 'buildAgent';
  const modelKey = role === 'plan' ? 'planModel' : 'buildModel';
  const effortKey = role === 'plan' ? 'planEffort' : 'buildEffort';
  const text = (value: unknown) => (typeof value === 'string' ? value : undefined);
  // The first value that is usable wins, so a bad folder value falls back to the one for every folder.
  const agent = [override.agent, folder?.[agentKey], defaults?.[agentKey]].map((v) => text(v)?.trim()).find((v) => v && cleanAgent(v, '') === v) ?? role;
  const model = [override.model, folder?.[modelKey], defaults?.[modelKey]].map((v) => cleanModel(text(v))).find(Boolean);
  const variant = [override.variant, folder?.[effortKey], defaults?.[effortKey]].map((v) => cleanVariant(text(v))).find(Boolean);
  return { agent, ...(model ? { model } : {}), ...(variant ? { variant } : {}) };
};

/**
 * What the build does after the code: the folder's own mode, else the one for every folder, else off; and the AI
 * reviewers the same way (empty means CodeRabbit).
 */
export const reviewChoice = (
  folder: { reviewMode?: ReviewMode; aiReviewers?: string } | undefined,
  defaults: AgentDefaults | undefined,
): { mode: ReviewMode; reviewers: string } => ({
  mode: folder?.reviewMode ?? defaults?.reviewMode ?? 'off',
  reviewers: folder?.aiReviewers?.trim() || defaults?.aiReviewers?.trim() || '',
});

export type PlanPromptInput = {
  identifier: string;
  issueTitle?: string | null;
  branch: string | null;
  directory: string;
  /** What the dashboard shows an agent about the issue: status, description, latest comments and related plans. */
  context: string;
  /** Confirmed and possible repository scope, confirmed by the user where possible. */
  repositories?: { name: string; confirmed: boolean }[];
  /** The team's estimate scale, as `scaleText` writes it. Without it the plan gives no estimate block. */
  scale?: string | null;
  /** The plan runs as a lead's child session: its questions go to the lead in its reply, not to the user in a form. */
  child?: boolean;
};

/**
 * How the plan ends with its estimate and any split-out issues, as one fenced JSON block the Linear+ extension reads.
 * The extension writes them to Linear when the plan finishes; the agent does not.
 */
const extrasLines = (identifier: string, scale: string | null | undefined): string[] => {
  const text = scale?.replace(/\s+/g, ' ').trim().slice(0, 400);
  if (!text) return [];
  return [
    `Size the work. ${text} Size by the effort for a coding agent like you (reading, changing and testing the code, and the review rounds), not by a person's days. Give one estimate for ${identifier} as planned, and one for each split-out issue.`,
    '',
    `If part of the work needs a separate issue, leave it out of the parent plan and list it instead. Choose its relationship: child when the parent's acceptance criteria require it, including repository-specific implementation; blocks or blockedBy for a dependency outside the parent's own delivery; related only for independent follow-up work. Give every work item one target repository and its own acceptance criteria. Do not create issues or change estimates yourself: Linear+ shows the proposals for review and creates them only when the user clicks Create Work Items. Most plans split nothing.`,
    '',
    `Put this block after the plan, once, with valid JSON (an empty list when nothing is split out):`,
    '```' + EXTRAS_FENCE,
    '{"estimate": 3, "issues": [{"title": "Short title", "description": "What it is and why, in markdown", "relationship": "child", "repository": "gitlab.com/group/repository", "acceptance": "What must be true when this child is done", "estimate": 2}]}',
    '```',
    '',
  ];
};

/** Evidence Linear+ uses to choose a workflow, a single build, or lead sessions. */
const workflowLines = (): string[] => [
  'Assess how the build should run. A workflow fits only at least 3 similar, independent, bounded units that can run in this checkout and each return a clear result. Independent means no unit needs another unit\'s uncommitted output. Similar means the same kind of task and result, not merely several unrelated child issues. A large issue, a strict sequence, or a multi-repository migration alone does not fit.',
  'Set multiRepo when the work needs another repository, and sameFolder false when any unit needs another checkout or permission boundary. Linear+ applies the rule: multi-repository or cross-folder work uses lead sessions; fewer than 3 suitable units, dependent units, or dissimilar units use a single build.',
  'Put this evidence block after the plan and any linear-plan block, once, with valid JSON. Name the candidate units, or use an empty list when there are none:',
  '```' + WORKFLOW_FENCE,
  '{"units":["First bounded unit","Second bounded unit","Third bounded unit"],"independent":true,"similar":true,"sameFolder":true,"multiRepo":false,"reason":"Why this execution shape fits"}',
  '```',
  '',
];

/** The first message of a plan session: plan only, in the issue's worktree, and stop for review. */
export const planPrompt = (input: PlanPromptInput): string => {
  const context = input.context.trim().slice(0, 20_000);
  return [
    `Plan the work for Linear issue ${input.identifier}${input.issueTitle ? ` (${input.issueTitle.replace(/\s+/g, ' ').trim().slice(0, 160)})` : ''}. Do not change any files yet.`,
    '',
    `Work in ${input.directory}${input.branch ? `, on branch ${input.branch}` : ''}.`,
    '',
    'The issue:',
    '---',
    context || `${input.identifier}`,
    '---',
    '',
    'Read the code you need, then write a plan: what to change and where, in order, how to test it, and the risks.',
    'Begin the plan with a "Target repository:" line naming the repository the plan changes as `host/group/repository`; a plan that changes several repositories names each on its own line. Use the confirmed repository from the repository scope when there is one.',
    '',
    ...(input.repositories?.length ? [
      'Give every split-out work item its own target repository in the linear-plan block too.',
      '',
    ] : []),
    ...(input.repositories?.length ? [
      `Repository scope: ${input.repositories.map((repo) => `${repo.name} (${repo.confirmed ? 'confirmed' : 'possible'})`).join(', ')}.`,
      'Write one coordinating plan for this scope. For every repository, name the target directory or files, the exact changes, execution order and dependencies, validation and rollback, and whether an MR is expected. Keep shared coordination and cross-repository checks separate from the repository sections.',
      'Possible repositories are leads, not settled scope. Ask the user to confirm or reject every possible repository that affects the plan before finishing. Do not assume Linear+ will start builds in the other repositories; name any separate issues the work needs.',
      '',
    ] : []),
    'For every sub-issue, blocking issue, related issue, or other issue the plan depends on, include its Linear identifier. If its work belongs to another repository, name that repository too. Linear+ verifies repositories linked from those issues and records them in the written plan and build handoff.',
    '',
    input.child
      ? 'Interview the user before writing the plan whenever a meaningful choice is not fully settled by the issue or code. Ask about architecture, behavior, rollout, security and external setup choices, even when you have a recommendation. Present the recommendation with the question, but never treat it as the user\'s answer. Write one question or a small related set as a normal message (question tools reach nobody here), then wait for the answer to come back as a message before continuing. When the interview is done, write the complete plan as a normal message.'
      : 'Interview me before writing the plan whenever a meaningful choice is not fully settled by the issue or code. Ask about architecture, behavior, rollout, security and external setup choices, even when you have a recommendation. Present the recommendation with the question, but never treat it as my answer. Ask one question or a small related set at a time, then wait for my answer before continuing. When the interview is done, write the complete plan as a normal message.',
    '',
    ...extrasLines(input.identifier, input.scale),
    ...workflowLines(),
    'This session only plans. A separate build session, started from the Linear+ extension, will build the plan. So the plan must be your last message, with no question card or form left open, and you must not end with a "go", "build it" or "switch agent" card or offer to build. Do not ask which agent to use. "Open decisions" is only for a genuine unknown that remains after the interview, not for a choice you could have asked about. Never leave a recommendation there as though the user had accepted it. Each genuine unknown needs your recommendation and why it cannot be settled now. If your draft contains an unasked choice under "Open decisions", stop and ask about it instead of sending the plan.',
    '',
    'End that final message with this block, exactly, so the Linear card with the Start build button appears under the plan (it is only a display, not a question):',
    '```openui-lang',
    'root = Stack([card])',
    `card = LinearIssue("${input.identifier}")`,
    '```',
  ].join('\n');
};

/** The agent, model and effort a lead gives one of its child sessions. */
export type ChildChoice = { agent: string; model?: string; variant?: string };

/** The `session.create` call a lead makes for a child, with the child's prompt between two marker lines. */
const childCall = (directory: string, title: string, choice: ChildChoice, marker: string): string[] => [
  'Call the openchamber tool with action session.create and these fields:',
  '- ownWork: true',
  `- directory: ${JSON.stringify(directory)}`,
  `- title: ${JSON.stringify(title)}`,
  `- agent: ${JSON.stringify(choice.agent)}`,
  ...(choice.model ? [`- model: ${JSON.stringify(choice.model)}`] : []),
  ...(choice.variant ? [`- variant: ${JSON.stringify(choice.variant)}`] : []),
  `- prompt: everything between the ${marker} START and ${marker} END lines at the end of this message, word for word, without those two lines`,
];

/** Reuses the empty session Prepare Worktrees made, with the plan agent and model the folder configured. */
const pendingPlanCall = (sessionId: string, choice: ChildChoice): string[] => [
  'Call the openchamber tool with action session.send and these fields:',
  `- sessionId: ${JSON.stringify(sessionId)}`,
  `- agent: ${JSON.stringify(choice.agent)}`,
  ...(choice.model ? [`- model: ${JSON.stringify(choice.model)}`] : []),
  ...(choice.variant ? [`- variant: ${JSON.stringify(choice.variant)}`] : []),
  '- returnResult: true',
  '- prompt: everything between the PLAN PROMPT START and PLAN PROMPT END lines at the end of this message, word for word, without those two lines',
];

const titled = (identifier: string, issueTitle: string | null | undefined) =>
  `${identifier}${issueTitle ? ` (${issueTitle.replace(/\s+/g, ' ').trim().slice(0, 160)})` : ''}`;

/**
 * The first message of a lead session: it hands the plan to a child session on the plan agent and model, relays
 * every question to the user and passes back the answer, then repeats the finished plan as its own reply.
 */
export const leadPlanPrompt = (input: PlanPromptInput & { choice: ChildChoice }): string => {
  const where = `${input.directory}${input.branch ? `, on branch ${input.branch}` : ''}`;
  return [
    `You lead the work on Linear issue ${titled(input.identifier, input.issueTitle)} in ${where}. You do not plan or build it yourself: each goes to a session of your own, nested under you, and you check what it hands back.`,
    '',
    'Start the plan session now.',
    ...childCall(input.directory, `${input.identifier} plan`, input.choice, 'PLAN PROMPT'),
    'Then end your turn with one line saying the plan session is running. Do not read the code or write a plan yourself.',
    '',
    'While it plans:',
    '- Its questions come to you. Always ask the user every question, as the plan session wrote it, and wait for the user\'s answer. Never answer a plan question yourself, even when the answer seems obvious from the issue or code. Send the user\'s answer back to the plan session with session.send. Keep relaying questions and answers until the plan session has no more questions.',
    '- Check the plan it hands back: what to change and where, in order, how to test it, the risks, and whether the interview happened. Send a plan that misses one of these back to it. A meaningful choice under "Open decisions" that was never asked and answered is unfinished: require the question. Its recommendation is not the user\'s answer.',
    '',
    'When the plan is complete, your reply is that plan in full, word for word as the plan session wrote it, with the fenced blocks it ends with (its estimate block and the LinearIssue card). Change nothing and add nothing after the card: the Start build button in Linear+ builds from this reply.',
    '',
    'Do not start the build. When the user clicks Start build, Linear+ sends you the build step.',
    '',
    'PLAN PROMPT START',
    planPrompt({ ...input, child: true }),
    'PLAN PROMPT END',
  ].join('\n');
};

/** What Linear+ sends a lead on Start build: hand the build to a new child session and report its result. */
export const leadBuildPrompt = (input: HandoffPromptInput & { choice: ChildChoice }): string => [
  `The user clicked Start build for ${titled(input.identifier, input.issueTitle)}. Start the build session now, as a new session of your own (not the plan session).`,
  ...childCall(input.directory, `${input.identifier} build`, input.choice, 'BUILD PROMPT'),
  'Then end your turn with one line saying the build session is running.',
  '',
  'While it builds:',
  '- Answer its questions yourself where you can, with session.send. Ask the user only what only the user can settle, such as the commit, push and merge request options it offers, then pass the answer on.',
  '- Check its answer against the plan: what it changed, the tests and checks it ran and what they showed. An answer without that proof, or with work left, goes back to it as unfinished.',
  '',
  'When the build is done, reply to the user with what changed, the tests and what they showed, and the merge request link when there is one.',
  '',
  'BUILD PROMPT START',
  handoffPrompt(input),
  'BUILD PROMPT END',
].join('\n');

/** The Write plans to Linear button: the coordinator collects its run's current plans and writes them, with findings. */
export const syncPlansPrompt = (identifier: string): string => [
  `The user clicked Write plans to Linear for ${identifier}. Do this now for the parent and every child in this run.`,
  '',
  '1. Read each child\'s existing plan session and use its latest finished plan, including any amended plan. Read your dispatched build reports for verified findings and plan adjustments. Do not invent a plan where none is finished.',
  '2. Write the current plan, relevant verified findings, and plan adjustments to the parent and each child issue. Preserve the rest of each description. Replace an existing `## Plan` section instead of appending a duplicate. Put findings and adjustments under clear headings. For a plan over 6,500 characters, use a concise description section and a linked full-plan document with the complete text. If an issue is already current, do not rewrite it.',
  '3. Reply with one line per issue: written, already current, skipped because no finished plan exists, or failed, with the issue link.',
  '',
  'This click authorizes writes to the parent and child Linear issues only. Do not edit code, change issue statuses, start or restart builds, or create merge requests.',
].join('\n');

/** The three levels a coordinator can run: plans only, builds with plans ready, or both. */
export type CoordinatorMode = 'plan' | 'build' | 'auto';

export type CoordinatorChild = {
  identifier: string;
  issueTitle?: string | null;
  /** The parent issue's own work, not a child: its build is step 0 of the run. */
  self?: boolean;
  directory: string;
  branch: string | null;
  dependsOn: string[];
  /** Set when a plan is ready: the coordinator reads it from this session instead of planning. */
  planSessionId?: string | null;
  planSessionTitle?: string | null;
  /** An existing plan session with no finished plan: empty, running, or waiting. Reused, never duplicated. */
  pendingPlanSessionId?: string | null;
  /** The first message for a plan session the coordinator starts, between the plan markers. */
  planPrompt?: string | null;
  /** The build text, with `{{PLAN}}` where the plan goes, between the build markers. */
  buildPrompt?: string | null;
  /** A build that already exists for this child: the coordinator adopts it instead of starting another. */
  buildSessionId?: string | null;
  /** Where that build stands, as the dialog last recorded it. */
  buildState?: string | null;
  /** The agent and model its plan and build sessions start with, from the folder's settings. */
  planChoice?: ChildChoice;
  buildChoice?: ChildChoice;
};

export type CoordinatorInput = {
  parent: { identifier: string; issueTitle?: string | null; directory: string };
  mode: CoordinatorMode;
  /** Children in the order they may start. */
  children: CoordinatorChild[];
};

/** One coordinator instruction: no edits, questions relayed, dependency order, what each level does. */
const coordinatorRules = (mode: CoordinatorMode): string[] => {
  const plan = mode !== 'build';
  const build = mode !== 'plan';
  return [
    'Rules that hold for every child:',
    '- You never plan, build, run commands or edit files yourself. Each child issue goes to its own session, and you check what it hands back.',
    '- Create a child session only with the openchamber tool, action session.create, exactly as written for that child: ownWork true, the directory, title, agent and model, and the prompt between its marker lines. Never start the same child twice.',
    '- When an unfinished plan session is named below, reuse that session with session.send exactly as written. Never leave it beside a second plan session for the same child.',
    '- A child that already has a build session is adopted, never started again: read its state and its last reply, report it, and use session.send when the user asks it to continue.',
    '- A child\'s questions come to you. Ask the user every question exactly as the child wrote it and wait. Never answer a child\'s question yourself, even when the issue or code seems to answer it. Send the user\'s answer back with session.send, and keep relaying until the child has no more questions.',
    '- Check every answer: what changed and where, the tests and checks it ran and what they showed, and anything left. An answer without that proof, or with work left, goes back to the child as unfinished.',
    '- Before starting each build, write the checked plan to the child\'s Linear issue. Check the description first: replace its `## Plan` section if present, otherwise append one, and never append a duplicate. Include related repositories when the plan names other issues. If the plan is over 6,500 characters, use a concise description section and create a linked full-plan document with the complete text. If the same plan is already written, skip the write. Use the Linear tools (`save_issue`, and `save_document` for the full plan). The user authorized this plan write when starting the run.',
    '- If new evidence changes an earlier plan\'s scope, sequence, files, ownership or validation, stop the affected build. Send the evidence to that child\'s existing plan session and ask for the full amended plan. Check it, write it to the issue as above, then resume or start the build with the amended plan. Never treat a material plan change as an informal build deviation.',
    '- A child starts only after the children it depends on are done. On a failure, start none of its dependents: report the failure and wait for the user.',
    plan && build
      ? '- For each child in the order below: start its plan if it has none, relay its questions, check the plan, then start its build from that plan. Finish one child before the next.'
      : plan
        ? '- Start each child\'s plan in the order below, relay its questions, and check the plan. Skip a child whose plan is already ready and say so; do not start a build, even when a plan looks ready.'
        : '- Start each child\'s build in the order below from its ready plan. Do not plan anything.',
    '- If the user later names one child or one step, do exactly that and report, leaving the other children where they are. Anything already started is not started again.',
    '- Keep the run visible: your reply after each step says which child is running, which is done, and what comes next. The user can ask for status at any time; answer with one line per child and its session.',
    '- When the run is done, reply with one line per child: its state, what changed, and the merge request link when there is one.',
  ];
};

/**
 * The first message of a coordinator session: it owns the child issues in their own worktrees, plans and builds
 * as the level says, and reports to the one chat the user talks to.
 */
export const coordinationPrompt = (input: CoordinatorInput): string => {
  const child = (entry: CoordinatorChild): string[] => {
    const lines = [
      `### ${entry.identifier}${entry.self ? ' (the parent issue itself)' : ''}${entry.issueTitle ? `: ${entry.issueTitle.replace(/\s+/g, ' ').trim().slice(0, 160)}` : ''}`,
      `Worktree: ${entry.directory}${entry.branch ? `, branch ${entry.branch}` : ''}.`,
      entry.dependsOn.length ? `Start only after these are done: ${entry.dependsOn.join(', ')}.` : 'Depends on nothing.',
    ];
    const ready = entry.planSessionId?.trim();
    if (input.mode === 'build' && !ready) lines.push('No plan is ready for this child; leave it out of this run and say so in your report.');
    if (ready) lines.push(`Its plan is ready in session ${ready}. Read it with session.messages, sessionId ${ready}, lastAssistant true. Do not plan it again.`);
    if (input.mode !== 'build' && !ready && entry.planPrompt?.trim()) {
      const pending = entry.pendingPlanSessionId?.trim();
      if (pending) {
        lines.push(
          '',
          `Its plan session ${pending} already exists in this worktree but has no finished plan. Do not create another plan session. Read its state with session.status and its messages with session.messages, sessionId ${pending}. If it is busy, wait for its answer. If it is waiting for an answer, relay its question. If it already holds a finished plan, use that plan and skip the send.`,
          'If it is idle without a finished plan, start or continue the plan in that same session:',
          ...pendingPlanCall(pending, entry.planChoice ?? { agent: 'plan' }),
          '', 'PLAN PROMPT START', entry.planPrompt.trim(), 'PLAN PROMPT END',
        );
      } else {
        lines.push('', 'Start its plan session:', ...childCall(entry.directory, `${entry.identifier} plan`, entry.planChoice ?? { agent: 'plan' }, 'PLAN PROMPT'), '', 'PLAN PROMPT START', entry.planPrompt.trim(), 'PLAN PROMPT END');
      }
    }
    const existingBuild = entry.buildSessionId?.trim();
    if (existingBuild) {
      lines.push('', `Its build already exists in session ${existingBuild}${entry.buildState ? ` (${entry.buildState})` : ''}. Adopt it: do not start another. Read its state with session.status and its last reply with session.messages, sessionId ${existingBuild}, lastAssistant true, then report it. You are messaged automatically when it finishes a turn. Continue it with session.send and returnResult true, so its next answer comes back to you, only when the user asks.`);
    }
    if (entry.self && !existingBuild && entry.buildPrompt?.trim()) {
      lines.push('', `Before starting its build, look for a session titled \`${entry.identifier} build\` in its directory with session.list. If one exists, adopt it instead of creating another.`);
    }
    if (input.mode !== 'plan' && !existingBuild && entry.buildPrompt?.trim()) {
      lines.push('', 'Start its build session once its plan is ready:', ...childCall(entry.directory, `${entry.identifier} build`, entry.buildChoice ?? { agent: 'build' }, 'BUILD PROMPT'), '', 'Wherever the build text says {{PLAN}}, put the plan in full, word for word, as it was handed to you. Do not shorten it.', '', 'BUILD PROMPT START', entry.buildPrompt.trim(), 'BUILD PROMPT END');
    }
    return lines;
  };
  return [
    `You coordinate the child work of Linear issue ${titled(input.parent.identifier, input.parent.issueTitle)} in ${input.parent.directory}. The user talks to you for all of it.`,
    '',
    ...coordinatorRules(input.mode),
    '',
    'Child order:',
    ...input.children.map((entry) => `- ${entry.identifier}${entry.dependsOn.length ? ` after ${entry.dependsOn.join(', ')}` : ''}`),
    '',
    ...input.children.flatMap((entry) => [...child(entry), '']),
  ].join('\n');
};

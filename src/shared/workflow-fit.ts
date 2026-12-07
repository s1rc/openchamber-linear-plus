// Whether a finished plan fits an OpenChamber workflow. The agent supplies evidence; Linear+ applies the rule.
// Workflow agents inherit the proposing session's folder, so cross-repository execution stays with lead sessions.

export const WORKFLOW_FENCE = 'linear-workflow';

export type WorkflowRecommendation = 'workflow' | 'single' | 'lead';
export type WorkflowAssessment = {
  recommendation: WorkflowRecommendation;
  reason: string;
  units: string[];
};

type WorkflowEvidence = {
  units: string[];
  independent: boolean;
  similar: boolean;
  sameFolder: boolean;
  multiRepo: boolean;
  reason: string;
};

const BLOCK = new RegExp('```' + WORKFLOW_FENCE + '[^\\n]*\\n([\\s\\S]*?)```', 'g');

const oneLine = (value: unknown, max: number): string =>
  typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : '';

const defaultReason = (recommendation: WorkflowRecommendation): string => {
  if (recommendation === 'workflow') return 'The plan has at least three similar, independent units in one checkout.';
  if (recommendation === 'lead') return 'The work crosses repository or permission boundaries, so separate lead sessions fit better.';
  return 'The work is too small, sequential, or varied to benefit from a workflow.';
};

/** Applies the execution constraints to the agent's evidence instead of trusting a workflow yes/no answer. */
export const assessWorkflow = (evidence: WorkflowEvidence): WorkflowAssessment => {
  const recommendation: WorkflowRecommendation = evidence.multiRepo || !evidence.sameFolder
    ? 'lead'
    : evidence.units.length >= 3 && evidence.independent && evidence.similar
      ? 'workflow'
      : 'single';
  return { recommendation, reason: evidence.reason || defaultReason(recommendation), units: evidence.units };
};

/** The last workflow assessment block in a plan. Invalid JSON or shapes mean no assessment. */
export const parseWorkflowAssessment = (text: string): WorkflowAssessment | null => {
  const body = [...text.matchAll(BLOCK)].at(-1)?.[1];
  if (body === undefined) return null;
  let raw: unknown;
  try {
    raw = JSON.parse(body.trim());
  } catch {
    return null;
  }
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return null;
  const record = raw as Record<string, unknown>;
  const units = (Array.isArray(record.units) ? record.units : [])
    .map((unit) => oneLine(unit, 180))
    .filter(Boolean)
    .slice(0, 12);
  return assessWorkflow({
    units,
    independent: record.independent === true,
    similar: record.similar === true,
    sameFolder: record.sameFolder === true,
    multiRepo: record.multiRepo === true,
    reason: oneLine(record.reason, 300),
  });
};

/** Validates an assessment sent by the service to a frame. */
export const isWorkflowAssessment = (value: unknown): value is WorkflowAssessment => {
  if (typeof value !== 'object' || value === null) return false;
  const row = value as Record<string, unknown>;
  return (row.recommendation === 'workflow' || row.recommendation === 'single' || row.recommendation === 'lead')
    && typeof row.reason === 'string'
    && Array.isArray(row.units)
    && row.units.every((unit) => typeof unit === 'string');
};

/** Removes the machine-readable assessment before a plan is written or handed to a build. */
export const withoutWorkflowAssessment = (text: string): string => text.replace(BLOCK, '').replace(/\n{3,}/g, '\n\n').trim();

export const workflowLabel = (assessment: WorkflowAssessment): string =>
  assessment.recommendation === 'workflow' ? 'Workflow recommended' : assessment.recommendation === 'lead' ? 'Lead sessions recommended' : 'Single build recommended';

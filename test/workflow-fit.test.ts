import { describe, expect, test } from 'bun:test';
import { assessWorkflow, isWorkflowAssessment, parseWorkflowAssessment, withoutWorkflowAssessment, workflowLabel } from '../src/shared/workflow-fit.ts';

const evidence = {
  units: ['Update web dates', 'Update mobile dates', 'Add shared regression fixtures'],
  independent: true,
  similar: true,
  sameFolder: true,
  multiRepo: false,
  reason: 'Three bounded display changes can be checked independently.',
};

const block = (value: unknown) => `## Plan\n\n1. Do the work\n\n\`\`\`linear-workflow\n${JSON.stringify(value)}\n\`\`\`\n\n\`\`\`openui-lang\ncard\`\`\``;

describe('workflow fit', () => {
  test('at least three similar independent units in one checkout fit a workflow', () => {
    const assessment = assessWorkflow(evidence);
    expect(assessment.recommendation).toBe('workflow');
    expect(assessment.units).toHaveLength(3);
    expect(workflowLabel(assessment)).toBe('Workflow recommended');
    expect(isWorkflowAssessment(assessment)).toBe(true);
  });

  test('multi-repository or cross-folder work uses lead sessions even with independent units', () => {
    expect(assessWorkflow({ ...evidence, multiRepo: true }).recommendation).toBe('lead');
    expect(assessWorkflow({ ...evidence, sameFolder: false }).recommendation).toBe('lead');
    expect(workflowLabel(assessWorkflow({ ...evidence, multiRepo: true }))).toBe('Lead sessions recommended');
  });

  test('small, dependent, or dissimilar work stays a single build', () => {
    expect(assessWorkflow({ ...evidence, units: evidence.units.slice(0, 2) }).recommendation).toBe('single');
    expect(assessWorkflow({ ...evidence, independent: false }).recommendation).toBe('single');
    expect(assessWorkflow({ ...evidence, similar: false }).recommendation).toBe('single');
  });

  test('parses the last evidence block, bounds it, and removes it from the plan', () => {
    const plan = block(evidence);
    expect(parseWorkflowAssessment(plan)).toMatchObject({ recommendation: 'workflow', reason: evidence.reason });
    expect(withoutWorkflowAssessment(plan)).not.toContain('linear-workflow');
    expect(withoutWorkflowAssessment(plan)).toContain('## Plan');
    expect(parseWorkflowAssessment('```linear-workflow\nnope\n```')).toBeNull();
    expect(parseWorkflowAssessment('no assessment')).toBeNull();
  });

  test('a false workflow claim in the reason cannot override the evidence rule', () => {
    const assessment = parseWorkflowAssessment(block({ ...evidence, units: ['One'], reason: 'Use a workflow anyway' }));
    expect(assessment?.recommendation).toBe('single');
    expect(assessment?.reason).toBe('Use a workflow anyway');
  });
});

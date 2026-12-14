import { describe, expect, test } from 'bun:test';
import { labelsChange } from '../src/shared/bulk.ts';
import type { IssueRow, Label } from '../src/shared/types.ts';

const label = (id: string): Label => ({ id, name: id.toUpperCase(), color: '#fff' });
const issue = (labels: Label[]): IssueRow => ({ labels: { nodes: labels } } as IssueRow);

describe('bulk label changes', () => {
  test('adds only new ids and keeps existing labels without duplicating them', () => {
    const change = labelsChange(issue([label('a'), label('b')]), [label('b'), label('c')], 'add');
    expect(change.input).toEqual({ addedLabelIds: ['b', 'c'] });
    expect(change.patch.labels?.nodes.map((item) => item.id)).toEqual(['a', 'b', 'c']);
  });

  test('removes ids from the input and the optimistic label list', () => {
    const change = labelsChange(issue([label('a'), label('b')]), [label('a')], 'remove');
    expect(change.input).toEqual({ removedLabelIds: ['a'] });
    expect(change.patch.labels?.nodes.map((item) => item.id)).toEqual(['b']);
  });
});

import { describe, expect, test } from 'bun:test';
import { unresolvedBlockers } from '../src/shared/blockers.ts';
import type { IssueDetail, RelatedIssue } from '../src/shared/types.ts';

const related = (identifier: string, type: string): RelatedIssue => ({
  id: identifier.toLowerCase(), identifier, title: `${identifier} title`, url: `https://linear.app/acme/issue/${identifier}`,
  state: { id: type, name: type, type, color: '', position: 0 } as RelatedIssue['state'],
});

const issue = (relations: { type: string; issue: RelatedIssue }[]): Pick<IssueDetail, 'inverseRelations'> => ({
  inverseRelations: { nodes: relations.map((relation, index) => ({ id: String(index), ...relation })) },
});

describe('unresolved blockers', () => {
  test('keeps only unfinished issues that block the start', () => {
    const result = unresolvedBlockers(issue([
      { type: 'blocks', issue: related('INF-1', 'started') },
      { type: 'blocks', issue: related('INF-2', 'backlog') },
      { type: 'blocks', issue: related('INF-3', 'completed') },
      { type: 'blocks', issue: related('INF-4', 'canceled') },
      { type: 'blocks', issue: related('INF-5', 'duplicate') },
      { type: 'related', issue: related('INF-6', 'started') },
    ]));
    expect(result.map((blocker) => blocker.identifier)).toEqual(['INF-1', 'INF-2']);
  });

  test('names the child a blocker applies to in a coordinated run', () => {
    const result = unresolvedBlockers(issue([{ type: 'blocks', issue: related('INF-1', 'started') }]), 'NIL-900');
    expect(result[0]).toMatchObject({ identifier: 'INF-1', blockedIdentifier: 'NIL-900' });
  });
});

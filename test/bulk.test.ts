import { describe, expect, test } from 'bun:test';
import { issueCopyText, labelsChange, linkedPullRequestUrls, matchesChange } from '../src/shared/bulk.ts';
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

  test('checks a property choice against the issue\'s current value', () => {
    const current = {
      ...issue([]), state: { id: 's1' }, priority: 2, assignee: null, dueDate: null,
      project: { id: 'p1' }, projectMilestone: { id: 'm1' }, estimate: 5, cycle: { id: 'c1' },
    } as IssueRow;
    expect(matchesChange(current, { input: { stateId: 's1' }, patch: {} })).toBe(true);
    expect(matchesChange(current, { input: { stateId: 's2' }, patch: {} })).toBe(false);
    expect(matchesChange(current, { input: { priority: 2 }, patch: {} })).toBe(true);
    expect(matchesChange(current, { input: { assigneeId: null }, patch: {} })).toBe(true);
    expect(matchesChange(current, { input: { dueDate: '2026-12-14' }, patch: {} })).toBe(false);
    expect(matchesChange(current, { input: { projectId: 'p1' }, patch: {} })).toBe(true);
    expect(matchesChange(current, { input: { projectMilestoneId: 'm1' }, patch: {} })).toBe(true);
    expect(matchesChange(current, { input: { estimate: 5 }, patch: {} })).toBe(true);
    expect(matchesChange(current, { input: { cycleId: 'c1' }, patch: {} })).toBe(true);
  });
});

describe('bulk copy text', () => {
  const rows = [
    { ...issue([]), identifier: 'ENG-1', title: 'First', url: 'https://linear.app/acme/issue/ENG-1', branchName: 'eng-1-first', attachments: { nodes: [{ url: 'https://github.com/acme/repo/pull/12' }] } },
    { ...issue([]), identifier: 'ENG-2', title: 'Second', url: 'https://linear.app/acme/issue/ENG-2', branchName: 'eng-2-second', attachments: { nodes: [{ url: 'https://gitlab.com/acme/repo/-/merge_requests/34' }, { url: 'https://github.com/acme/repo/pull/12' }] } },
  ] as IssueRow[];

  test('formats IDs, URLs, titles and links one issue per line', () => {
    expect(issueCopyText(rows, 'ids')).toBe('ENG-1\nENG-2');
    expect(issueCopyText(rows, 'urls')).toBe(`${rows[0]!.url}\n${rows[1]!.url}`);
    expect(issueCopyText(rows, 'titles')).toBe('First\nSecond');
    expect(issueCopyText(rows, 'title-links')).toBe('[First](https://linear.app/acme/issue/ENG-1)\n[Second](https://linear.app/acme/issue/ENG-2)');
    expect(issueCopyText(rows, 'markdown')).toBe('[ENG-1: First](https://linear.app/acme/issue/ENG-1)\n[ENG-2: Second](https://linear.app/acme/issue/ENG-2)');
    expect(issueCopyText(rows, 'branches')).toBe('eng-1-first\neng-2-second');
    const special = { ...rows[0]!, title: 'A [test] \\ path' };
    expect(issueCopyText([special], 'title-links')).toBe('[A \\[test\\] \\\\ path](https://linear.app/acme/issue/ENG-1)');
  });

  test('copies unique pull and merge request URLs', () => {
    expect(linkedPullRequestUrls(rows)).toEqual(['https://github.com/acme/repo/pull/12', 'https://gitlab.com/acme/repo/-/merge_requests/34']);
  });
});

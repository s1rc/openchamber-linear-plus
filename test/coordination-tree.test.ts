import { describe, expect, test } from 'bun:test';
import { discoverCoordinationTree } from '../src/shared/coordination-tree.ts';
import type { IssueDetail, IssueRow } from '../src/shared/types.ts';

type IssueOptions = {
  title?: string;
  stateType?: IssueDetail['state']['type'];
  children?: IssueDetail[];
};

const issue = (identifier: string, options: IssueOptions = {}): IssueDetail => ({
  identifier,
  title: options.title ?? `Title ${identifier}`,
  state: { type: options.stateType ?? 'unstarted' },
  children: { nodes: (options.children ?? []) as unknown as IssueRow[] },
}) as unknown as IssueDetail;

const readerFor = (...details: IssueDetail[]) => {
  const available = new Map(details.map((detail) => [detail.identifier, detail]));
  const reads: string[] = [];
  const read = async (identifier: string): Promise<IssueDetail> => {
    reads.push(identifier);
    const detail = available.get(identifier);
    if (!detail) throw new Error(`Missing ${identifier}`);
    return detail;
  };
  return { read, reads };
};

const identifiers = (items: { identifier: string }[]) => items.map((item) => item.identifier);

describe('coordination tree discovery', () => {
  test('direct scope preserves child order and filters finished children only', async () => {
    const grandchild = issue('INF-7');
    const children = [
      issue('INF-1'),
      issue('INF-2', { stateType: 'started' }),
      issue('INF-3', { stateType: 'completed' }),
      issue('INF-4', { stateType: 'canceled' }),
      issue('INF-5', { stateType: 'duplicate' }),
      issue('INF-6', { children: [grandchild] }),
    ];
    const root = issue('ROOT-1', { children });
    const reader = readerFor(...children, grandchild);

    const tree = await discoverCoordinationTree(root, 'direct', reader.read);

    expect(reader.reads).toEqual(['INF-1', 'INF-2', 'INF-6']);
    expect(identifiers(tree.nodes)).toEqual(reader.reads);
    expect(identifiers(tree.issues)).toEqual(['INF-1', 'INF-2', 'INF-6']);
    expect(tree.nodes.every((node) => node.parentId === 'ROOT-1' && node.depth === 1)).toBe(true);
    expect(tree.nodes.find((node) => node.identifier === 'INF-6')?.umbrella).toBe(true);
    expect(tree.byId.get('INF-2')).toBe(tree.nodes[1]);
    expect(tree.byId.has('ROOT-1')).toBe(false);
    expect(tree.notices).toEqual([]);
    expect(tree.complete).toBe(true);
  });

  test('subtree scope selects only unfinished childless leaves in breadth-first order', async () => {
    const nestedLeaf = issue('INF-4', { stateType: 'started' });
    const nestedDone = issue('INF-5', { stateType: 'completed' });
    const umbrella = issue('INF-1', { children: [nestedLeaf, nestedDone] });
    const directLeaf = issue('INF-2');
    const directDone = issue('INF-3', { stateType: 'completed' });
    const root = issue('ROOT-1', { children: [umbrella, directLeaf, directDone] });
    const reader = readerFor(umbrella, directLeaf, directDone, nestedLeaf, nestedDone);

    const tree = await discoverCoordinationTree(root, 'subtree', reader.read);

    expect(identifiers(tree.nodes)).toEqual(['INF-1', 'INF-2', 'INF-3', 'INF-4', 'INF-5']);
    expect(identifiers(tree.issues)).toEqual(['INF-2', 'INF-4']);
    expect(tree.nodes.map((node) => [node.identifier, node.parentId, node.depth, node.umbrella])).toEqual([
      ['INF-1', 'ROOT-1', 1, true],
      ['INF-2', 'ROOT-1', 1, false],
      ['INF-3', 'ROOT-1', 1, false],
      ['INF-4', 'INF-1', 2, false],
      ['INF-5', 'INF-1', 2, false],
    ]);
    expect(tree.byId.get('INF-4')?.stateType).toBe('started');
    expect(tree.byId.get('INF-4')?.title).toBe('Title INF-4');
  });

  test('completed umbrellas still reveal their unfinished descendants', async () => {
    const leaf = issue('INF-2');
    const doneLeaf = issue('INF-3', { stateType: 'completed' });
    const umbrella = issue('INF-1', { stateType: 'completed', children: [leaf, doneLeaf] });
    const root = issue('ROOT-1', { stateType: 'completed', children: [umbrella] });
    const reader = readerFor(umbrella, leaf, doneLeaf);

    const tree = await discoverCoordinationTree(root, 'subtree', reader.read);

    expect(reader.reads).toEqual(['INF-1', 'INF-2', 'INF-3']);
    expect(identifiers(tree.issues)).toEqual(['INF-2']);
    expect(tree.byId.get('INF-1')).toMatchObject({ umbrella: true, stateType: 'completed' });
  });

  test('cycles and repeated references are neither read nor returned twice', async () => {
    const a = issue('INF-1');
    const b = issue('INF-2');
    const leaf = issue('INF-3');
    a.children.nodes = [b, b] as unknown as IssueRow[];
    b.children.nodes = [a] as unknown as IssueRow[];
    const root = issue('ROOT-1');
    root.children.nodes = [a, a, root, leaf] as unknown as IssueRow[];
    const reader = readerFor(a, b, leaf);

    const tree = await discoverCoordinationTree(root, 'subtree', reader.read);

    expect(reader.reads).toEqual(['INF-1', 'INF-3', 'INF-2']);
    expect(identifiers(tree.nodes)).toEqual(['INF-1', 'INF-3', 'INF-2']);
    expect(identifiers(tree.issues)).toEqual(['INF-3']);
    expect(tree.byId.size).toBe(3);
    expect(tree.notices).toContain('Skipped duplicate or cyclic reference to ROOT-1.');
    expect(tree.notices.filter((notice) => notice.includes('INF-1'))).toHaveLength(2);
    expect(tree.notices).toContain('Skipped duplicate or cyclic reference to INF-2.');
  });

  test('marks Linear child pagination as incomplete instead of hiding it', async () => {
    const child = issue('INF-1');
    const root = issue('ROOT-1', { children: [child] });
    root.children.pageInfo = { hasNextPage: true, endCursor: 'cursor' };
    const reader = readerFor(child);
    const tree = await discoverCoordinationTree(root, 'direct', reader.read);
    expect(tree.complete).toBe(false);
    expect(tree.notices).toContain('ROOT-1 has more children than Linear returned; the available list is incomplete.');
  });

  test('direct scope reads and selects at most 12 open issues with a notice', async () => {
    const children = Array.from({ length: 14 }, (_, index) => issue(`INF-${index + 1}`));
    const root = issue('ROOT-1', { children });
    const reader = readerFor(...children);

    const tree = await discoverCoordinationTree(root, 'direct', reader.read);

    expect(reader.reads).toHaveLength(12);
    expect(tree.nodes).toHaveLength(12);
    expect(tree.issues).toHaveLength(12);
    expect(identifiers(tree.issues)).toEqual(identifiers(children).slice(0, 12));
    expect(tree.notices).toContain('Issue cap reached at 12; skipped 2 additional open direct children.');
  });

  test('subtree scope stops at 50 scheduled nodes and reports both caps', async () => {
    const children = Array.from({ length: 55 }, (_, index) => issue(`INF-${index + 1}`));
    const root = issue('ROOT-1', { children });
    const reader = readerFor(...children);

    const tree = await discoverCoordinationTree(root, 'subtree', reader.read);

    expect(reader.reads).toHaveLength(50);
    expect(tree.nodes).toHaveLength(50);
    expect(tree.issues).toHaveLength(12);
    expect(tree.notices).toContain('Node cap reached at 50 nodes; remaining descendants were not read.');
    expect(tree.notices).toContain('Issue cap reached at 12; skipped 38 additional open leaves.');
  });

  test('subtree scope includes depth 8 but does not schedule deeper descendants', async () => {
    const descendants = Array.from({ length: 9 }, (_, index) => issue(`INF-${index + 1}`));
    for (let index = 0; index < descendants.length - 1; index += 1) {
      descendants[index]!.children.nodes = [descendants[index + 1]!] as unknown as IssueRow[];
    }
    const root = issue('ROOT-1', { children: [descendants[0]!] });
    const reader = readerFor(...descendants);

    const tree = await discoverCoordinationTree(root, 'subtree', reader.read);

    expect(reader.reads).toEqual(identifiers(descendants).slice(0, 8));
    expect(tree.nodes).toHaveLength(8);
    expect(tree.nodes.at(-1)).toMatchObject({ identifier: 'INF-8', parentId: 'INF-7', depth: 8, umbrella: true });
    expect(tree.byId.has('INF-9')).toBe(false);
    expect(tree.notices).toContain('Depth cap reached at depth 8; deeper descendants were not read.');
  });

  test('individual read failures do not stop sibling or descendant discovery', async () => {
    const nested = issue('INF-4');
    const missingNested = issue('INF-3');
    const umbrella = issue('INF-1', { children: [missingNested, nested] });
    const directLeaf = issue('INF-2');
    const missingDirect = issue('INF-5');
    const root = issue('ROOT-1', { children: [missingDirect, umbrella, directLeaf] });
    const reader = readerFor(umbrella, directLeaf, nested);

    const tree = await discoverCoordinationTree(root, 'subtree', reader.read);

    expect(reader.reads).toEqual(['INF-5', 'INF-1', 'INF-2', 'INF-3', 'INF-4']);
    expect(identifiers(tree.nodes)).toEqual(['INF-1', 'INF-2', 'INF-4']);
    expect(identifiers(tree.issues)).toEqual(['INF-2', 'INF-4']);
    expect(tree.notices).toContain('Could not read INF-5; skipped it and its descendants.');
    expect(tree.notices).toContain('Could not read INF-3; skipped it and its descendants.');
    expect(tree.complete).toBe(false);
  });
});

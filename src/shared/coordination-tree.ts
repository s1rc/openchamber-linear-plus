import type { IssueDetail } from './types.ts';

export type CoordinationScope = 'direct' | 'subtree';

export type CoordinationTreeNode = {
  identifier: string;
  title: string;
  parentId: string | null;
  depth: number;
  umbrella: boolean;
  stateType: string;
};

export type CoordinationTree = {
  nodes: CoordinationTreeNode[];
  issues: IssueDetail[];
  byId: ReadonlyMap<string, CoordinationTreeNode>;
  notices: string[];
  /** False when a refresh must not replace saved progress because discovery was partial. */
  complete: boolean;
};

type PendingNode = {
  identifier: string;
  parentId: string;
  depth: number;
};

type ReadResult = {
  pending: PendingNode;
  detail: IssueDetail | null;
};

const ISSUE_CAP = 12;
const NODE_CAP = 50;
const DEPTH_CAP = 8;
const FINISHED_STATES = new Set(['completed', 'canceled', 'duplicate']);

const readSiblings = async (
  pending: PendingNode[],
  read: (identifier: string) => Promise<IssueDetail>,
): Promise<ReadResult[]> => Promise.all(pending.map(async (item): Promise<ReadResult> => {
  try {
    return { pending: item, detail: await read(item.identifier) };
  } catch {
    return { pending: item, detail: null };
  }
}));

/**
 * Reads the direct children or full descendants available to Coordinate Builds.
 * The root supplies the first references but is never read or returned as a node.
 */
export const discoverCoordinationTree = async (
  root: IssueDetail,
  scope: CoordinationScope,
  read: (identifier: string) => Promise<IssueDetail>,
): Promise<CoordinationTree> => {
  const nodes: CoordinationTreeNode[] = [];
  const issues: IssueDetail[] = [];
  const byId = new Map<string, CoordinationTreeNode>();
  const notices: string[] = [];
  const visited = new Set([root.identifier]);
  let skippedIssues = 0;
  let scheduled = 0;
  let nodeCapNoted = false;
  let depthCapNoted = false;
  if (root.children.pageInfo?.hasNextPage) notices.push(`${root.identifier} has more children than Linear returned; the available list is incomplete.`);

  const selectIssue = (detail: IssueDetail, umbrella: boolean) => {
    if ((scope === 'subtree' && umbrella) || FINISHED_STATES.has(detail.state.type)) return;
    if (issues.length < ISSUE_CAP) issues.push(detail);
    else skippedIssues += 1;
  };

  const scheduleChildren = (
    detail: IssueDetail,
    parentId: string,
    depth: number,
    destination: PendingNode[],
    limited: boolean,
  ) => {
    for (const child of detail.children.nodes) {
      if (visited.has(child.identifier)) {
        notices.push(`Skipped duplicate or cyclic reference to ${child.identifier}.`);
        continue;
      }
      if (limited && depth + 1 > DEPTH_CAP) {
        depthCapNoted = true;
        continue;
      }
      if (limited && scheduled >= NODE_CAP) {
        nodeCapNoted = true;
        continue;
      }
      visited.add(child.identifier);
      scheduled += 1;
      destination.push({ identifier: child.identifier, parentId, depth: depth + 1 });
    }
  };

  const record = ({ pending, detail }: ReadResult) => {
    if (!detail) {
      notices.push(`Could not read ${pending.identifier}; skipped it${scope === 'subtree' ? ' and its descendants' : ''}.`);
      return;
    }
    const umbrella = detail.children.nodes.length > 0;
    if (detail.children.pageInfo?.hasNextPage) notices.push(`${detail.identifier} has more children than Linear returned; its descendant list is incomplete.`);
    const node: CoordinationTreeNode = {
      identifier: detail.identifier,
      title: detail.title,
      parentId: pending.parentId,
      depth: pending.depth,
      umbrella,
      stateType: detail.state.type,
    };
    nodes.push(node);
    byId.set(node.identifier, node);
    selectIssue(detail, umbrella);
  };

  if (scope === 'direct') {
    const open = root.children.nodes.filter((child) => !FINISHED_STATES.has(child.state.type));
    skippedIssues = Math.max(0, open.length - ISSUE_CAP);
    const direct = open.slice(0, ISSUE_CAP).map((child) => ({ identifier: child.identifier, parentId: root.identifier, depth: 1 }));
    const results = await readSiblings(direct, read);
    for (const result of results) record(result);
  } else {
    const direct: PendingNode[] = [];
    scheduleChildren(root, root.identifier, 0, direct, true);
    let frontier = direct;
    while (frontier.length > 0) {
      const results = await readSiblings(frontier, read);
      const next: PendingNode[] = [];
      for (const result of results) {
        record(result);
        if (result.detail) {
          scheduleChildren(result.detail, result.pending.identifier, result.pending.depth, next, true);
        }
      }
      frontier = next;
    }
  }

  if (nodeCapNoted) notices.push(`Node cap reached at ${NODE_CAP} nodes; remaining descendants were not read.`);
  if (depthCapNoted) notices.push(`Depth cap reached at depth ${DEPTH_CAP}; deeper descendants were not read.`);
  if (skippedIssues > 0) {
    const kind = scope === 'direct' ? 'open direct children' : 'open leaves';
    notices.push(`Issue cap reached at ${ISSUE_CAP}; skipped ${skippedIssues} additional ${kind}.`);
  }

  return { nodes, issues, byId, notices, complete: notices.length === 0 };
};

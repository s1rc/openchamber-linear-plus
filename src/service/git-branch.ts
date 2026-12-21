// Whether a repository has a local branch, even when no worktree has it checked out. A branch left behind by a
// removed worktree makes a new worktree on that name fail, so the frame skips to a free suffix before asking.
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const run = promisify(execFile);

export const localBranchExists = async (directory: string, branch: string): Promise<boolean> => {
  const name = branch.trim().replace(/^refs\/heads\//i, '');
  if (!directory.startsWith('/') || !name) return false;
  try {
    await run('git', ['-C', directory, 'show-ref', '--verify', '--quiet', `refs/heads/${name}`], { timeout: 5_000 });
    return true;
  } catch {
    return false;
  }
};

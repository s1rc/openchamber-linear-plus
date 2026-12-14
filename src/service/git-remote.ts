// Reads a project's git remote for an OpenChamber project whose folder is not open. A frame can only read files
// inside the open folder, and a worktree's `.git` is a pointer, so the service answers this with git itself.
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const run = promisify(execFile);

const git = async (directory: string, args: string[]): Promise<string> => {
  try {
    const { stdout } = await run('git', ['-C', directory, ...args], { timeout: 5_000, maxBuffer: 1 << 20 });
    return String(stdout).trim();
  } catch {
    return '';
  }
};

/** The remote a repository fetches from, preferring `origin`, or null when it has none. */
export const readGitRemote = async (directory: string): Promise<string | null> => {
  const origin = await git(directory, ['config', '--get', 'remote.origin.url']);
  if (origin) return origin;
  const first = (await git(directory, ['remote'])).split('\n').map((line) => line.trim()).filter(Boolean)[0];
  if (!first) return null;
  return (await git(directory, ['config', '--get', `remote.${first}.url`])) || null;
};

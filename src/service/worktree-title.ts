// The name OpenChamber shows for a worktree: `branch.<branch>.description` in the repository's git config.
// The sidebar reads it when worktrees are named by their title instead of their branch, and the two
// `openchamber*` keys beside it let a session rename carry into the worktree. The Linear+ service writes all
// three after it starts a session in a worktree, and again when the issue's title changes in Linear.
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import { promisify } from 'node:util';

const run = promisify(execFile);

/** A worktree title is one line; OpenChamber keeps at most this many characters. */
export const TITLE_MAX = 120;

export type TitleReason = 'same' | 'manual' | 'detached' | 'missing' | 'empty' | 'failed';

export type TitleResult =
  | { changed: true; title: string; branch: string }
  | { changed: false; reason: TitleReason; title?: string };

export type TitleInput = {
  identifier: string;
  title: string;
  /** The session the title belongs to: renaming it later renames the worktree too. */
  sessionId?: string | null;
  /** Write even over a title this service did not write, for a click that says to name this worktree. */
  force?: boolean;
};

/** Writes the issue's title onto the worktree checked out at `directory`. */
export type TitleWorktree = (directory: string, input: TitleInput) => Promise<TitleResult>;

/** The line to store: the identifier and the issue title, on one line, no longer than OpenChamber keeps. */
export const titleLine = (identifier: string, title: string): string => {
  const text = `${identifier} ${title}`.replace(/\s+/g, ' ').trim();
  return text.length > TITLE_MAX ? text.slice(0, TITLE_MAX).trimEnd() : text;
};

/**
 * What to do with the title already in the config. A title this service did not write (the marker differs)
 * is one a person set: it is left alone. `mine` is the title written alongside the marker last time.
 */
export const titleAction = (current: string, mine: string, line: string): 'same' | 'write' | 'manual' => {
  if (current && current !== mine) return current === line ? 'same' : 'manual';
  return current === line && mine === line ? 'same' : 'write';
};

const git = async (directory: string, args: string[]): Promise<{ ok: boolean; out: string }> => {
  try {
    const { stdout } = await run('git', ['-C', directory, ...args], { timeout: 5_000, maxBuffer: 1 << 20 });
    return { ok: true, out: String(stdout).trim() };
  } catch {
    return { ok: false, out: '' };
  }
};

const readKey = async (directory: string, key: string): Promise<string> => (await git(directory, ['config', '--get', key])).out;

/** Writes one config key; an empty value removes it, and a key that is already absent is the wanted state. */
const writeKey = async (directory: string, key: string, value: string): Promise<boolean> => {
  if (value) return (await git(directory, ['config', key, value])).ok;
  await git(directory, ['config', '--unset-all', key]);
  return true;
};

export const setWorktreeTitle: TitleWorktree = async (directory, input) => {
  const line = titleLine(input.identifier, input.title);
  if (!line || line === input.identifier) return { changed: false, reason: 'empty' };
  const dir = directory.replace(/\/+$/, '') || '/';
  if (!fs.existsSync(dir)) return { changed: false, reason: 'missing' };
  const head = await git(dir, ['symbolic-ref', '--quiet', '--short', 'HEAD']);
  if (!head.out) return { changed: false, reason: 'detached' };
  const branch = head.out;
  const description = `branch.${branch}.description`;
  const agentTitle = `branch.${branch}.openchamberAgentTitle`;
  const sessionKey = `branch.${branch}.openchamberTitleSession`;
  const mineKey = `branch.${branch}.linearPlusTitle`;
  const current = await readKey(dir, description);
  const mine = await readKey(dir, mineKey);
  const action = input.force ? (current === line && mine === line ? 'same' : 'write') : titleAction(current, mine, line);
  if (action === 'manual') return { changed: false, reason: 'manual', title: current };
  if (action === 'same') return { changed: false, reason: 'same', title: line };
  if (!await writeKey(dir, description, line)) return { changed: false, reason: 'failed' };
  await writeKey(dir, agentTitle, line);
  await writeKey(dir, sessionKey, input.sessionId ? `${input.sessionId} ${line}` : '');
  await writeKey(dir, mineKey, line);
  return { changed: true, title: line, branch };
};

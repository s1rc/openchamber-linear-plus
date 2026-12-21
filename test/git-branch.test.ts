import { afterAll, expect, test } from 'bun:test';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { localBranchExists } from '../src/service/git-branch.ts';

const dir = mkdtempSync(join(tmpdir(), 'linear-plus-branch-'));
const git = (...args: string[]) => execFileSync('git', ['-C', dir, ...args], { stdio: 'ignore' });
git('init', '-q', '-b', 'main');
git('config', 'user.email', 'test@example.com');
git('config', 'user.name', 'Test');
git('commit', '--allow-empty', '-m', 'init', '-q');
git('branch', 'stale-branch');

afterAll(() => { rmSync(dir, { recursive: true, force: true }); });

test('localBranchExists sees a branch even when no worktree has it checked out', async () => {
  expect(await localBranchExists(dir, 'stale-branch')).toBe(true);
  expect(await localBranchExists(dir, 'main')).toBe(true);
  expect(await localBranchExists(dir, 'free-branch')).toBe(false);
  expect(await localBranchExists('relative/path', 'main')).toBe(false);
  expect(await localBranchExists(dir, ' ')).toBe(false);
});

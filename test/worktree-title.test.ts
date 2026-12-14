import { describe, expect, test } from 'bun:test';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { setWorktreeTitle, titleAction, titleLine, TITLE_MAX } from '../src/service/worktree-title.ts';

describe('titleLine', () => {
  test('the identifier and the issue title on one line', () => {
    expect(titleLine('INF-4550', 'Pin the live staging release')).toBe('INF-4550 Pin the live staging release');
  });

  test('whitespace in the title becomes single spaces', () => {
    expect(titleLine('ENG-5', '  Slow\n login  ')).toBe('ENG-5 Slow login');
  });

  test('cut to what OpenChamber keeps, without a trailing space', () => {
    const line = titleLine('ENG-5', 'x'.repeat(500));
    expect(line.length).toBe(TITLE_MAX);
    expect(titleLine('ENG-5', `${'y'.repeat(TITLE_MAX - 7)} z`).endsWith(' ')).toBe(false);
  });

  test('a missing title leaves the identifier, which is not a name', () => {
    expect(titleLine('ENG-5', '   ')).toBe('ENG-5');
  });
});

describe('titleAction', () => {
  test('writes over nothing, and over a title it wrote before', () => {
    expect(titleAction('', '', 'ENG-5 A')).toBe('write');
    expect(titleAction('ENG-5 Old', 'ENG-5 Old', 'ENG-5 New')).toBe('write');
    expect(titleAction('', 'ENG-5 Old', 'ENG-5 New')).toBe('write');
  });

  test('does nothing when the title is already there', () => {
    expect(titleAction('ENG-5 A', 'ENG-5 A', 'ENG-5 A')).toBe('same');
  });

  test('takes a matching title as its own, so a later rename is followed', () => {
    expect(titleAction('ENG-5 A', '', 'ENG-5 A')).toBe('same');
  });

  test('leaves a name a person set alone', () => {
    expect(titleAction('Staging release pin', 'ENG-5 A', 'ENG-5 B')).toBe('manual');
  });
});

const git = (cwd: string, ...args: string[]) => spawnSync('git', ['-C', cwd, ...args], { encoding: 'utf8' });
const gitAvailable = spawnSync('git', ['--version']).status === 0;

describe('setWorktreeTitle', () => {
  test.skipIf(!gitAvailable)('writes the title OpenChamber reads, on a branch name with a slash', async () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'linear-plus-title-'));
    try {
      const repo = path.join(root, 'repo');
      const tree = path.join(root, 'tree');
      fs.mkdirSync(repo);
      expect(git(repo, 'init', '-q').status).toBe(0);
      git(repo, 'config', 'user.email', 'test@example.com');
      git(repo, 'config', 'user.name', 'Test');
      expect(git(repo, 'commit', '-q', '--allow-empty', '-m', 'init').status).toBe(0);
      expect(git(repo, 'worktree', 'add', '-q', '-b', 'matt/eng-5-slow-login', tree).status).toBe(0);

      const first = await setWorktreeTitle(tree, { identifier: 'ENG-5', title: 'Slow login', sessionId: 'ses_1' });
      expect(first).toEqual({ changed: true, title: 'ENG-5 Slow login', branch: 'matt/eng-5-slow-login' });
      expect(git(tree, 'config', '--get', 'branch.matt/eng-5-slow-login.description').stdout.trim()).toBe('ENG-5 Slow login');
      expect(git(tree, 'config', '--get', 'branch.matt/eng-5-slow-login.openchamberTitleSession').stdout.trim()).toBe('ses_1 ENG-5 Slow login');

      const again = await setWorktreeTitle(tree, { identifier: 'ENG-5', title: 'Slow login', sessionId: 'ses_1' });
      expect(again).toEqual({ changed: false, reason: 'same', title: 'ENG-5 Slow login' });

      const renamed = await setWorktreeTitle(tree, { identifier: 'ENG-5', title: 'Faster login' });
      expect(renamed.changed).toBe(true);
      expect(git(tree, 'config', '--get', 'branch.matt/eng-5-slow-login.description').stdout.trim()).toBe('ENG-5 Faster login');

      // A name the plugin did not write is left alone.
      git(tree, 'config', 'branch.matt/eng-5-slow-login.description', 'My own name');
      const kept = await setWorktreeTitle(tree, { identifier: 'ENG-5', title: 'Even faster' });
      expect(kept).toEqual({ changed: false, reason: 'manual', title: 'My own name' });
      expect(git(tree, 'config', '--get', 'branch.matt/eng-5-slow-login.description').stdout.trim()).toBe('My own name');

      // A click that says to name this worktree writes over it.
      const forced = await setWorktreeTitle(tree, { identifier: 'ENG-5', title: 'Even faster', force: true });
      expect(forced.changed).toBe(true);
      expect(git(tree, 'config', '--get', 'branch.matt/eng-5-slow-login.description').stdout.trim()).toBe('ENG-5 Even faster');
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });

  test('a missing folder and a detached head are not named', async () => {
    expect(await setWorktreeTitle(path.join(os.tmpdir(), 'linear-plus-missing-tree'), { identifier: 'ENG-5', title: 'Slow login' }))
      .toEqual({ changed: false, reason: 'missing' });
  });
});

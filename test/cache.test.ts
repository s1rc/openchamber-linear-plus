import { describe, expect, test } from 'bun:test';
import { invalidate, load, patchEntries, put } from '../src/shared/cache.ts';

describe('cache', () => {
  test('a fresh value is served without a second fetch', async () => {
    let calls = 0;
    const fetcher = async () => ++calls;
    expect(await load('a', fetcher)).toBe(1);
    expect(await load('a', fetcher)).toBe(1);
    expect(calls).toBe(1);
  });
  test('two readers share one running fetch', async () => {
    let calls = 0;
    const fetcher = () => new Promise<number>((resolve) => setTimeout(() => resolve(++calls), 10));
    const [x, y] = await Promise.all([load('b', fetcher), load('b', fetcher)]);
    expect([x, y, calls]).toEqual([1, 1, 1]);
  });
  test('invalidate makes the next load fetch again', async () => {
    let calls = 0;
    const fetcher = async () => ++calls;
    await load('c:1', fetcher);
    invalidate('c:');
    expect(await load('c:1', fetcher)).toBe(2);
  });
  test('put replaces a value, for optimistic edits', async () => {
    put('d', 'edited');
    expect(await load('d', async () => 'fetched')).toBe('edited');
  });
  test('a read that started before a write does not undo it', async () => {
    let release: (value: string) => void = () => undefined;
    const slow = () => new Promise<string>((resolve) => { release = resolve; });
    const first = load('g', slow);
    put('g', 'edited');
    release('stale');
    expect(await first).toBe('edited');
    // The entry is marked stale, so the next load refetches rather than serving the stale fetch.
    expect(await load('g', async () => 'fresh')).toBe('fresh');
  });

  test('a patch during a read is not undone either, and both keep their rollback', async () => {
    await load('issues:x', async () => ({ issues: [{ id: 'i', priority: 1 }] }));
    invalidate('issues:x');
    let release: (value: { issues: { id: string; priority: number }[] }) => void = () => undefined;
    const slow = () => new Promise<{ issues: { id: string; priority: number }[] }>((resolve) => { release = resolve; });
    const first = load('issues:x', slow);
    const rollback = patchEntries((key, value) => key === 'issues:x' ? { ...(value as { issues: { id: string; priority: number }[] }), issues: [{ id: 'i', priority: 2 }] } : value);
    release({ issues: [{ id: 'i', priority: 1 }] });
    expect(await first).toEqual({ issues: [{ id: 'i', priority: 2 }] });
    rollback();
    expect(await load('issues:x', async () => ({ issues: [{ id: 'i', priority: 3 }] }))).toEqual({ issues: [{ id: 'i', priority: 3 }] });
  });

  test('a failed fetch is not cached as a value', async () => {
    let calls = 0;
    const fetcher = async () => { calls += 1; if (calls === 1) throw new Error('down'); return 'ok'; };
    await expect(load('e', fetcher)).rejects.toThrow('down');
    expect(await load('e', fetcher)).toBe('ok');
  });
});

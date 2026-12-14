// Stale-while-revalidate cache for Linear reads, shared by every component in one frame.
import { useEffect, useState } from 'preact/hooks';

type Entry = {
  /** The latest fetcher a mounted reader gave, so a refresh can reload what is on screen. */
  fetcher?: () => Promise<unknown>;
  value?: unknown;
  error?: unknown;
  at: number;
  promise?: Promise<unknown>;
  listeners: Set<() => void>;
  /** Bumped by every optimistic write, so a fetch that started before one cannot overwrite it. */
  revision: number;
};

const entries = new Map<string, Entry>();
const FRESH_MS = 30_000;

const entryOf = (key: string): Entry => {
  let entry = entries.get(key);
  if (!entry) {
    entry = { at: 0, listeners: new Set(), revision: 0 };
    entries.set(key, entry);
  }
  return entry;
};

const notify = (entry: Entry) => { for (const listener of entry.listeners) listener(); };

/** Loads `key` with `fetcher` unless a fresh value is cached or a load is already running. */
export const load = <T,>(key: string, fetcher: () => Promise<T>, force = false): Promise<T> => {
  const entry = entryOf(key);
  if (entry.promise) return entry.promise as Promise<T>;
  if (!force && entry.value !== undefined && Date.now() - entry.at < FRESH_MS) return Promise.resolve(entry.value as T);
  const startedRevision = entry.revision;
  const promise = fetcher().then(
    (value) => {
      // A write landed while this read ran: keep the written value and reload later. A response that started
      // before the write is older than what the user sees.
      if (entry.revision !== startedRevision) {
        entry.at = 0;
        return entry.value as T;
      }
      entry.value = value;
      entry.error = undefined;
      entry.at = Date.now();
      return value;
    },
    (error: unknown) => { entry.error = error; throw error; },
  ).finally(() => { entry.promise = undefined; notify(entry); });
  entry.promise = promise;
  notify(entry);
  return promise;
};

/** Writes a value into the cache, for optimistic updates. */
export const put = <T,>(key: string, value: T) => {
  const entry = entryOf(key);
  entry.value = value;
  entry.at = Date.now();
  entry.revision += 1;
  notify(entry);
};

/**
 * Rewrites cached values in place, for optimistic updates across every list that holds an issue.
 * `change` returns the value unchanged to leave an entry alone. Returns a function that puts back
 * what was there, for rolling back a write Linear refused.
 */
export const patchEntries = (change: (key: string, value: unknown) => unknown): (() => void) => {
  const saved: [Entry, unknown][] = [];
  for (const [key, entry] of entries) {
    if (entry.value === undefined) continue;
    const next = change(key, entry.value);
    if (next === entry.value) continue;
    saved.push([entry, entry.value]);
    entry.value = next;
    entry.revision += 1;
    notify(entry);
  }
  return () => {
    for (const [entry, value] of saved) {
      entry.value = value;
      entry.revision += 1;
      notify(entry);
    }
  };
};

/** Reloads one key if a mounted view reads it, else marks it stale. */
export const refreshKey = (key: string) => {
  const entry = entries.get(key);
  if (!entry) return;
  entry.at = 0;
  if (entry.listeners.size > 0 && entry.fetcher) void load(key, entry.fetcher, true).catch(() => undefined);
};

/** Marks every key starting with `prefix` stale, and reloads the ones a mounted view is reading. */
export const invalidate = (prefix: string) => {
  for (const [key, entry] of entries) {
    if (!key.startsWith(prefix)) continue;
    entry.at = 0;
    if (entry.listeners.size > 0 && entry.fetcher) void load(key, entry.fetcher, true).catch(() => undefined);
  }
};

export type QueryState<T> = { data: T | undefined; error: unknown; loading: boolean; refresh: () => void };

/** Reads `key` through the cache and re-renders when it changes. A null key loads nothing. */
export const useQuery = <T,>(key: string | null, fetcher: () => Promise<T>): QueryState<T> => {
  const [, setTick] = useState(0);
  useEffect(() => {
    if (!key) return;
    const entry = entryOf(key);
    entry.fetcher = fetcher;
    const listener = () => setTick((n) => n + 1);
    entry.listeners.add(listener);
    void load(key, fetcher).catch(() => undefined);
    return () => { entry.listeners.delete(listener); };
  }, [key]);
  // Coming back to the frame is the moment a list is likely to be stale: another view, another window or Linear
  // itself may have changed it while this one was hidden.
  useEffect(() => {
    if (!key) return undefined;
    const revalidate = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
      const entry = entryOf(key);
      if (Date.now() - entry.at < 15_000 || !entry.fetcher) return;
      void load(key, entry.fetcher, true).catch(() => undefined);
    };
    if (typeof window !== 'undefined') window.addEventListener('focus', revalidate);
    if (typeof document !== 'undefined') document.addEventListener('visibilitychange', revalidate);
    return () => {
      if (typeof window !== 'undefined') window.removeEventListener('focus', revalidate);
      if (typeof document !== 'undefined') document.removeEventListener('visibilitychange', revalidate);
    };
  }, [key]);
  const entry = key ? entries.get(key) : undefined;
  return {
    data: entry?.value as T | undefined,
    error: entry?.error,
    loading: Boolean(entry?.promise) || (key !== null && entry?.value === undefined && entry?.error === undefined),
    refresh: () => { if (key) void load(key, fetcher, true).catch(() => undefined); },
  };
};

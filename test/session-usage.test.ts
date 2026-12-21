import { expect, test } from 'bun:test';
import { contextPercent, tokenTotal, usageDetail, usageSummary } from '../src/shared/session-usage.tsx';

const tokens = {
  prompt: 1_000_000,
  output: 20_000,
  reasoning: 5_000,
  cacheRead: 175_000,
  cacheWrite: 0,
  cacheHitPercent: 42.4,
};

test('usageSummary shows context percent and compact total tokens', () => {
  expect(usageSummary(null)).toBeNull();
  expect(usageSummary({})).toBeNull();
  expect(usageSummary({ context: { tokens: 21_000, limit: 50_000 } })).toBe('Context 42%');
  expect(usageSummary({ context: { tokens: 1_500, limit: null } })).toBe('Context 1.5k');
  expect(usageSummary({ tokens })).toBe('1.2M tokens');
  expect(usageSummary({ context: { tokens: 21_000, limit: 50_000 }, tokens })).toBe('Context 42% · 1.2M tokens');
  expect(contextPercent({ tokens: 0, limit: 0 })).toBeNull();
  expect(tokenTotal(tokens)).toBe(1_200_000);
});

test('usageDetail breaks down the totals and cache hit', () => {
  const detail = usageDetail({ context: { tokens: 21_000, limit: 50_000 }, tokens });
  expect(detail).toContain('Context: 21k / 50k');
  expect(detail).toContain('Tokens: 1.2M total');
  expect(detail).toContain('Prompt 1M, output 20k, reasoning 5k, cache read 175k, cache write 0');
  expect(detail).toContain('Cache hit 42%');
});

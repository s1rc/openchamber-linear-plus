// Compact context and token usage for a session, from OpenChamber's session records.
import type { GuestSessionContext, GuestSessionTokenTotals } from '@openchamber/sdk';

export type SessionUsageData = {
  context?: GuestSessionContext | null;
  tokens?: GuestSessionTokenTotals | null;
};

const compact = (value: number): string => {
  if (value < 1_000) return String(Math.max(0, Math.round(value)));
  if (value < 1_000_000) return `${(value / 1_000).toFixed(1).replace(/\.0$/, '')}k`;
  return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
};

export const tokenTotal = (tokens: GuestSessionTokenTotals): number =>
  tokens.prompt + tokens.output + tokens.reasoning + tokens.cacheRead + tokens.cacheWrite;

export const contextPercent = (context: GuestSessionContext): number | null =>
  context.limit && context.limit > 0 ? Math.round((context.tokens / context.limit) * 100) : null;

/** Short text such as "Context 42% · 1.2M tokens", or null when the session has no usage yet. */
export const usageSummary = (usage: SessionUsageData | null | undefined): string | null => {
  if (!usage) return null;
  const parts: string[] = [];
  if (usage.context) {
    const percent = contextPercent(usage.context);
    parts.push(percent === null ? `Context ${compact(usage.context.tokens)}` : `Context ${percent}%`);
  }
  if (usage.tokens) parts.push(`${compact(tokenTotal(usage.tokens))} tokens`);
  return parts.length ? parts.join(' · ') : null;
};

/** The hover detail behind the summary. */
export const usageDetail = (usage: SessionUsageData | null | undefined): string => {
  if (!usage) return '';
  const lines: string[] = [];
  if (usage.context) {
    const limit = usage.context.limit ? ` / ${compact(usage.context.limit)}` : '';
    lines.push(`Context: ${compact(usage.context.tokens)}${limit}`);
  }
  if (usage.tokens) {
    lines.push(`Tokens: ${compact(tokenTotal(usage.tokens))} total`);
    lines.push(`Prompt ${compact(usage.tokens.prompt)}, output ${compact(usage.tokens.output)}, reasoning ${compact(usage.tokens.reasoning)}, cache read ${compact(usage.tokens.cacheRead)}, cache write ${compact(usage.tokens.cacheWrite)}`);
    if (usage.tokens.cacheHitPercent !== null && usage.tokens.cacheHitPercent !== undefined) lines.push(`Cache hit ${Math.round(usage.tokens.cacheHitPercent)}%`);
  }
  return lines.join('\n');
};

export const SessionUsage = ({ usage }: { usage: SessionUsageData | null | undefined }) => {
  const summary = usageSummary(usage);
  if (!summary) return null;
  return <span class="lin-session-usage" title={usageDetail(usage)}>{summary}</span>;
};

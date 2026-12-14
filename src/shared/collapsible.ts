// Linear's collapsible Markdown sections for the read-only renderer. The rich editor keeps these as raw blocks;
// here they become native details/summary elements before the HTML is sanitized.
import { splitSections } from './rich/markdown.ts';

const escapeHtml = (value: string): string => value
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

/** Renders ordinary chunks with `render`, and `+++ Title` sections as collapsed details. */
export const renderCollapsibles = (source: string, render: (markdown: string) => string): string =>
  splitSections(source).map((chunk) => {
    if (!chunk.raw) return render(chunk.text);
    const lines = chunk.text.split('\n');
    const title = lines[0]!.replace(/^\+\+\+\s?/, '').trim() || 'Details';
    const body = lines.slice(1, -1).join('\n');
    return `<details class="lin-collapsible"><summary>${escapeHtml(title)}</summary><div class="lin-collapsible-body">${render(body)}</div></details>`;
  }).join('');

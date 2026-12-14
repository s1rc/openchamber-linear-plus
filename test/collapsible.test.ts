import { describe, expect, test } from 'bun:test';
import { renderCollapsibles } from '../src/shared/collapsible.ts';

const render = (markdown: string) => `<p>${markdown}</p>`;

describe('Linear collapsible sections', () => {
  test('renders an agent-notes section as collapsed details instead of literal plus signs', () => {
    const html = renderCollapsibles('Before\n\n+++ Agent notes\n\n- file.ts\n- other.ts\n\n+++\n\nAfter', render);
    expect(html).toContain('<details class="lin-collapsible"><summary>Agent notes</summary>');
    expect(html).toContain('<p>\n- file.ts\n- other.ts\n</p>');
    expect(html).not.toContain('<p>+++');
    expect(html).not.toContain('open');
    expect(html).toContain('After</p>');
  });

  test('uses a generic title and escapes a custom one', () => {
    expect(renderCollapsibles('+++\nbody\n+++', render)).toContain('<summary>Details</summary>');
    expect(renderCollapsibles('+++ <script>alert(1)</script>\nbody\n+++', render)).toContain('<summary>&lt;script&gt;alert(1)&lt;/script&gt;</summary>');
  });

  test('leaves plus signs inside code fences and an unclosed section alone', () => {
    const fenced = '```\n+++ not a section\n```';
    expect(renderCollapsibles(fenced, render)).toBe('<p>```\n+++ not a section\n```</p>');
    expect(renderCollapsibles('+++ Never closed\n\ntext', render)).toBe('<p>+++ Never closed\n\ntext</p>');
  });
});

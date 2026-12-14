import { renderHook } from '@testing-library/react';
import { useEditor } from '@tiptap/react';
import { describe, expect, it } from 'vitest';
import { replyExtensions } from './editor-extensions.js';

const content =
  '<h1>x</h1><p><strong>a</strong> <em>b</em> <a href="https://example.test">c</a></p>' +
  '<ul><li>d</li></ul><ol><li>e</li></ol><blockquote><p>q</p></blockquote><pre><code>z</code></pre>';

describe('replyExtensions', () => {
  it('keeps the five functions and drops everything else', () => {
    const { result } = renderHook(() => useEditor({ extensions: replyExtensions, content }));
    const html = result.current?.getHTML() ?? '';
    for (const tag of ['strong', 'em', 'a', 'ul', 'ol', 'li']) {
      expect(html).toContain(`<${tag}`);
    }
    for (const tag of ['h1', 'blockquote', 'pre', 'code']) {
      expect(html).not.toContain(`<${tag}`);
    }
  });
});

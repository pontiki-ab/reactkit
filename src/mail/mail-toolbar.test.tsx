import { act, fireEvent, render, renderHook, screen } from '@testing-library/react';
import { useEditor } from '@tiptap/react';
import { describe, expect, it } from 'vitest';
import { TooltipProvider } from '../ui/tooltip.js';
import { replyExtensions } from './editor-extensions.js';
import { MailToolbar } from './mail-toolbar.js';

function buttonOf(name: string) {
  return screen.getByRole('button', { name }) as HTMLButtonElement;
}

function renderToolbar(content = '<p>hello</p>') {
  const { result } = renderHook(() => useEditor({ extensions: replyExtensions, content }));
  const editor = result.current!;
  render(
    <TooltipProvider>
      <MailToolbar editor={editor} />
    </TooltipProvider>,
  );
  return editor;
}

function setLink(address: string) {
  fireEvent.click(buttonOf('Link'));
  fireEvent.change(screen.getByLabelText('Address of the link'), { target: { value: address } });
  fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
}

describe('MailToolbar', () => {
  it('disables Link while the selection is empty', () => {
    renderToolbar();
    expect(buttonOf('Link').disabled).toBe(true);
  });

  it('rejects an address that does not start with a link scheme', () => {
    const editor = renderToolbar();
    act(() => {
      editor.commands.selectAll();
    });
    setLink('ftp://x');
    expect(screen.getByText('The link must start with https://, http:// or mailto:.')).toBeTruthy();
    expect(editor.getHTML()).not.toContain('<a');
  });

  it('sets a link on the selection', () => {
    const editor = renderToolbar();
    act(() => {
      editor.commands.selectAll();
    });
    setLink('https://example.test');
    expect(editor.getHTML()).toContain(
      '<a target="_blank" rel="noopener noreferrer nofollow" href="https://example.test">',
    );
    expect(screen.queryByLabelText('Address of the link')).toBeNull();
  });

  it('removes the link of the selection', () => {
    const editor = renderToolbar('<p><a href="https://example.test">hello</a></p>');
    act(() => {
      editor.commands.selectAll();
    });
    fireEvent.click(buttonOf('Link'));
    fireEvent.click(screen.getByRole('button', { name: 'Remove link' }));
    expect(editor.getHTML()).not.toContain('<a');
  });

  it('turns the selection bold and marks the button as pressed', () => {
    const editor = renderToolbar();
    act(() => {
      editor.commands.selectAll();
    });
    fireEvent.click(buttonOf('Bold'));
    expect(editor.getHTML()).toContain('<strong>hello</strong>');
    expect(buttonOf('Bold').getAttribute('aria-pressed')).toBe('true');
  });
});

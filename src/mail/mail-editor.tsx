'use client';

import { EditorContent, useEditor, type Extensions } from '@tiptap/react';
import { MailToolbar } from './mail-toolbar.js';

// htmlText returns the text of the tags of an HTML string.
export function htmlText(html: string): string {
  return new DOMParser().parseFromString(html, 'text/html').body.textContent ?? '';
}

interface MailEditorProps {
  extensions: Extensions;
  label: string;
  initialHtml?: string;
  // onChange gets the HTML of the text, or '' while the text is empty.
  onChange: (html: string) => void;
  disabled: boolean;
}

// MailEditor is a Tiptap editor with the toolbar of an email: bold, italic, link and the two lists.
export function MailEditor({
  extensions,
  label,
  initialHtml = '',
  onChange,
  disabled,
}: MailEditorProps) {
  const editor = useEditor({
    extensions,
    content: initialHtml,
    editorProps: { attributes: { 'aria-label': label, class: 'outline-none' } },
    editable: !disabled,
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      onChange(htmlText(html).trim() === '' ? '' : html);
    },
  });

  if (!editor) return null;

  return (
    <div className="flex flex-col gap-2">
      <MailToolbar editor={editor} />
      <EditorContent
        editor={editor}
        className="min-h-40 rounded-lg border border-border bg-background p-3 text-sm leading-7 [&_.tiptap]:min-h-32 [&_ul]:list-disc [&_ol]:list-decimal [&_ul]:pl-5 [&_ol]:pl-5 [&_a]:text-heading [&_a]:underline"
      />
    </div>
  );
}

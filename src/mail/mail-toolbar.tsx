'use client';

import { useState } from 'react';
import { useEditorState, type Editor } from '@tiptap/react';
import { Bold, Italic, Link, List, ListOrdered, Unlink, type LucideIcon } from 'lucide-react';
import { ActionIcon } from '../components/action-icon.js';
import { Field } from '../components/field.js';
import { Button } from '../ui/button.js';
import { Input } from '../ui/input.js';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip.js';
import { useMailText } from './texts.js';

const LINK_START = /^(https?:\/\/|mailto:)/;

interface ToolbarButton {
  label: string;
  icon: LucideIcon;
  active: boolean;
  run: () => void;
  disabled?: boolean;
}

export function MailToolbar({ editor }: { editor: Editor }) {
  const text = useMailText();
  const state = useEditorState({
    editor,
    selector: ({ editor }) => ({
      editable: editor.isEditable,
      bold: editor.isActive('bold'),
      italic: editor.isActive('italic'),
      link: editor.isActive('link'),
      bulletList: editor.isActive('bulletList'),
      orderedList: editor.isActive('orderedList'),
      selectionEmpty: editor.state.selection.empty,
    }),
  });
  const [linkRowOpen, setLinkRowOpen] = useState(false);
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');

  const closeLinkRow = () => {
    setLinkRowOpen(false);
    setError('');
  };

  const openLinkRow = () => {
    setAddress(state.link ? (editor.getAttributes('link').href ?? '') : '');
    setLinkRowOpen(true);
  };

  const applyLink = () => {
    const href = address.trim();
    if (!LINK_START.test(href)) {
      setError(text.linkInvalid);
      return;
    }
    editor.chain().focus().extendMarkRange('link').setLink({ href }).run();
    closeLinkRow();
  };

  const removeLink = () => {
    editor.chain().focus().extendMarkRange('link').unsetLink().run();
    closeLinkRow();
  };

  const buttons: ToolbarButton[] = [
    {
      label: text.bold,
      icon: Bold,
      active: state.bold,
      run: () => editor.chain().focus().toggleBold().run(),
    },
    {
      label: text.italic,
      icon: Italic,
      active: state.italic,
      run: () => editor.chain().focus().toggleItalic().run(),
    },
    {
      label: text.link,
      icon: Link,
      active: state.link,
      run: openLinkRow,
      disabled: state.selectionEmpty && !state.link,
    },
    {
      label: text.bulletList,
      icon: List,
      active: state.bulletList,
      run: () => editor.chain().focus().toggleBulletList().run(),
    },
    {
      label: text.numberedList,
      icon: ListOrdered,
      active: state.orderedList,
      run: () => editor.chain().focus().toggleOrderedList().run(),
    },
  ];

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-1">
        {buttons.map(({ label, icon: Icon, active, run, disabled }) => (
          <Tooltip key={label}>
            <TooltipTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={label}
                aria-pressed={active}
                className="aria-pressed:bg-accent aria-pressed:text-accent-foreground"
                disabled={!state.editable || disabled}
                onMouseDown={(e) => e.preventDefault()}
                onClick={run}
              >
                <Icon />
              </Button>
            </TooltipTrigger>
            <TooltipContent>{label}</TooltipContent>
          </Tooltip>
        ))}
      </div>
      {linkRowOpen && (
        <div className="flex flex-wrap items-start gap-2">
          <Field
            label={<span className="sr-only">{text.linkAddress}</span>}
            className="w-full max-w-sm"
            error={error}
          >
            <Input
              placeholder="https://"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </Field>
          <Button type="button" variant="outline" size="sm" onClick={applyLink}>
            <ActionIcon action="apply" />
            {text.apply}
          </Button>
          {state.link && (
            <Button type="button" variant="outline" size="sm" onClick={removeLink}>
              <Unlink aria-hidden />
              {text.removeLink}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

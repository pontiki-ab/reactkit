'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { useAction } from '../hooks/use-action.js';
import { useKitText } from '../locale/index.js';
import { Button } from '../ui/button.js';
import { ActionIcon } from './action-icon.js';
import { ConfirmDialog } from './confirm-dialog.js';
import { IconButton } from './icon-button.js';

interface DeleteButtonProps {
  // what names the thing in the language of the page, such as "rate window". It goes into the
  // labels, the question and the toast.
  what: string;
  warning: string;
  delete: () => Promise<unknown>;
  onDeleted: () => void;
  size?: 'default' | 'sm';
  // iconOnly shows the trash icon alone, for a table row. Its name is "Delete <what>".
  iconOnly?: boolean;
}

function sentence(text: string): string {
  return `${text.charAt(0).toUpperCase()}${text.slice(1)}`;
}

// DeleteButton asks for a confirmation, then runs the delete and shows the success toast. A refused
// delete keeps the page as it is, because the client already shows the error.
export function DeleteButton({
  what,
  warning,
  delete: remove,
  onDeleted,
  size,
  iconOnly = false,
}: DeleteButtonProps) {
  const [open, setOpen] = useState(false);
  const { busy, run } = useAction();
  const text = useKitText();
  const named = text.deleteNamed.replace('{what}', what);
  return (
    <ConfirmDialog
      open={open}
      onOpenChange={setOpen}
      trigger={
        iconOnly ? (
          <IconButton action="delete" label={named} />
        ) : (
          <Button variant="outline" size={size}>
            <ActionIcon action="delete" />
            {text.delete}
          </Button>
        )
      }
      title={sentence(text.deleteQuestion.replace('{what}', what))}
      warning={warning}
      confirmLabel={named}
      confirmAction="delete"
      disabled={busy}
      onConfirm={() =>
        run(remove, () => {
          toast.success(sentence(text.deleted.replace('{what}', what)));
          onDeleted();
        })
      }
    />
  );
}

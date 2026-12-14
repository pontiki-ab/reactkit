'use client';

import { Paperclip } from 'lucide-react';
import { saveFile } from '../api/save-file.js';
import { ActionIcon } from '../components/action-icon.js';
import { SectionTitle } from '../components/section-title.js';
import { formatFileSize } from '../format/index.js';
import { useAction } from '../hooks/use-action.js';
import { useLocale } from '../locale/index.js';
import { Button } from '../ui/button.js';
import { fill, useMailText } from './texts.js';
import type { EmailAttachment, MailApi } from './types.js';

export function AttachmentList({
  api,
  emailId,
  attachments,
}: {
  api: MailApi;
  emailId: string;
  attachments: EmailAttachment[];
}) {
  const text = useMailText();
  const locale = useLocale();
  const { busy, run } = useAction();
  return (
    <section className="flex flex-col gap-2">
      <SectionTitle icon={Paperclip}>{text.filesTitle}</SectionTitle>
      <ul className="flex flex-col gap-2">
        {attachments.map((file) => (
          <li
            key={file.id}
            className="flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-card p-3 text-sm"
          >
            <span>
              {file.filename ?? ''}{' '}
              <span className="text-muted-foreground">
                {formatFileSize(locale, file.sizeBytes)}
              </span>
            </span>
            {file.stored ? (
              <Button
                variant="outline"
                size="sm"
                disabled={busy}
                aria-label={fill(text.downloadNamed, { name: file.filename ?? '' })}
                onClick={() =>
                  void run(
                    () => api.downloadEmailAttachment(emailId, file.id),
                    (blob) => saveFile(blob, file.filename ?? text.attachment),
                  )
                }
              >
                <ActionIcon action="download" />
                {text.download}
              </Button>
            ) : (
              <span className="text-muted-foreground">{text.notStored}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

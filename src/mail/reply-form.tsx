'use client';

import { Reply } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { ActionIcon } from '../components/action-icon.js';
import { cardClass } from '../components/class-names.js';
import { Notice } from '../components/notice.js';
import { SectionTitle } from '../components/section-title.js';
import { useAction } from '../hooks/use-action.js';
import { useKitText } from '../locale/index.js';
import { Button } from '../ui/button.js';
import { replyExtensions } from './editor-extensions.js';
import { EmailFrame } from './email-frame.js';
import { MailEditor } from './mail-editor.js';
import { quoteHtml } from './quote.js';
import { useMailText } from './texts.js';
import type { Email, MailApi, SentReply } from './types.js';

// The limit of the reply HTML in both app APIs.
const MAX_HTML = 100_000;

export function ReplyForm({
  api,
  email,
  onSent,
}: {
  api: MailApi;
  email: Email;
  onSent: (reply: SentReply) => void;
}) {
  const text = useMailText();
  const failed = useKitText().apiFailed;
  const [html, setHtml] = useState('');
  const [error, setError] = useState('');
  // One UUID per reply. A second click or a retry after a failure sends the same id, so the API sends the reply once.
  const [replyId, setReplyId] = useState(() => crypto.randomUUID());
  const [editorKey, setEditorKey] = useState(0);
  const { busy, run } = useAction();

  if (!email.inboxAddress) {
    return <Notice tone="info">{text.noInbox}</Notice>;
  }

  const quote = quoteHtml(email);

  const send = () => {
    const body = { id: replyId, html: html + quote };
    if (body.html.length > MAX_HTML) {
      setError(text.replyTooLong);
      return;
    }
    setError('');
    void run(
      () =>
        api.createReply(email.id, body).catch((e: unknown) => {
          setError(e instanceof Error ? e.message : failed);
          throw e;
        }),
      (reply) => {
        toast.success(text.replySent);
        onSent(reply);
        setReplyId(crypto.randomUUID());
        setEditorKey((k) => k + 1);
        setHtml('');
      },
    );
  };

  return (
    <section className={cardClass}>
      <SectionTitle icon={Reply}>{text.reply}</SectionTitle>
      <div className="flex flex-col gap-1 text-sm">
        <p>
          {text.from}: {email.inboxAddress}
        </p>
        <p>
          {text.to}: {email.counterpart}
        </p>
      </div>
      <MailEditor
        key={editorKey}
        extensions={replyExtensions}
        label={text.replyText}
        onChange={setHtml}
        disabled={busy}
      />
      <p className="text-sm text-muted-foreground">{text.quoteBelow}</p>
      <EmailFrame html={quote} title={text.quoted} size="short" />
      {error && (
        <Notice tone="danger" role="alert">
          {error}
        </Notice>
      )}
      <div>
        <Button type="button" disabled={html === '' || busy} onClick={send}>
          <ActionIcon action="send" />
          {text.sendReply}
        </Button>
      </div>
    </section>
  );
}

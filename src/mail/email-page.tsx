'use client';

import { Mail } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BackLink } from '../components/back-link.js';
import { EmptyState } from '../components/empty-state.js';
import { PageHeader } from '../components/page-header.js';
import { PageSkeleton } from '../components/page-skeleton.js';
import { RouteId } from '../components/route-id.js';
import { useLoad } from '../hooks/use-load.js';
import { AttachmentList } from './attachment-list.js';
import { EmailFrame } from './email-frame.js';
import { EmailHistory } from './email-history.js';
import { EmailMeta } from './email-meta.js';
import { TestBadge } from './markers.js';
import { ReplyForm } from './reply-form.js';
import { ReplyList } from './reply-list.js';
import { fill, useMailText } from './texts.js';
import type { MailSetup } from './types.js';
import { unreadMailChanged } from './unread-mail.js';

// EmailPage shows one email on /mail/:id with its files, its replies, the reply form and the history
// with the counterpart. It marks an unread received email as read.
export function EmailPage({ mail }: { mail: MailSetup }) {
  return <RouteId>{(id) => <EmailPageBody mail={mail} id={id} />}</RouteId>;
}

function EmailPageBody({ mail, id }: { mail: MailSetup; id: string }) {
  const text = useMailText();
  const { data: email, failed, setData } = useLoad(() => mail.api.getEmail(id), [id]);
  const [historyKey, setHistoryKey] = useState(0);
  const unread = email?.direction === 'received' && !email.read;

  useEffect(() => {
    if (unread) mail.api.markEmailRead(id).then(unreadMailChanged, () => {});
  }, [unread, id, mail.api]);

  return (
    <div className="flex flex-col gap-6">
      <BackLink to="/mail">{text.title}</BackLink>
      <PageHeader
        icon={Mail}
        title={email ? email.subject || text.noSubject : text.email}
        meta={email?.test && <TestBadge />}
      />
      {!email && <PageSkeleton failed={failed} />}
      {email && (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="flex flex-col gap-6">
            <EmailMeta email={email} kindLabels={mail.kindLabels} />
            {email.html ? (
              <EmailFrame
                html={email.html}
                title={fill(text.emailFrom, { address: email.from })}
                size="tall"
              />
            ) : email.text ? (
              <pre className="whitespace-pre-wrap rounded-lg border bg-card p-4 text-sm">
                {email.text}
              </pre>
            ) : (
              <EmptyState>{text.noText}</EmptyState>
            )}
            {email.attachments.length > 0 && (
              <AttachmentList api={mail.api} emailId={email.id} attachments={email.attachments} />
            )}
            {email.replies.length > 0 && <ReplyList replies={email.replies} />}
            {email.direction === 'received' && (
              <ReplyForm
                key={email.id}
                api={mail.api}
                email={email}
                onSent={(reply) => {
                  setData((e) =>
                    e && e.id === email.id
                      ? { ...e, replies: [...e.replies, reply], replyCount: e.replyCount + 1 }
                      : e,
                  );
                  setHistoryKey((k) => k + 1);
                }}
              />
            )}
          </div>
          <aside aria-label={text.history}>
            <EmailHistory
              key={historyKey}
              mail={mail}
              counterpart={email.counterpart}
              currentId={email.id}
            />
          </aside>
        </div>
      )}
    </div>
  );
}

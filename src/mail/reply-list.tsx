'use client';

import { Reply } from 'lucide-react';
import { RelativeTime } from '../components/relative-time.js';
import { SectionTitle } from '../components/section-title.js';
import { formatTime } from '../format/index.js';
import { useLocale } from '../locale/index.js';
import { EmailFrame } from './email-frame.js';
import { fill, useMailText } from './texts.js';
import type { SentReply } from './types.js';

export function ReplyList({ replies }: { replies: SentReply[] }) {
  const text = useMailText();
  const locale = useLocale();
  return (
    <section className="flex flex-col gap-3">
      <SectionTitle icon={Reply}>{text.replies}</SectionTitle>
      {replies.map((r) => (
        <div key={r.id} className="flex flex-col gap-2 rounded-lg border bg-card p-4">
          <p className="text-sm">
            {fill(text.repliedLine, {
              staff: r.staffEmail ?? text.anAdmin,
              from: r.from,
              to: r.to.join(', '),
            })}{' '}
            <span className="text-muted-foreground">
              <RelativeTime at={r.at} />
            </span>
          </p>
          <EmailFrame
            html={r.html}
            title={fill(text.replyOf, { time: formatTime(locale, r.at) })}
            size="short"
          />
        </div>
      ))}
    </section>
  );
}

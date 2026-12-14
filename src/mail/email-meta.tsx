'use client';

import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { linkClass } from '../components/class-names.js';
import { DetailList } from '../components/detail-list.js';
import { formatTime } from '../format/index.js';
import { useLocale } from '../locale/index.js';
import { Badge } from '../ui/badge.js';
import { useMailText } from './texts.js';
import type { Email } from './types.js';
import { kindLabel } from './views.js';

export function EmailMeta({
  email: e,
  kindLabels,
}: {
  email: Email;
  kindLabels: Record<string, string>;
}) {
  const text = useMailText();
  const locale = useLocale();
  const lines: [string, ReactNode][] = [
    [text.kind, <Badge variant="outline">{kindLabel(kindLabels, e.kind)}</Badge>],
    [text.from, e.fromName ? `${e.fromName} <${e.from}>` : e.from],
    [text.to, e.to.join(', ')],
    [text.cc, e.cc.join(', ')],
    [text.replyTo, e.replyTo.join(', ')],
    [text.receivedAt, e.inboxAddress ?? (e.direction === 'received' ? '-' : '')],
    [text.when, formatTime(locale, e.at)],
    [text.sentBy, e.staffEmail],
    [
      text.inReplyTo,
      e.inReplyToId && (
        <Link to={`/mail/${e.inReplyToId}`} className={linkClass}>
          {text.answeredEmail}
        </Link>
      ),
    ],
  ];
  return (
    <DetailList
      items={lines.filter(([, value]) => value).map(([label, value]) => ({ label, value }))}
    />
  );
}

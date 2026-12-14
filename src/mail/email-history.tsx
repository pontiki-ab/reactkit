'use client';

import { History } from 'lucide-react';
import { Link } from 'react-router-dom';
import { linkClass } from '../components/class-names.js';
import { PageSkeleton } from '../components/page-skeleton.js';
import { RelativeTime } from '../components/relative-time.js';
import { SectionTitle } from '../components/section-title.js';
import { ShowMore } from '../components/show-more.js';
import { useLoadMore } from '../hooks/use-load-more.js';
import { Badge } from '../ui/badge.js';
import { UnreadDot } from './markers.js';
import { fill, useMailText } from './texts.js';
import type { MailSetup } from './types.js';
import { emailListPath, kindLabel } from './views.js';

// EmailHistory lists every email with the counterpart, newest first, and marks the open one.
export function EmailHistory({
  mail,
  counterpart,
  currentId,
}: {
  mail: MailSetup;
  counterpart: string;
  currentId: string;
}) {
  const text = useMailText();
  const history = useLoadMore(
    (offset) => mail.api.listEmails({ counterpart }, offset),
    [counterpart],
    (e) => e.id,
  );
  const items = history.data?.items;
  return (
    <div className="flex flex-col gap-3">
      <SectionTitle icon={History}>
        <span className="min-w-0 [overflow-wrap:anywhere]">
          {fill(text.historyWith, { address: counterpart })}
        </span>
      </SectionTitle>
      <Link to={emailListPath('all', counterpart)} className={`text-sm ${linkClass}`}>
        {text.showInList}
      </Link>
      {!items && <PageSkeleton failed={history.failed} />}
      {items && (
        <ul className="flex flex-col gap-1">
          {items.map((e) => {
            const current = e.id === currentId;
            return (
              <li key={e.id}>
                <Link
                  to={`/mail/${e.id}`}
                  aria-current={current ? 'true' : undefined}
                  className={`flex flex-col gap-1 rounded-lg border p-2.5 text-sm ${
                    current ? 'bg-accent text-accent-foreground' : 'bg-card'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {!e.read && !current && <UnreadDot />}
                    <Badge variant="outline">{kindLabel(mail.kindLabels, e.kind)}</Badge>
                    <span className="ml-auto text-xs text-muted-foreground">
                      <RelativeTime at={e.at} />
                    </span>
                  </span>
                  <span>{e.subject || text.noSubject}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
      <ShowMore pages={history} />
    </div>
  );
}

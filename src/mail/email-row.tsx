'use client';

import { Paperclip, Reply } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cellClass, rowClass } from '../components/class-names.js';
import { RelativeTime } from '../components/relative-time.js';
import { Badge } from '../ui/badge.js';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip.js';
import { TestBadge, UnreadDot } from './markers.js';
import { countText, fill, useMailText } from './texts.js';
import type { EmailSummary } from './types.js';
import { kindLabel } from './views.js';

// Counter shows an icon with a number. The label is its accessible name, such as "2 files".
function Counter({
  label,
  count,
  children,
}: {
  label: string;
  count: number;
  children: ReactNode;
}) {
  return (
    <span
      role="img"
      aria-label={label}
      title={label}
      className="inline-flex shrink-0 items-center gap-0.5 text-xs text-muted-foreground [&_svg]:size-3.5"
    >
      {children}
      {count > 1 && count}
    </span>
  );
}

// EmailRow shows one email in three cells: the sender, the subject and the time. The subject link
// covers the whole row.
export function EmailRow({
  email: e,
  kindLabels,
}: {
  email: EmailSummary;
  kindLabels: Record<string, string>;
}) {
  const text = useMailText();
  const sender =
    e.direction === 'sent'
      ? fill(text.toAddress, { address: e.counterpart })
      : (e.fromName ?? e.from);
  const showAddress = e.direction === 'received' && e.fromName;
  const subject = e.subject || text.noSubject;
  return (
    <tr className={`${rowClass} relative`}>
      <td className={cellClass}>
        <div className="flex items-center gap-2">
          {e.read ? <span className="size-2 shrink-0" /> : <UnreadDot />}
          <div className="min-w-0">
            <div className={`truncate ${e.read ? 'font-medium' : 'font-bold'}`}>{sender}</div>
            {showAddress && (
              <div className="truncate text-xs font-normal text-muted-foreground max-md:hidden">
                {e.from}
              </div>
            )}
          </div>
        </div>
      </td>
      <td className={`${cellClass} max-md:max-w-full max-md:min-w-0`}>
        <div className="flex min-w-0 items-center gap-2">
          {e.kind !== 'received' && (
            <Badge variant="outline" className="shrink-0">
              {kindLabel(kindLabels, e.kind)}
            </Badge>
          )}
          {e.test && <TestBadge />}
          <Link
            to={`/mail/${e.id}`}
            className={`min-w-0 after:absolute after:inset-0 ${e.read ? '' : 'font-semibold'}`}
          >
            <Tooltip>
              <TooltipTrigger asChild>
                <span className="block max-w-md truncate">{subject}</span>
              </TooltipTrigger>
              <TooltipContent>{subject}</TooltipContent>
            </Tooltip>
          </Link>
          {e.attachmentCount > 0 && (
            <Counter
              label={countText(e.attachmentCount, text.oneFile, text.manyFiles)}
              count={e.attachmentCount}
            >
              <Paperclip aria-hidden />
            </Counter>
          )}
          {e.replyCount > 0 && (
            <Counter
              label={countText(e.replyCount, text.oneReply, text.manyReplies)}
              count={e.replyCount}
            >
              <Reply aria-hidden />
            </Counter>
          )}
        </div>
      </td>
      <td className={`${cellClass} text-right text-muted-foreground`}>
        <RelativeTime at={e.at} />
      </td>
    </tr>
  );
}

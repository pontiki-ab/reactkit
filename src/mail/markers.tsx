'use client';

import { Badge } from '../ui/badge.js';
import { useMailText } from './texts.js';

export function UnreadDot() {
  return (
    <span
      role="img"
      aria-label={useMailText().unread}
      className="block size-2 shrink-0 rounded-full bg-primary"
    />
  );
}

export function TestBadge() {
  return <Badge variant="secondary">{useMailText().test}</Badge>;
}

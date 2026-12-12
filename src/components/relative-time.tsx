'use client';

import { formatRelative, formatTime } from '../format/index.js';
import { useLocale } from '../locale/index.js';

// RelativeTime shows how long ago a timestamp was, with the full time in the tooltip.
export function RelativeTime({ at }: { at: string }) {
  const locale = useLocale();
  return (
    <time dateTime={at} title={formatTime(locale, at)} className="whitespace-nowrap">
      {formatRelative(locale, at)}
    </time>
  );
}

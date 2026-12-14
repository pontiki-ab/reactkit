'use client';

import { useEffect } from 'react';
import { useLoad } from '../hooks/use-load.js';
import { usePolling } from '../hooks/use-polling.js';
import type { MailApi } from './types.js';

export const UNREAD_MAIL_EVENT = 'reactkit:unread-mail';
export const UNREAD_POLL_MS = 60_000;

// unreadMailChanged tells every useUnreadMailCount to count again, such as after an email was read.
export function unreadMailChanged(): void {
  window.dispatchEvent(new Event(UNREAD_MAIL_EVENT));
}

// useUnreadMailCount returns the number of unread emails. It counts once a minute and after each
// unreadMailChanged. A failed count gives 0.
export function useUnreadMailCount(api: Pick<MailApi, 'countUnreadEmails'>): number {
  const { data, failed, refresh } = useLoad(() => api.countUnreadEmails(), []);

  useEffect(() => {
    const onChange = () => void refresh();
    window.addEventListener(UNREAD_MAIL_EVENT, onChange);
    return () => window.removeEventListener(UNREAD_MAIL_EVENT, onChange);
  }, [refresh]);
  usePolling(() => void refresh(), UNREAD_POLL_MS);

  return failed ? 0 : (data ?? 0);
}

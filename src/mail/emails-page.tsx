'use client';

import { Inbox, Mail, Mails, Reply, SearchX, Send } from 'lucide-react';
import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ActionIcon } from '../components/action-icon.js';
import { DataTable } from '../components/data-table.js';
import { EmptyState } from '../components/empty-state.js';
import { FilterButtons } from '../components/filter-buttons.js';
import { PageHeader } from '../components/page-header.js';
import { PageSkeleton } from '../components/page-skeleton.js';
import { ShowMore } from '../components/show-more.js';
import { useLoadMore } from '../hooks/use-load-more.js';
import { readChoice, withParam } from '../hooks/url-params.js';
import { Button } from '../ui/button.js';
import { Switch } from '../ui/switch.js';
import { AddressFilter } from './address-filter.js';
import { EmailRow } from './email-row.js';
import { fill, useMailText, type MailText } from './texts.js';
import type { MailApi, MailSetup } from './types.js';
import { unreadMailChanged } from './unread-mail.js';
import {
  ADDRESS_PARAM,
  TESTS_PARAM,
  VIEWS,
  VIEW_PARAM,
  readAddress,
  viewFilter,
  type View,
} from './views.js';

const VIEW_ICONS = { received: Inbox, unread: Mail, replies: Reply, sent: Send, all: Mails };

const VIEW_TEXTS: Record<View, { label: keyof MailText; empty: keyof MailText }> = {
  received: { label: 'received', empty: 'emptyReceived' },
  unread: { label: 'unread', empty: 'emptyUnread' },
  replies: { label: 'replies', empty: 'emptyReplies' },
  sent: { label: 'sent', empty: 'emptySent' },
  all: { label: 'all', empty: 'emptyAll' },
};

interface EmailsPageProps {
  mail: MailSetup;
  // actions sit in the page header before Refresh, such as a link to write a new email.
  actions?: ReactNode;
}

// useFetchEmails runs fetchEmails on mount and on each fetchNow. fetches counts the runs that ended.
// A failed run counts too, because the API may have stored some emails before it failed.
function useFetchEmails(fetchEmails: MailApi['fetchEmails']) {
  const [fetching, setFetching] = useState(fetchEmails !== undefined);
  const [fetches, setFetches] = useState(0);
  const run = useCallback(() => {
    const done = () => {
      setFetching(false);
      setFetches((n) => n + 1);
      unreadMailChanged();
    };
    // The client already shows the error of a failed fetch.
    void Promise.resolve(fetchEmails?.()).then(done, done);
  }, [fetchEmails]);
  useEffect(() => {
    if (fetchEmails) run();
  }, [fetchEmails, run]);

  const fetchNow = () => {
    setFetching(true);
    run();
  };
  return { fetching, fetches, fetchNow };
}

// EmailsPage is the inbox on /mail. The address holds the view, the address filter and the test switch.
export function EmailsPage({ mail, actions }: EmailsPageProps) {
  const text = useMailText();
  const [params, setParams] = useSearchParams();
  const view = readChoice(params, VIEW_PARAM, VIEWS) ?? 'received';
  const address = readAddress(params);
  const includeTest = mail.testEmails === true && params.get(TESTS_PARAM) === '1';
  const { fetching, fetches, fetchNow } = useFetchEmails(mail.api.fetchEmails);
  const emails = useLoadMore(
    (offset) =>
      mail.api.listEmails(
        {
          ...viewFilter(view),
          counterpart: address || undefined,
          includeTest: includeTest || undefined,
        },
        offset,
      ),
    [view, address, includeTest, fetches],
    (e) => e.id,
  );
  const items = emails.data?.items;
  const options = VIEWS.map((value) => ({
    value,
    label: text[VIEW_TEXTS[value].label],
    icon: VIEW_ICONS[value],
  }));
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={text.title}
        icon={Mail}
        actions={
          <>
            {actions}
            <Button variant="outline" loading={fetching} onClick={fetchNow}>
              <ActionIcon action="refresh" />
              {text.refresh}
            </Button>
          </>
        }
      />
      <div className="flex flex-col gap-4">
        <FilterButtons
          label={text.show}
          options={options}
          value={view}
          onChange={(value) =>
            setParams(withParam(params, VIEW_PARAM, value === 'received' ? '' : value))
          }
        />
        <AddressFilter
          key={address}
          address={address}
          onChange={(next) => setParams(withParam(params, ADDRESS_PARAM, next))}
        />
        {mail.testEmails && (
          <label className="flex items-center gap-2 text-sm max-md:min-h-11">
            <Switch
              checked={includeTest}
              onCheckedChange={(on) => setParams(withParam(params, TESTS_PARAM, on ? '1' : ''))}
            />
            {text.showTests}
          </label>
        )}
      </div>
      {address && <p className="text-sm">{fill(text.withAddress, { address })}</p>}
      {!items && <PageSkeleton failed={emails.failed} />}
      {items?.length === 0 && (
        <EmptyState icon={address ? SearchX : undefined}>
          {address ? fill(text.emptyAddress, { address }) : text[VIEW_TEXTS[view].empty]}
        </EmptyState>
      )}
      {items && items.length > 0 && (
        <DataTable columns={[text.from, text.subject, { label: text.when, align: 'right' }]}>
          {items.map((e) => (
            <EmailRow key={e.id} email={e} kindLabels={mail.kindLabels} />
          ))}
        </DataTable>
      )}
      <ShowMore pages={emails} />
    </div>
  );
}

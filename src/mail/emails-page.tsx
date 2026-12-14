'use client';

import { Inbox, Mail, Mails, Reply, SearchX, Send } from 'lucide-react';
import type { ReactNode } from 'react';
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
import type { MailSetup } from './types.js';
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

// EmailsPage is the inbox on /mail. The address holds the view, the address filter and the test switch.
export function EmailsPage({ mail, actions }: EmailsPageProps) {
  const text = useMailText();
  const [params, setParams] = useSearchParams();
  const view = readChoice(params, VIEW_PARAM, VIEWS) ?? 'received';
  const address = readAddress(params);
  const includeTest = mail.testEmails === true && params.get(TESTS_PARAM) === '1';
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
    [view, address, includeTest],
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
            <Button
              variant="outline"
              onClick={() => {
                void emails.reload();
                unreadMailChanged();
              }}
            >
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

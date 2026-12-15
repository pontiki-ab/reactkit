import { fireEvent, screen, waitFor, within } from '@testing-library/react';
import { Link, useNavigate } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { Address, renderAt } from '../testing/router.js';
import { EmailsPage } from './emails-page.js';
import { fakeMailApi, listOf, testEmailSummary, testSetup, type FakeMailApi } from './mail.fake.js';
import type { MailSetup } from './types.js';

function Back() {
  const navigate = useNavigate();
  return <button onClick={() => navigate(-1)}>Back</button>;
}

function inboxApi(...items: ReturnType<typeof testEmailSummary>[]) {
  const api = fakeMailApi();
  api.listEmails.mockResolvedValue(listOf(...(items.length ? items : [testEmailSummary()])));
  return api;
}

function renderPage(api: FakeMailApi, path = '/mail', change: Partial<MailSetup> = {}) {
  return renderAt(
    <>
      <EmailsPage mail={testSetup(api, change)} actions={<Link to="/mail/new">New email</Link>} />
      <Address />
      <Back />
    </>,
    { at: { pattern: '/mail', path } },
  );
}

function filters(api: FakeMailApi) {
  return api.listEmails.mock.calls.map(([filter]) => filter);
}

function search(address: string) {
  fireEvent.change(screen.getByLabelText('Email address'), { target: { value: address } });
  fireEvent.click(screen.getByRole('button', { name: 'Filter' }));
}

describe('EmailsPage', () => {
  it('asks for received emails first', async () => {
    const api = inboxApi();
    renderPage(api);
    await screen.findByText('Question about a savings account');

    expect(filters(api)[0]).toEqual({ direction: 'received' });
  });

  it.each([
    ['Unread', { unread: true }, '/mail?show=unread'],
    ['Sent', { direction: 'sent' }, '/mail?show=sent'],
    ['Replies', { kind: ['reply'] }, '/mail?show=replies'],
    ['All', {}, '/mail?show=all'],
  ])(
    'asks with the filter of "%s" and writes the view into the address',
    async (name, filter, path) => {
      const api = inboxApi();
      renderPage(api);
      await screen.findByText('Question about a savings account');

      fireEvent.click(screen.getByRole('button', { name }));

      await waitFor(() => expect(api.listEmails).toHaveBeenCalledTimes(2));
      expect(filters(api)[1]).toEqual(filter);
      expect(screen.getByTestId('address').textContent).toBe(path);
    },
  );

  it('filters by a lowercase address and writes it into the address', async () => {
    const api = inboxApi();
    renderPage(api);
    await screen.findByText('Question about a savings account');

    search('  Anna@Example.TEST ');

    await waitFor(() => expect(api.listEmails).toHaveBeenCalledTimes(2));
    expect(filters(api)[1].counterpart).toBe('anna@example.test');
    expect(screen.getByTestId('address').textContent).toBe('/mail?address=anna%40example.test');
    expect(screen.getByText('Emails to and from anna@example.test.')).toBeTruthy();
  });

  it('removes the address with "Reset"', async () => {
    const api = inboxApi();
    renderPage(api, '/mail?address=anna@example.test');
    await screen.findByText('Question about a savings account');

    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));

    await waitFor(() => expect(api.listEmails).toHaveBeenCalledTimes(2));
    expect(filters(api)[1].counterpart).toBeUndefined();
    expect(screen.getByTestId('address').textContent).toBe('/mail');
  });

  it('shows the address of the page after the Back button of the browser', async () => {
    renderPage(inboxApi());
    await screen.findByText('Question about a savings account');
    search('anna@example.test');
    await screen.findByText('Emails to and from anna@example.test.');

    fireEvent.click(screen.getByRole('button', { name: 'Back' }));

    await waitFor(() => expect(screen.getByTestId('address').textContent).toBe('/mail'));
    expect((screen.getByLabelText('Email address') as HTMLInputElement).value).toBe('');
  });

  it('shows an error for a text that is no address and asks nothing', async () => {
    const api = inboxApi();
    renderPage(api);
    await screen.findByText('Question about a savings account');

    search('anna');

    expect(screen.getByText('Enter an email address, such as anna@example.test.')).toBeTruthy();
    expect(api.listEmails).toHaveBeenCalledTimes(1);
  });

  it('shows the full list for an address in the link that is no address', async () => {
    const api = inboxApi();
    renderPage(api, '/mail?address=anna');
    await screen.findByText('Question about a savings account');

    expect(filters(api)[0].counterpart).toBeUndefined();
    expect(screen.queryByText(/Emails to and from/)).toBeNull();
  });

  it('marks an unread email', async () => {
    renderPage(inboxApi(testEmailSummary(), testEmailSummary({ id: 'm2', read: true })));
    await screen.findAllByText('Question about a savings account');

    expect(screen.getAllByRole('img', { name: 'Unread' })).toHaveLength(1);
  });

  it('shows the sender name and address of a received email', async () => {
    renderPage(
      inboxApi(testEmailSummary({ from: 'noreply@mail.example.test', fromName: 'Sender' })),
    );

    const row = (await screen.findByText('Question about a savings account')).closest('tr')!;
    expect(within(row).getByText('Sender')).toBeTruthy();
    expect(within(row).getByText('noreply@mail.example.test')).toBeTruthy();
    expect(screen.getAllByRole('columnheader').map((h) => h.textContent)).toEqual([
      'From',
      'Subject',
      'When',
    ]);
  });

  it('shows the receiver of a sent email and no kind badge for a received one', async () => {
    renderPage(
      inboxApi(
        testEmailSummary({ id: 'm1' }),
        testEmailSummary({
          id: 'm2',
          direction: 'sent',
          kind: 'outgoing',
          read: true,
          counterpart: 'saver@example.test',
          subject: 'Our answer',
        }),
      ),
      '/mail?show=all',
    );

    await screen.findByText('Our answer');
    expect(screen.getByText('To saver@example.test')).toBeTruthy();
    expect(screen.getAllByText('Outgoing')).toHaveLength(1);
    expect(within(screen.getByRole('table')).queryByText('Received')).toBeNull();
  });

  it('shows the kind, the files and the replies of a row', async () => {
    renderPage(
      inboxApi(
        testEmailSummary({
          direction: 'sent',
          kind: 'outgoing',
          read: true,
          attachmentCount: 2,
          replyCount: 1,
        }),
      ),
    );

    const row = (await screen.findByText('Outgoing')).closest('tr')!;
    expect(within(row).getByLabelText('2 files')).toBeTruthy();
    expect(within(row).getByLabelText('1 reply')).toBeTruthy();
  });

  it('shows a sentence for an empty subject', async () => {
    renderPage(inboxApi(testEmailSummary({ subject: '' })));

    expect(await screen.findByText('(no subject)')).toBeTruthy();
  });

  it('links each row to its email', async () => {
    renderPage(inboxApi());

    const link = (await screen.findByText('Question about a savings account')).closest('a')!;
    expect(link.getAttribute('href')).toBe('/mail/m1');
  });

  it('loads the list again with "Refresh"', async () => {
    const api = inboxApi();
    renderPage(api);
    await screen.findByText('Question about a savings account');

    fireEvent.click(screen.getByRole('button', { name: 'Refresh' }));

    await waitFor(() => expect(api.listEmails).toHaveBeenCalledTimes(2));
  });

  it('shows the stored emails, fetches new ones and loads the list again', async () => {
    let finishFetch = () => {};
    const api = inboxApi();
    api.fetchEmails = vi.fn(() => new Promise<void>((resolve) => (finishFetch = resolve)));
    renderPage(api);
    await screen.findByText('Question about a savings account');
    expect(api.listEmails).toHaveBeenCalledTimes(1);

    api.listEmails.mockResolvedValue(listOf(testEmailSummary({ subject: 'A new email' })));
    finishFetch();

    await screen.findByText('A new email');
    expect(api.fetchEmails).toHaveBeenCalledTimes(1);
  });

  it('keeps the view that was picked while the fetch ran', async () => {
    let finishFetch = () => {};
    const api = inboxApi();
    api.fetchEmails = vi.fn(() => new Promise<void>((resolve) => (finishFetch = resolve)));
    renderPage(api);
    await screen.findByText('Question about a savings account');
    fireEvent.click(screen.getByRole('button', { name: 'Sent' }));
    await waitFor(() => expect(api.listEmails).toHaveBeenCalledTimes(2));

    finishFetch();

    await waitFor(() => expect(api.listEmails).toHaveBeenCalledTimes(3));
    expect(filters(api)[2]).toEqual({ direction: 'sent' });
  });

  it('fetches with "Refresh" and loads the list again after a failed fetch', async () => {
    const api = inboxApi();
    api.fetchEmails = vi.fn(async () => undefined);
    renderPage(api);
    await waitFor(() => expect(api.listEmails).toHaveBeenCalledTimes(2));

    api.fetchEmails.mockRejectedValueOnce(new Error('down'));
    fireEvent.click(await screen.findByRole('button', { name: 'Refresh' }));

    await waitFor(() => expect(api.listEmails).toHaveBeenCalledTimes(3));
    expect(api.fetchEmails).toHaveBeenCalledTimes(2);
  });

  it('shows the actions of the app in the header', async () => {
    renderPage(inboxApi());

    expect((await screen.findByRole('link', { name: 'New email' })).getAttribute('href')).toBe(
      '/mail/new',
    );
  });

  it.each([
    ['/mail', 'No received emails yet.'],
    ['/mail?show=unread', 'No unread emails.'],
    ['/mail?show=replies', 'No replies yet.'],
    ['/mail?show=sent', 'No sent emails yet.'],
    ['/mail?show=all', 'No emails yet.'],
    ['/mail?show=all&address=anna@example.test', 'No emails with anna@example.test in this view.'],
  ])('shows a sentence for an empty list at %s', async (path, text) => {
    renderPage(fakeMailApi(), path);

    expect(await screen.findByText(text)).toBeTruthy();
  });

  it('shows the failure of a load', async () => {
    const api = fakeMailApi();
    api.listEmails.mockRejectedValue(new Error('down'));
    renderPage(api);

    expect(await screen.findByText('Cannot load this page. Reload the page.')).toBeTruthy();
  });

  describe('with test emails', () => {
    it('shows no switch without testEmails and ignores tests=1', async () => {
      const api = inboxApi();
      renderPage(api, '/mail?tests=1');
      await screen.findByText('Question about a savings account');

      expect(screen.queryByRole('switch', { name: 'Show tests' })).toBeNull();
      expect(filters(api)[0].includeTest).toBeUndefined();
    });

    it('keeps test emails out until "Show tests" is on', async () => {
      const api = inboxApi();
      renderPage(api, '/mail', { testEmails: true });
      await screen.findByText('Question about a savings account');
      const toggle = screen.getByRole('switch', { name: 'Show tests' });
      expect(toggle.getAttribute('aria-checked')).toBe('false');
      expect(filters(api)[0].includeTest).toBeUndefined();

      fireEvent.click(toggle);

      await waitFor(() => expect(api.listEmails).toHaveBeenCalledTimes(2));
      expect(filters(api)[1].includeTest).toBe(true);
      expect(api.listEmails.mock.calls[1][1]).toBe(0);
      expect(screen.getByTestId('address').textContent).toBe('/mail?tests=1');
    });

    it('marks a test email', async () => {
      renderPage(
        inboxApi(
          testEmailSummary({ id: 'm1', subject: 'Pilot question', test: true }),
          testEmailSummary({ id: 'm2', subject: 'Real question' }),
        ),
        '/mail?tests=1',
        { testEmails: true },
      );

      const marked = (await screen.findByText('Pilot question')).closest('tr')!;
      const plain = screen.getByText('Real question').closest('tr')!;
      expect(within(marked).getByText('Test')).toBeTruthy();
      expect(within(plain).queryByText('Test')).toBeNull();
    });
  });
});

import { fireEvent, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderAt } from '../testing/router.js';
import { EmailHistory } from './email-history.js';
import { fakeMailApi, listOf, testEmailSummary, testSetup, type FakeMailApi } from './mail.fake.js';

function renderHistory(api: FakeMailApi) {
  return renderAt(
    <EmailHistory mail={testSetup(api)} counterpart="anna@example.test" currentId="m1" />,
  );
}

function historyApi() {
  const api = fakeMailApi();
  api.listEmails.mockResolvedValue(
    listOf(
      testEmailSummary(),
      testEmailSummary({
        id: 'm2',
        direction: 'sent',
        kind: 'outgoing',
        subject: 'Your question about guarantees',
        read: true,
      }),
    ),
  );
  return api;
}

describe('EmailHistory', () => {
  it('asks for the emails of the counterpart', async () => {
    const api = historyApi();
    renderHistory(api);
    await screen.findByText('Your question about guarantees');

    expect(api.listEmails).toHaveBeenCalledWith({ counterpart: 'anna@example.test' }, 0);
    expect(screen.getByRole('heading', { name: 'History with anna@example.test' })).toBeTruthy();
  });

  it('shows the kind, the subject and the time of each email', async () => {
    renderHistory(historyApi());

    expect(await screen.findByText('Outgoing')).toBeTruthy();
    expect(screen.getByText('Your question about guarantees')).toBeTruthy();
    expect(screen.getAllByText('Received')).toHaveLength(1);
    expect(document.querySelectorAll('time')).toHaveLength(2);
  });

  it('marks the open email and links to the others', async () => {
    renderHistory(historyApi());

    const other = (await screen.findByText('Your question about guarantees')).closest('a')!;
    expect(other.getAttribute('href')).toBe('/mail/m2');
    expect(other.getAttribute('aria-current')).toBeNull();
    const current = screen.getByText('Question about a savings account').closest('a')!;
    expect(current.getAttribute('aria-current')).toBe('true');
  });

  it('shows the unread dot for other emails only', async () => {
    const api = fakeMailApi();
    api.listEmails.mockResolvedValue(
      listOf(testEmailSummary(), testEmailSummary({ id: 'm2', subject: 'Second' })),
    );
    renderHistory(api);
    await screen.findByText('Second');

    const dots = screen.getAllByRole('img', { name: 'Unread' });
    expect(dots).toHaveLength(1);
    expect(dots[0].closest('a')!.getAttribute('href')).toBe('/mail/m2');
  });

  it('shows a sentence for an empty subject', async () => {
    const api = fakeMailApi();
    api.listEmails.mockResolvedValue(listOf(testEmailSummary({ subject: null })));
    renderHistory(api);

    expect(await screen.findByText('(no subject)')).toBeTruthy();
  });

  it('links to the mail list with the address', async () => {
    renderHistory(historyApi());

    const link = await screen.findByRole('link', { name: 'Show in the mail list' });
    expect(link.getAttribute('href')).toBe('/mail?show=all&address=anna%40example.test');
  });

  it('loads the next 50 emails with "Show more"', async () => {
    const api = fakeMailApi();
    const items = Array.from({ length: 50 }, (_, i) =>
      testEmailSummary({ id: `x${i}`, subject: `Subject ${i}` }),
    );
    api.listEmails.mockResolvedValue({ items, total: 51 });
    renderHistory(api);
    await screen.findByText('Subject 0');

    fireEvent.click(screen.getByRole('button', { name: 'Show more' }));

    await waitFor(() => expect(api.listEmails).toHaveBeenCalledTimes(2));
    expect(api.listEmails.mock.calls[1][1]).toBe(50);
  });

  it('shows the failure of a load', async () => {
    const api = fakeMailApi();
    api.listEmails.mockRejectedValue(new Error('down'));
    renderHistory(api);

    expect(await screen.findByRole('alert')).toBeTruthy();
  });
});

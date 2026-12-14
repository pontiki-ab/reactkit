import { act, fireEvent, screen, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { LocaleProvider } from '../locale/index.js';
import { renderAt } from '../testing/router.js';
import { EmailPage } from './email-page.js';
import {
  fakeMailApi,
  listOf,
  testEmail,
  testEmailSummary,
  testReply,
  testSetup,
  type FakeMailApi,
} from './mail.fake.js';
import type { Email, SentReply } from './types.js';
import { UNREAD_MAIL_EVENT } from './unread-mail.js';

vi.mock('./mail-editor.js', () => ({
  MailEditor: ({ label, onChange }: { label: string; onChange: (html: string) => void }) => (
    <textarea aria-label={label} onChange={(e) => onChange(e.target.value)} />
  ),
}));

function emailApi(...emails: Email[]) {
  const api = fakeMailApi();
  api.getEmail.mockImplementation(async (id) => emails.find((e) => e.id === id)!);
  api.listEmails.mockResolvedValue(listOf(...emails.map((e) => testEmailSummary(e))));
  return api;
}

function renderPage(api: FakeMailApi, extra: ReactNode = null) {
  renderAt(
    <>
      <EmailPage mail={testSetup(api)} />
      {extra}
    </>,
    { at: { pattern: '/mail/:id', path: '/mail/m1' } },
  );
}

function sendButton() {
  return screen.getByRole('button', { name: 'Send reply' }) as HTMLButtonElement;
}

// later answers a call only after release.
function later<T>() {
  let release: (value: T) => void = () => undefined;
  const answer = new Promise<T>((resolve) => (release = resolve));
  return { answer, release };
}

describe('EmailPage', () => {
  it('marks an unread received email as read once and tells the unread count', async () => {
    const listener = vi.fn();
    window.addEventListener(UNREAD_MAIL_EVENT, listener);
    const api = emailApi(testEmail());
    renderPage(api);

    await waitFor(() => expect(listener).toHaveBeenCalledTimes(1));
    expect(api.markEmailRead).toHaveBeenCalledTimes(1);
    expect(api.markEmailRead).toHaveBeenCalledWith('m1');
    window.removeEventListener(UNREAD_MAIL_EVENT, listener);
  });

  it.each([
    ['a read email', testEmail({ read: true })],
    ['a sent email', testEmail({ direction: 'sent', kind: 'reply', read: false })],
  ])('does not mark %s', async (_, email) => {
    const api = emailApi(email);
    renderPage(api);
    await screen.findByRole('heading', { level: 1, name: 'Question about a savings account' });

    expect(api.markEmailRead).not.toHaveBeenCalled();
  });

  it('marks no other email as read while the next one loads', async () => {
    const second = later<Email>();
    const api = emailApi(testEmail());
    api.getEmail.mockImplementation(async (id) => (id === 'm1' ? testEmail() : second.answer));
    renderPage(api, <Link to="/mail/m2">to m2</Link>);
    await waitFor(() => expect(api.markEmailRead).toHaveBeenCalledTimes(1));

    fireEvent.click(screen.getByRole('link', { name: 'to m2' }));

    await waitFor(() => expect(screen.queryByRole('button', { name: 'Send reply' })).toBeNull());
    await act(async () => second.release(testEmail({ id: 'm2', read: true })));
    await screen.findByRole('button', { name: 'Send reply' });
    expect(api.markEmailRead).toHaveBeenCalledTimes(1);
  });

  it('shows an email with HTML in the frame', async () => {
    renderPage(emailApi(testEmail()));

    expect(await screen.findByTitle('Email from anna@example.test')).toBeTruthy();
  });

  it('shows an email with text only as text and no frame', async () => {
    renderPage(emailApi(testEmail({ html: '', text: 'Text only' })));

    expect(await screen.findByText('Text only')).toBeTruthy();
    expect(screen.queryByTitle('Email from anna@example.test')).toBeNull();
  });

  it('shows a sentence for an email without text', async () => {
    renderPage(emailApi(testEmail({ html: null, text: null })));

    expect(await screen.findByText('This email has no text.')).toBeTruthy();
  });

  it('shows who sent a reply and links to the email it answers', async () => {
    renderPage(
      emailApi(
        testEmail({
          direction: 'sent',
          kind: 'reply',
          staffEmail: 'eva@example.test',
          inReplyToId: 'm0',
        }),
      ),
    );

    expect(await screen.findByText('Sent by')).toBeTruthy();
    expect(screen.getByText('eva@example.test')).toBeTruthy();
    const link = screen.getByRole('link', { name: 'the email that was answered' });
    expect(link.getAttribute('href')).toBe('/mail/m0');
  });

  it('shows the inbox of a received email', async () => {
    renderPage(emailApi(testEmail({ to: ['team@mail.example.test'] })));

    expect(await screen.findByText('Received at')).toBeTruthy();
    expect(screen.getByText('info@mail.example.test')).toBeTruthy();
  });

  it('marks a test email', async () => {
    renderPage(emailApi(testEmail({ test: true })));

    expect(await screen.findByText('Test')).toBeTruthy();
  });

  it('shows the files of an email', async () => {
    renderPage(
      emailApi(
        testEmail({ attachments: [{ id: 'a1', filename: 'a.pdf', sizeBytes: 10, stored: true }] }),
      ),
    );

    expect(await screen.findByRole('button', { name: 'Download a.pdf' })).toBeTruthy();
  });

  it('shows the replies under the email', async () => {
    renderPage(emailApi(testEmail({ replies: [testReply()] })));

    expect(await screen.findByText(/replied from info@mail.example.test to/)).toBeTruthy();
  });

  it('shows the reply form for a received email only', async () => {
    renderPage(emailApi(testEmail({ id: 'm1' })));
    expect(await screen.findByRole('button', { name: 'Send reply' })).toBeTruthy();
  });

  it('shows no reply form for a sent email', async () => {
    renderPage(emailApi(testEmail({ direction: 'sent', kind: 'reply' })));
    await screen.findByRole('heading', { level: 1, name: 'Question about a savings account' });

    expect(screen.queryByRole('button', { name: 'Send reply' })).toBeNull();
  });

  it('shows the reply under the email after a send and loads the history again', async () => {
    const api = emailApi(testEmail());
    api.createReply.mockResolvedValue(testReply({ html: '<p>Thanks.</p>' }));
    renderPage(api);
    await screen.findByRole('button', { name: 'Send reply' });
    await waitFor(() => expect(api.listEmails).toHaveBeenCalledTimes(1));

    fireEvent.change(screen.getByLabelText('Reply text'), { target: { value: 'Thanks' } });
    fireEvent.click(sendButton());

    expect(await screen.findByTitle(/^Reply of /)).toBeTruthy();
    await waitFor(() => expect(api.listEmails).toHaveBeenCalledTimes(2));
  });

  it('empties the reply editor after a switch to another email and replies to that email', async () => {
    const second = testEmail({
      id: 'm2',
      from: 'ben@example.test',
      counterpart: 'ben@example.test',
      subject: 'Second question',
    });
    const api = emailApi(testEmail(), second);
    renderPage(api);
    fireEvent.change(await screen.findByLabelText('Reply text'), {
      target: { value: 'Hello Anna' },
    });

    fireEvent.click(await screen.findByRole('link', { name: /Second question/ }));
    await screen.findByRole('heading', { level: 1, name: 'Second question' });

    expect((screen.getByLabelText('Reply text') as HTMLTextAreaElement).value).toBe('');
    expect(sendButton().disabled).toBe(true);
    expect(screen.getByText('To: ben@example.test')).toBeTruthy();

    fireEvent.change(screen.getByLabelText('Reply text'), { target: { value: 'Hello Ben' } });
    fireEvent.click(sendButton());

    await waitFor(() => expect(api.createReply).toHaveBeenCalledTimes(1));
    const [emailId, body] = api.createReply.mock.calls[0];
    expect(emailId).toBe('m2');
    expect(body.html.startsWith('Hello Ben')).toBe(true);
  });

  it('leaves the open email alone when the answer to a reply on another email arrives', async () => {
    const answer = later<SentReply>();
    const api = emailApi(testEmail(), testEmail({ id: 'm2', subject: 'Second question' }));
    api.createReply.mockReturnValue(answer.answer);
    renderPage(api);
    fireEvent.change(await screen.findByLabelText('Reply text'), { target: { value: 'Thanks' } });
    fireEvent.click(sendButton());

    fireEvent.click(await screen.findByRole('link', { name: /Second question/ }));
    await screen.findByRole('heading', { level: 1, name: 'Second question' });
    await act(async () => answer.release(testReply()));

    expect(screen.getByRole('heading', { level: 1, name: 'Second question' })).toBeTruthy();
    expect(screen.queryByTitle(/^Reply of /)).toBeNull();
  });

  it('shows the history with the counterpart', async () => {
    const api = emailApi(testEmail({ counterpart: 'ben@example.test' }));
    renderPage(api);

    expect(
      await screen.findByRole('heading', { name: 'History with ben@example.test' }),
    ).toBeTruthy();
    expect(api.listEmails).toHaveBeenCalledWith({ counterpart: 'ben@example.test' }, 0);
    expect(screen.getByLabelText('History')).toBeTruthy();
  });

  it('shows the load error for an unknown email', async () => {
    const api = fakeMailApi();
    api.getEmail.mockRejectedValue(new Error('not found'));
    renderPage(api);

    expect(await screen.findByRole('alert')).toBeTruthy();
  });

  it('shows the texts in the language of the provider', async () => {
    renderAt(
      <LocaleProvider locale="de">
        <EmailPage mail={testSetup(emailApi(testEmail()))} />
      </LocaleProvider>,
      { at: { pattern: '/mail/:id', path: '/mail/m1' } },
    );

    expect(await screen.findByRole('button', { name: 'Antwort senden' })).toBeTruthy();
    expect(screen.getByText('Verlauf mit anna@example.test')).toBeTruthy();
  });
});

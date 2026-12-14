import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { fakeMailApi, testEmail, testReply } from './mail.fake.js';
import { ReplyForm } from './reply-form.js';

vi.mock('./mail-editor.js', () => ({
  MailEditor: ({ label, onChange }: { label: string; onChange: (html: string) => void }) => (
    <textarea aria-label={label} onChange={(e) => onChange(e.target.value)} />
  ),
}));

const TEXT = '<p><strong>Hello</strong> <a href="https://example.test">here</a></p>';
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

function type(text: string) {
  fireEvent.change(screen.getByLabelText('Reply text'), { target: { value: text } });
}

function sendButton() {
  return screen.getByRole('button', { name: 'Send reply' }) as HTMLButtonElement;
}

describe('ReplyForm', () => {
  it('sends the text with the quote and a UUID, then reports the reply', async () => {
    const api = fakeMailApi();
    const onSent = vi.fn();
    render(<ReplyForm api={api} email={testEmail()} onSent={onSent} />);

    type(TEXT);
    fireEvent.click(sendButton());

    await waitFor(() => expect(onSent).toHaveBeenCalledWith(testReply()));
    const [emailId, body] = api.createReply.mock.calls[0];
    expect(emailId).toBe('m1');
    expect(body.html.startsWith(TEXT)).toBe(true);
    expect(body.html.endsWith('</blockquote>')).toBe(true);
    expect(body.id).toMatch(UUID);
  });

  it('disables the button while the editor is empty', () => {
    render(<ReplyForm api={fakeMailApi()} email={testEmail()} onSent={() => undefined} />);

    expect(sendButton().disabled).toBe(true);
    type(TEXT);
    expect(sendButton().disabled).toBe(false);
  });

  it('shows the failure, keeps the text and sends the same id again', async () => {
    const api = fakeMailApi();
    api.createReply.mockRejectedValueOnce(new Error('Not sent, try again'));
    const onSent = vi.fn();
    render(<ReplyForm api={api} email={testEmail()} onSent={onSent} />);

    type(TEXT);
    fireEvent.click(sendButton());

    expect((await screen.findByRole('alert')).textContent).toContain('Not sent, try again');
    expect((screen.getByLabelText('Reply text') as HTMLTextAreaElement).value).toBe(TEXT);
    await waitFor(() => expect(sendButton().disabled).toBe(false));

    fireEvent.click(sendButton());
    await waitFor(() => expect(onSent).toHaveBeenCalledTimes(1));
    const [first, second] = api.createReply.mock.calls;
    expect(second[1].id).toBe(first[1].id);
  });

  it('uses another id for the next reply after a success', async () => {
    const api = fakeMailApi();
    const onSent = vi.fn();
    render(<ReplyForm api={api} email={testEmail()} onSent={onSent} />);

    type(TEXT);
    fireEvent.click(sendButton());
    await waitFor(() => expect(onSent).toHaveBeenCalledTimes(1));
    type('<p>Second</p>');
    fireEvent.click(sendButton());
    await waitFor(() => expect(onSent).toHaveBeenCalledTimes(2));

    const [first, second] = api.createReply.mock.calls;
    expect(second[1].id).not.toBe(first[1].id);
  });

  it('refuses a reply that is too long', () => {
    const api = fakeMailApi();
    render(<ReplyForm api={api} email={testEmail()} onSent={() => undefined} />);

    type(`<p>${'a'.repeat(100000)}</p>`);
    fireEvent.click(sendButton());

    expect(screen.getByText('The reply is too long. Shorten it.')).toBeTruthy();
    expect(api.createReply).not.toHaveBeenCalled();
  });

  it('shows a notice and no editor for an email without an inbox address', () => {
    render(
      <ReplyForm
        api={fakeMailApi()}
        email={testEmail({ inboxAddress: null })}
        onSent={() => undefined}
      />,
    );

    expect(
      screen.getByText(
        'This email came to no address of the mail domain, so a reply has no sender address.',
      ),
    ).toBeTruthy();
    expect(screen.queryByLabelText('Reply text')).toBeNull();
  });

  it('shows the sender and the receiver of the reply', () => {
    render(
      <ReplyForm
        api={fakeMailApi()}
        email={testEmail({ counterpart: 'reply@example.test' })}
        onSent={() => undefined}
      />,
    );

    expect(screen.getByText('From: info@mail.example.test')).toBeTruthy();
    expect(screen.getByText('To: reply@example.test')).toBeTruthy();
    expect(screen.getByTitle('Quoted email')).toBeTruthy();
  });
});

import { vi, type Mock } from 'vitest';
import type { Email, EmailSummary, MailApi, MailSetup, SentReply } from './types.js';

export function testEmailSummary(change: Partial<EmailSummary> = {}): EmailSummary {
  return {
    id: 'm1',
    direction: 'received',
    kind: 'received',
    from: 'anna@example.test',
    fromName: 'Anna Berg',
    to: ['info@mail.example.test'],
    replyTo: [],
    counterpart: 'anna@example.test',
    inboxAddress: 'info@mail.example.test',
    subject: 'Question about a savings account',
    at: '2026-11-20T09:00:00Z',
    read: false,
    attachmentCount: 0,
    replyCount: 0,
    ...change,
  };
}

export function testEmail(change: Partial<Email> = {}): Email {
  return {
    ...testEmailSummary(),
    cc: [],
    text: 'Hello, we have a question.',
    html: '<p>Hello, <b>we</b> have a question.</p>',
    attachments: [],
    replies: [],
    inReplyToId: null,
    staffEmail: null,
    ...change,
  };
}

export function testReply(change: Partial<SentReply> = {}): SentReply {
  return {
    id: 'r1',
    from: 'info@mail.example.test',
    to: ['anna@example.test'],
    html: '<p>Thank you for your question.</p>',
    at: '2026-11-26T08:15:00Z',
    staffEmail: 'admin@example.test',
    ...change,
  };
}

export type FakeMailApi = { [K in keyof MailApi]: Mock<NonNullable<MailApi[K]>> };

// fakeMailApi answers each call with a test value. A test replaces a call with mockResolvedValue and the like.
export function fakeMailApi(): FakeMailApi {
  return {
    listEmails: vi.fn<MailApi['listEmails']>(async () => ({ items: [], total: 0 })),
    countUnreadEmails: vi.fn<MailApi['countUnreadEmails']>(async () => 0),
    getEmail: vi.fn<MailApi['getEmail']>(async (id) => testEmail({ id })),
    markEmailRead: vi.fn<MailApi['markEmailRead']>(async () => undefined),
    downloadEmailAttachment: vi.fn<MailApi['downloadEmailAttachment']>(
      async () => new Blob(['file bytes']),
    ),
    createReply: vi.fn<MailApi['createReply']>(async () => testReply()),
  };
}

export const KIND_LABELS = { received: 'Received', reply: 'Reply', outgoing: 'Outgoing' };

export function testSetup(api: FakeMailApi, change: Partial<MailSetup> = {}): MailSetup {
  return { api, kindLabels: KIND_LABELS, ...change };
}

// listOf is the answer of a list call with the given emails as its only page.
export function listOf(...items: EmailSummary[]) {
  return { items, total: items.length };
}

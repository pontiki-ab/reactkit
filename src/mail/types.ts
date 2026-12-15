import type { Page } from '../hooks/use-load-more.js';

export type EmailDirection = 'received' | 'sent';

export interface EmailSummary {
  id: string;
  direction: EmailDirection;
  kind: string;
  from: string;
  fromName?: string | null;
  to: string[];
  replyTo: string[];
  // counterpart is the outside address in lowercase. A reply goes to it.
  counterpart: string;
  // inboxAddress is the address of the mail domain that a received email came to. A reply goes out from it.
  inboxAddress?: string | null;
  subject?: string | null;
  at: string;
  read: boolean;
  // test marks an email to a test address that the API kept and did not send.
  test?: boolean;
  attachmentCount: number;
  replyCount: number;
}

export interface EmailAttachment {
  id: string;
  filename?: string | null;
  sizeBytes: number;
  // stored is false for a file that the API keeps only the metadata of.
  stored: boolean;
}

export interface SentReply {
  id: string;
  from: string;
  to: string[];
  html: string;
  at: string;
  staffEmail?: string | null;
}

export interface Email extends EmailSummary {
  cc: string[];
  text?: string | null;
  html?: string | null;
  attachments: EmailAttachment[];
  replies: SentReply[];
  inReplyToId?: string | null;
  staffEmail?: string | null;
}

export interface EmailFilter {
  direction?: EmailDirection;
  // The inbox filters on the kind reply only.
  kind?: 'reply'[];
  unread?: boolean;
  counterpart?: string;
  includeTest?: boolean;
}

// MailApi holds the calls of the mail endpoints of an app API. The functions of an app's API client fit it
// as they are.
export interface MailApi {
  listEmails: (filter: EmailFilter, offset: number) => Promise<Page<EmailSummary>>;
  countUnreadEmails: () => Promise<number>;
  // fetchEmails makes the API fetch new emails from its mail provider. An API that only gets its emails pushed
  // leaves it out.
  fetchEmails?: () => Promise<unknown>;
  getEmail: (id: string) => Promise<Email>;
  markEmailRead: (id: string) => Promise<unknown>;
  downloadEmailAttachment: (emailId: string, attachmentId: string) => Promise<Blob>;
  createReply: (emailId: string, input: { id: string; html: string }) => Promise<SentReply>;
}

// MailSetup is what both inbox pages need from the app.
export interface MailSetup {
  api: MailApi;
  // kindLabels names each kind of email of the app, such as reply or contact_form.
  kindLabels: Record<string, string>;
  // testEmails shows the switch that lists the test emails too. Only an API with test emails sets it.
  testEmails?: boolean;
}

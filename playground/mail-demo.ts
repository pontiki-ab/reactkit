import type { Email, MailApi, MailSetup, SentReply } from '@yama6a/reactkit/mail';

// The mail demo keeps its emails in memory. A reply lands on the email, and a read marks it.

const emails: Email[] = [
  {
    id: 'm3',
    direction: 'received',
    kind: 'contact_form',
    from: 'erik.lund@example.test',
    fromName: 'Erik Lund',
    to: ['support@shop.example.test'],
    replyTo: [],
    counterpart: 'erik.lund@example.test',
    inboxAddress: 'support@shop.example.test',
    subject: 'Order A-1041 arrived without the charger',
    at: new Date(Date.now() - 40 * 60_000).toISOString(),
    read: false,
    attachmentCount: 1,
    replyCount: 0,
    cc: [],
    text: null,
    html: '<p>Hello,</p><p>my order A-1041 came today, but the box had no charger. Can you send one?</p><p>Erik</p>',
    attachments: [{ id: 'a1', filename: 'box.jpg', sizeBytes: 482_000, stored: true }],
    replies: [],
    inReplyToId: null,
    staffEmail: null,
  },
  {
    id: 'm2',
    direction: 'sent',
    kind: 'reply',
    from: 'support@shop.example.test',
    fromName: null,
    to: ['anna.schmidt@example.test'],
    replyTo: [],
    counterpart: 'anna.schmidt@example.test',
    inboxAddress: null,
    subject: 'Re: Invoice for A-1042',
    at: new Date(Date.now() - 26 * 3600_000).toISOString(),
    read: true,
    attachmentCount: 0,
    replyCount: 0,
    cc: [],
    text: null,
    html: '<p>Hello Anna, the invoice is attached to your account page now.</p>',
    attachments: [],
    replies: [],
    inReplyToId: 'm1',
    staffEmail: 'anna@example.test',
  },
  {
    id: 'm1',
    direction: 'received',
    kind: 'received',
    from: 'anna.schmidt@example.test',
    fromName: 'Anna Schmidt',
    to: ['support@shop.example.test'],
    replyTo: [],
    counterpart: 'anna.schmidt@example.test',
    inboxAddress: 'support@shop.example.test',
    subject: 'Invoice for A-1042',
    at: new Date(Date.now() - 27 * 3600_000).toISOString(),
    read: true,
    attachmentCount: 0,
    replyCount: 1,
    cc: [],
    text: 'Hello,\nwhere do I find the invoice of order A-1042?\n\nAnna',
    html: null,
    attachments: [],
    replies: [],
    inReplyToId: null,
    staffEmail: null,
  },
];

function find(id: string): Email {
  const email = emails.find((e) => e.id === id);
  if (!email) throw new Error('This email does not exist.');
  return email;
}

const api: MailApi = {
  listEmails: async (filter, offset) => {
    const items = emails.filter(
      (e) =>
        (!filter.direction || e.direction === filter.direction) &&
        (!filter.unread || (e.direction === 'received' && !e.read)) &&
        (!filter.kind || filter.kind.includes(e.kind as 'reply')) &&
        (!filter.counterpart || e.counterpart === filter.counterpart),
    );
    return { items: items.slice(offset, offset + 50), total: items.length };
  },
  countUnreadEmails: async () => emails.filter((e) => e.direction === 'received' && !e.read).length,
  getEmail: async (id) => structuredClone(find(id)),
  markEmailRead: async (id) => {
    find(id).read = true;
  },
  downloadEmailAttachment: async () => new Blob(['demo file'], { type: 'image/jpeg' }),
  createReply: async (id, input) => {
    const email = find(id);
    const reply: SentReply = {
      id: input.id,
      from: email.inboxAddress ?? '',
      to: [email.counterpart],
      html: input.html,
      at: new Date().toISOString(),
      staffEmail: 'anna@example.test',
    };
    email.replies.push(reply);
    email.replyCount += 1;
    return reply;
  },
};

export const demoMail: MailSetup = {
  api,
  kindLabels: { received: 'Received', reply: 'Reply', contact_form: 'Contact form' },
};

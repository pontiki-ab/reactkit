'use client';

import { useLocale, type Locale } from '../locale/index.js';

export interface MailText {
  title: string;
  email: string;
  refresh: string;
  show: string;
  received: string;
  unread: string;
  replies: string;
  sent: string;
  all: string;
  showTests: string;
  withAddress: string;
  emptyReceived: string;
  emptyUnread: string;
  emptyReplies: string;
  emptySent: string;
  emptyAll: string;
  emptyAddress: string;
  from: string;
  to: string;
  cc: string;
  subject: string;
  when: string;
  kind: string;
  replyTo: string;
  receivedAt: string;
  sentBy: string;
  inReplyTo: string;
  answeredEmail: string;
  toAddress: string;
  oneFile: string;
  manyFiles: string;
  oneReply: string;
  manyReplies: string;
  noSubject: string;
  test: string;
  address: string;
  addressInvalid: string;
  filter: string;
  reset: string;
  emailFrom: string;
  noText: string;
  history: string;
  historyWith: string;
  showInList: string;
  filesTitle: string;
  download: string;
  downloadNamed: string;
  attachment: string;
  notStored: string;
  repliedLine: string;
  anAdmin: string;
  replyOf: string;
  reply: string;
  noInbox: string;
  replyTooLong: string;
  replySent: string;
  replyText: string;
  quoteBelow: string;
  quoted: string;
  sendReply: string;
  bold: string;
  italic: string;
  link: string;
  bulletList: string;
  numberedList: string;
  linkAddress: string;
  linkInvalid: string;
  apply: string;
  removeLink: string;
}

// The mail texts sit apart from the locale table, so an app without the inbox does not load them.
export const mailTexts: Record<Locale, MailText> = {
  en: {
    title: 'Mail',
    email: 'Email',
    refresh: 'Refresh',
    show: 'Show',
    received: 'Received',
    unread: 'Unread',
    replies: 'Replies',
    sent: 'Sent',
    all: 'All',
    showTests: 'Show tests',
    withAddress: 'Emails to and from {address}.',
    emptyReceived: 'No received emails yet.',
    emptyUnread: 'No unread emails.',
    emptyReplies: 'No replies yet.',
    emptySent: 'No sent emails yet.',
    emptyAll: 'No emails yet.',
    emptyAddress: 'No emails with {address} in this view.',
    from: 'From',
    to: 'To',
    cc: 'Cc',
    subject: 'Subject',
    when: 'When',
    kind: 'Kind',
    replyTo: 'Reply to',
    receivedAt: 'Received at',
    sentBy: 'Sent by',
    inReplyTo: 'In reply to',
    answeredEmail: 'the email that was answered',
    toAddress: 'To {address}',
    oneFile: '{count} file',
    manyFiles: '{count} files',
    oneReply: '{count} reply',
    manyReplies: '{count} replies',
    noSubject: '(no subject)',
    test: 'Test',
    address: 'Email address',
    addressInvalid: 'Enter an email address, such as anna@example.test.',
    filter: 'Filter',
    reset: 'Reset',
    emailFrom: 'Email from {address}',
    noText: 'This email has no text.',
    history: 'History',
    historyWith: 'History with {address}',
    showInList: 'Show in the mail list',
    filesTitle: 'Files',
    download: 'Download',
    downloadNamed: 'Download {name}',
    attachment: 'attachment',
    notStored: 'Too large to store. Not available.',
    repliedLine: '{staff} replied from {from} to {to}',
    anAdmin: 'An admin',
    replyOf: 'Reply of {time}',
    reply: 'Reply',
    noInbox: 'This email came to no address of the mail domain, so a reply has no sender address.',
    replyTooLong: 'The reply is too long. Shorten it.',
    replySent: 'Reply sent.',
    replyText: 'Reply text',
    quoteBelow: 'The original email stays below your text.',
    quoted: 'Quoted email',
    sendReply: 'Send reply',
    bold: 'Bold',
    italic: 'Italic',
    link: 'Link',
    bulletList: 'Bulleted list',
    numberedList: 'Numbered list',
    linkAddress: 'Address of the link',
    linkInvalid: 'The link must start with https://, http:// or mailto:.',
    apply: 'Apply',
    removeLink: 'Remove link',
  },
  de: {
    title: 'E-Mails',
    email: 'E-Mail',
    refresh: 'Aktualisieren',
    show: 'Anzeigen',
    received: 'Empfangen',
    unread: 'Ungelesen',
    replies: 'Antworten',
    sent: 'Gesendet',
    all: 'Alle',
    showTests: 'Tests zeigen',
    withAddress: 'E-Mails an und von {address}.',
    emptyReceived: 'Noch keine empfangenen E-Mails.',
    emptyUnread: 'Keine ungelesenen E-Mails.',
    emptyReplies: 'Noch keine Antworten.',
    emptySent: 'Noch keine gesendeten E-Mails.',
    emptyAll: 'Noch keine E-Mails.',
    emptyAddress: 'Keine E-Mails mit {address} in dieser Ansicht.',
    from: 'Von',
    to: 'An',
    cc: 'Cc',
    subject: 'Betreff',
    when: 'Wann',
    kind: 'Art',
    replyTo: 'Antwort an',
    receivedAt: 'Empfangen über',
    sentBy: 'Gesendet von',
    inReplyTo: 'Antwort auf',
    answeredEmail: 'die beantwortete E-Mail',
    toAddress: 'An {address}',
    oneFile: '{count} Datei',
    manyFiles: '{count} Dateien',
    oneReply: '{count} Antwort',
    manyReplies: '{count} Antworten',
    noSubject: '(kein Betreff)',
    test: 'Test',
    address: 'E-Mail-Adresse',
    addressInvalid: 'Gib eine E-Mail-Adresse ein, zum Beispiel anna@example.test.',
    filter: 'Filtern',
    reset: 'Zurücksetzen',
    emailFrom: 'E-Mail von {address}',
    noText: 'Diese E-Mail hat keinen Text.',
    history: 'Verlauf',
    historyWith: 'Verlauf mit {address}',
    showInList: 'In der E-Mail-Liste anzeigen',
    filesTitle: 'Dateien',
    download: 'Herunterladen',
    downloadNamed: '{name} herunterladen',
    attachment: 'anhang',
    notStored: 'Zu groß zum Speichern. Nicht verfügbar.',
    repliedLine: '{staff} hat von {from} an {to} geantwortet',
    anAdmin: 'Jemand aus dem Team',
    replyOf: 'Antwort vom {time}',
    reply: 'Antworten',
    noInbox:
      'Diese E-Mail kam an keine Adresse der Mail-Domain. Deshalb gibt es keinen Absender für eine Antwort.',
    replyTooLong: 'Die Antwort ist zu lang. Kürze sie.',
    replySent: 'Antwort gesendet.',
    replyText: 'Antworttext',
    quoteBelow: 'Die ursprüngliche E-Mail steht unter deinem Text.',
    quoted: 'Zitierte E-Mail',
    sendReply: 'Antwort senden',
    bold: 'Fett',
    italic: 'Kursiv',
    link: 'Link',
    bulletList: 'Aufzählung',
    numberedList: 'Nummerierte Liste',
    linkAddress: 'Adresse des Links',
    linkInvalid: 'Der Link muss mit https://, http:// oder mailto: beginnen.',
    apply: 'Übernehmen',
    removeLink: 'Link entfernen',
  },
  sv: {
    title: 'E-post',
    email: 'E-post',
    refresh: 'Uppdatera',
    show: 'Visa',
    received: 'Mottagna',
    unread: 'Olästa',
    replies: 'Svar',
    sent: 'Skickade',
    all: 'Alla',
    showTests: 'Visa tester',
    withAddress: 'E-post till och från {address}.',
    emptyReceived: 'Ingen mottagen e-post än.',
    emptyUnread: 'Ingen oläst e-post.',
    emptyReplies: 'Inga svar än.',
    emptySent: 'Ingen skickad e-post än.',
    emptyAll: 'Ingen e-post än.',
    emptyAddress: 'Ingen e-post med {address} i den här vyn.',
    from: 'Från',
    to: 'Till',
    cc: 'Kopia',
    subject: 'Ämne',
    when: 'När',
    kind: 'Typ',
    replyTo: 'Svara till',
    receivedAt: 'Mottaget på',
    sentBy: 'Skickat av',
    inReplyTo: 'Svar på',
    answeredEmail: 'mejlet som besvarades',
    toAddress: 'Till {address}',
    oneFile: '{count} fil',
    manyFiles: '{count} filer',
    oneReply: '{count} svar',
    manyReplies: '{count} svar',
    noSubject: '(inget ämne)',
    test: 'Test',
    address: 'E-postadress',
    addressInvalid: 'Ange en e-postadress, till exempel anna@example.test.',
    filter: 'Filtrera',
    reset: 'Återställ',
    emailFrom: 'Mejl från {address}',
    noText: 'Det här mejlet har ingen text.',
    history: 'Historik',
    historyWith: 'Historik med {address}',
    showInList: 'Visa i e-postlistan',
    filesTitle: 'Filer',
    download: 'Ladda ner',
    downloadNamed: 'Ladda ner {name}',
    attachment: 'bilaga',
    notStored: 'För stor för att sparas. Inte tillgänglig.',
    repliedLine: '{staff} svarade från {from} till {to}',
    anAdmin: 'En admin',
    replyOf: 'Svar från {time}',
    reply: 'Svara',
    noInbox:
      'Det här mejlet kom inte till någon adress i e-postdomänen. Därför har ett svar ingen avsändare.',
    replyTooLong: 'Svaret är för långt. Korta ner det.',
    replySent: 'Svaret har skickats.',
    replyText: 'Svarstext',
    quoteBelow: 'Det ursprungliga mejlet står under din text.',
    quoted: 'Citerat mejl',
    sendReply: 'Skicka svar',
    bold: 'Fet',
    italic: 'Kursiv',
    link: 'Länk',
    bulletList: 'Punktlista',
    numberedList: 'Numrerad lista',
    linkAddress: 'Länkens adress',
    linkInvalid: 'Länken måste börja med https://, http:// eller mailto:.',
    apply: 'Använd',
    removeLink: 'Ta bort länken',
  },
};

export function useMailText(): MailText {
  return mailTexts[useLocale()];
}

// fill puts each value into its {name} slot of a text.
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (slot, name: string) =>
    name in values ? String(values[name]) : slot,
  );
}

// countText picks the text for one or for several and puts the count into it.
export function countText(count: number, one: string, many: string): string {
  return fill(count === 1 ? one : many, { count });
}

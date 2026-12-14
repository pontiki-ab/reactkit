import { DOMSerializer, DOMParser as SchemaParser, type Node } from '@tiptap/pm/model';
import { getSchema } from '@tiptap/react';
import { quoteExtensions } from './editor-extensions.js';
import type { Email } from './types.js';

const MAX_QUOTE = 20000;

const schema = getSchema(quoteExtensions);

function escape(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function textHtml(text: string): string {
  return text
    .replaceAll('\r\n', '\n')
    .split(/\n\s*\n/)
    .map((p) => `<p>${escape(p).replaceAll('\n', '<br>')}</p>`)
    .join('');
}

function cut(doc: Node): Node {
  let left = MAX_QUOTE;
  let end = 0;
  doc.descendants((node, pos) => {
    if (end > 0) return false;
    if (node.isText) {
      if (node.nodeSize > left) end = pos + left;
      left -= node.nodeSize;
    }
    return true;
  });
  if (end === 0) return doc;
  const short = doc.cut(0, end);
  return short.copy(
    short.content.addToEnd(schema.nodes.paragraph.create(null, schema.text('[...]'))),
  );
}

// quoteHtml builds the quote under a reply from the HTML part of the email, else from its plain text. It keeps
// only the tags of quoteExtensions, so the quote holds the tags that the API keeps in a reply.
export function quoteHtml(email: Pick<Email, 'html' | 'text' | 'at' | 'from'>): string {
  const page = new DOMParser().parseFromString(
    email.html || textHtml(email.text ?? ''),
    'text/html',
  );
  // ProseMirror reads tr, td and th as inline, so the cells of a table would run together.
  for (const cell of page.body.querySelectorAll('td, th')) cell.append(' ');
  for (const row of page.body.querySelectorAll('tr')) row.append(page.createElement('br'));
  const doc = cut(SchemaParser.fromSchema(schema).parse(page.body));
  const body = page.createElement('div');
  body.append(DOMSerializer.fromSchema(schema).serializeFragment(doc.content, { document: page }));
  return `<p>${email.at.slice(0, 10)}, ${escape(email.from)}:</p><blockquote>${body.innerHTML}</blockquote>`;
}

import { describe, expect, it } from 'vitest';
import { testEmail } from './mail.fake.js';
import { quoteHtml } from './quote.js';

// As Gmail writes it: bold and italic become asterisks in the plain text part, and a link loses its target.
const gmail = testEmail({
  html:
    '<div dir="ltr"><div>Hello,</div><div>this is <strong>important</strong> and <em>urgent</em>. ' +
    'More on <a href="https://example.test/info" rel="nofollow noopener" target="_blank">the page</a>.</div>' +
    '<ul><li>Point one</li><li>Point two</li></ul></div>',
  text: 'Hello,\nthis is *important* and *urgent*. More on the page.\n\n   - Point one\n   - Point two',
});

const ALLOWED = ['p', 'br', 'strong', 'b', 'em', 'i', 'ul', 'ol', 'li', 'blockquote', 'a'];

function tags(html: string): string[] {
  return [...html.matchAll(/<([a-z0-9]+)/g)].map((m) => m[1]);
}

describe('quoteHtml', () => {
  it('starts with the day in UTC and the sender, with no words', () => {
    const html = quoteHtml(testEmail({ at: '2026-11-28T23:30:00Z', from: 'anna@example.test' }));

    expect(html.startsWith('<p>2026-11-28, anna@example.test:</p><blockquote>')).toBe(true);
    expect(html.endsWith('</blockquote>')).toBe(true);
  });

  it('keeps bold, italic, the link and the list of the HTML part', () => {
    const html = quoteHtml(gmail);

    expect(html).toContain(
      '<blockquote><p>Hello,</p><p>this is <strong>important</strong> and <em>urgent</em>. More on ',
    );
    expect(html).toMatch(/<a [^>]*href="https:\/\/example.test\/info"[^>]*>the page<\/a>/);
    expect(html).toContain('<ul><li><p>Point one</p></li><li><p>Point two</p></li></ul>');
    expect(html).not.toContain('*');
  });

  it('quotes an email whose text and HTML parts are null', () => {
    expect(quoteHtml({ ...gmail, html: null, text: null }).endsWith('</blockquote>')).toBe(true);
  });

  it('quotes the plain text with its line breaks when the email has no HTML part', () => {
    const html = quoteHtml({ ...gmail, html: '' });

    expect(html).toContain(
      '<blockquote><p>Hello,<br>this is *important* and *urgent*. More on the page.</p>' +
        '<p>- Point one<br>- Point two</p></blockquote>',
    );
  });

  it('holds only the tags that the API keeps in a reply', () => {
    const html = quoteHtml(
      testEmail({
        html:
          '<h1>Titel</h1><p style="color:red"><span>x</span> <u>y</u> <code>z</code></p>' +
          '<table><tr><td>a</td></tr></table><p><img alt="" src="data:image/gif;base64,R0lGOD"></p>' +
          '<ol><li><b>b</b> <i>c</i></li></ol><blockquote><p>alt</p></blockquote><hr><pre>d</pre>',
      }),
    );

    expect(tags(html).filter((t) => !ALLOWED.includes(t))).toEqual([]);
    expect(html).not.toContain('style=');
    expect(html).toContain('<blockquote><p>alt</p></blockquote>');
  });

  it('keeps the text of a link with another scheme and drops its target', () => {
    const html = quoteHtml(testEmail({ html: '<p><a href="javascript:alert(1)">hier</a></p>' }));

    expect(html).toContain('<p>hier</p>');
    expect(html).not.toContain('javascript');
  });

  it('puts the cells of a table row apart and each row on its own line', () => {
    const html = quoteHtml(
      testEmail({
        html: '<table><tr><th>Ort</th><th>Nutzer</th></tr><tr><td>Berlin</td><td>40</td></tr></table>',
      }),
    );

    expect(html).toContain('<p>Ort Nutzer <br>Berlin 40 <br></p>');
  });

  it('escapes the text and the sender', () => {
    const html = quoteHtml(
      testEmail({ from: 'a"b@example.test', html: '', text: '<b>x</b> & "y"' }),
    );

    expect(html).toContain('a&quot;b@example.test:');
    expect(html).toContain('<p>&lt;b&gt;x&lt;/b&gt; &amp; "y"</p>');
  });

  it('cuts the text at 20000 characters', () => {
    const html = quoteHtml(testEmail({ html: '', text: 'a'.repeat(20001) }));

    expect(html).toContain(`<p>${'a'.repeat(20000)}</p><p>[...]</p>`);
    expect(html).not.toContain('a'.repeat(20001));
  });

  it('cuts the HTML at 20000 characters and closes its tags', () => {
    const html = quoteHtml(
      testEmail({ html: `<ul><li><b>${'a'.repeat(20001)}</b></li></ul><p>b</p>` }),
    );

    expect(html).toContain(
      `<ul><li><p><strong>${'a'.repeat(20000)}</strong></p></li></ul><p>[...]</p>`,
    );
    expect(html).not.toContain('<p>b</p>');
  });

  it('keeps a text of exactly 20000 characters whole', () => {
    expect(quoteHtml(testEmail({ html: '', text: 'a'.repeat(20000) }))).not.toContain('[...]');
  });
});

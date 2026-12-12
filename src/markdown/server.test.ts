import { describe, expect, it } from 'vitest';
import { renderMarkdown, type RenderOptions } from './server.js';

const SEB_SRC = '/bank-logos/seb/small.webp';
const LOGO_CLASS = 'inline align-middle mr-1 rounded';
const ALLOWED_ATTRIBUTES = new Set(['href', 'rel']);

// The image resolver of bolan-fe: an image source bank:<id> becomes the logo of that bank.
const bankLogos: RenderOptions['imageResolver'] = (src) => {
  if (!src.startsWith('bank:')) return null;
  const bankId = src.slice('bank:'.length);
  if (!bankId) return null;
  return {
    src: `/bank-logos/${encodeURIComponent(bankId)}/small.webp`,
    width: 20,
    height: 20,
    className: LOGO_CLASS,
  };
};

function render(markdown: string, imageResolver = bankLogos): string {
  return renderMarkdown(markdown, { siteUrl: 'https://www.bolanradar.example', imageResolver });
}

/** Parses the HTML like a browser and returns every element tag and attribute name in it. */
function parsed(html: string) {
  const body = new DOMParser().parseFromString(html, 'text/html').body;
  const elements = [...body.querySelectorAll('*')];
  return {
    body,
    text: body.textContent ?? '',
    tags: elements.map((el) => el.tagName.toLowerCase()),
    attributes: elements.flatMap((el) => el.getAttributeNames()),
  };
}

function expectOnlySafeAttributes(html: string) {
  for (const name of parsed(html).attributes) {
    expect(ALLOWED_ATTRIBUTES.has(name), `attribute ${name}`).toBe(true);
  }
}

describe('renderMarkdown', () => {
  it('renders the allowed markdown elements', () => {
    const html = render(
      [
        '## Heading',
        '',
        'Text with **bold**, *italic* and `code`.',
        '',
        '- one',
        '- two',
        '',
        '1. first',
        '',
        '> quote',
        '',
        '---',
        '',
        '```',
        'block',
        '```',
      ].join('\n'),
    );
    expect(html).toContain('<h2>Heading</h2>');
    expect(html).toContain('<strong>bold</strong>');
    expect(html).toContain('<em>italic</em>');
    expect(html).toContain('<code>code</code>');
    expect(html).toContain('<ul>\n<li>one</li>\n<li>two</li>\n</ul>');
    expect(html).toContain('<ol>\n<li>first</li>\n</ol>');
    expect(html).toContain('<blockquote>\n<p>quote</p>\n</blockquote>');
    expect(html).toContain('<hr />');
    expect(html).toContain('<pre><code>block\n</code></pre>');
  });

  it('renders a markdown table without alignment attributes', () => {
    const html = render('| Bank | Rate |\n|---|---:|\n| SBAB | 3,17 % |');
    expect(html).toContain('<th>Bank</th>');
    expect(html).toContain('<td>3,17 %</td>');
    expect(html).not.toContain('align');
  });

  it('maps h1 to h2 and h5 and h6 to h4', () => {
    expect(render('# Top')).toBe('<h2>Top</h2>\n');
    expect(render('##### Five')).toBe('<h4>Five</h4>\n');
    expect(render('###### Six')).toBe('<h4>Six</h4>\n');
    expect(render('### Three')).toBe('<h3>Three</h3>\n');
  });

  it('adds rel to external links and keeps own and site-relative links without rel', () => {
    expect(render('[Riksbanken](https://www.riksbank.se/sv/)')).toBe(
      '<p><a href="https://www.riksbank.se/sv/" rel="noopener noreferrer">Riksbanken</a></p>\n',
    );
    expect(render('[Historik](https://bolanradar.example/sv/historik)')).toBe(
      '<p><a href="https://bolanradar.example/sv/historik">Historik</a></p>\n',
    );
    expect(render('[Om oss](/sv/om-oss)')).toBe('<p><a href="/sv/om-oss">Om oss</a></p>\n');
    expect(render('[Mail](mailto:hej@bolanradar.example)')).toBe(
      '<p><a href="mailto:hej@bolanradar.example">Mail</a></p>\n',
    );
  });

  it('drops the link title attribute', () => {
    expect(render('[x](https://example.com "Title")')).not.toContain('title');
  });

  describe('XSS', () => {
    it('shows a script tag as text, also inside a paragraph', () => {
      expect(render('<script>alert(1)</script>')).toContain(
        '&lt;script&gt;alert(1)&lt;/script&gt;',
      );
      const html = render('Hello <script>alert(1)</script> world');
      expect(html).not.toContain('<script');
      expect(html).toContain('&lt;script&gt;');
    });

    it('shows an img tag with onerror as text', () => {
      const html = render('<img src=x onerror=alert(1)>');
      expect(html).not.toContain('<img');
      expect(html).toContain('&lt;img src=x onerror=alert(1)&gt;');
    });

    it('shows a raw HTML block as text', () => {
      const html = render('<div onclick="alert(1)">\n<b>bold</b>\n</div>');
      expect(parsed(html).tags).toEqual(['p']);
      expect(parsed(html).text).toContain('<div onclick="alert(1)">');
      expectOnlySafeAttributes(html);
    });

    it('shows an iframe and a style tag as text', () => {
      const html = render(
        '<iframe src="https://evil.example"></iframe>\n\n<style>body{display:none}</style>',
      );
      expect(html).not.toMatch(/<iframe|<style/);
    });

    it('removes javascript: links in any case', () => {
      for (const href of ['javascript:alert(1)', 'JaVaScRiPt:alert(1)', ' javascript:alert(1)']) {
        const html = render(`[click](${href})`);
        expect(html, href).not.toMatch(/href|javascript/i);
        expect(html, href).toContain('click');
      }
    });

    it('removes data:, vbscript: and protocol-relative links', () => {
      for (const href of [
        'data:text/html;base64,PHNjcmlwdD4=',
        'vbscript:msgbox(1)',
        '//evil.example',
      ]) {
        expect(render(`[x](${href})`), href).not.toContain('href');
      }
    });

    it('removes an entity-encoded javascript: link', () => {
      expect(render('[x](javascript&#58;alert(1))')).not.toMatch(/href="javascript/i);
    });

    it('removes every image that the resolver does not resolve', () => {
      for (const markdown of [
        '![alt](x" onerror="alert(1))',
        '![alt](https://example.com/x.png)',
        '![alt](data:image/png;base64,iVBORw0KGgo=)',
        `![alt](${SEB_SRC})`,
        '![alt](bank:)',
      ]) {
        const html = render(markdown);
        expect(parsed(html).tags, markdown).not.toContain('img');
        expectOnlySafeAttributes(html);
      }
    });

    it('renders no image without a resolver', () => {
      const html = renderMarkdown('![SEB](bank:seb)', { siteUrl: 'https://www.example.test' });
      expect(html).not.toContain('<img');
    });

    it('removes event attributes from autolinks', () => {
      expectOnlySafeAttributes(render('<https://example.com/" onmouseover="alert(1)>'));
    });

    it('allows no other tags than the allow list', () => {
      const html = render(
        '~~gone~~ <u>u</u> <span style="color:red">s</span>\n\n- [ ] task\n\n<svg onload=alert(1)>',
      );
      for (const tag of parsed(html).tags) {
        expect(['p', 'ul', 'li'], tag).toContain(tag);
      }
      expectOnlySafeAttributes(html);
    });
  });

  describe('resolved images', () => {
    function firstImage(html: string) {
      return parsed(html).body.querySelector('img');
    }

    it('renders the image of the resolver with its size, class and alt text', () => {
      const html = render('![SEB](bank:seb) SEB');
      const img = firstImage(html);
      expect(img?.getAttribute('src')).toBe(SEB_SRC);
      expect(img?.getAttribute('alt')).toBe('SEB');
      expect(img?.getAttribute('width')).toBe('20');
      expect(img?.getAttribute('height')).toBe('20');
      expect(img?.getAttribute('loading')).toBe('lazy');
      expect(img?.getAttribute('class')).toBe(LOGO_CLASS);
      expect(img?.getAttributeNames().sort()).toEqual(
        ['alt', 'class', 'height', 'loading', 'src', 'width'].sort(),
      );
      expect(parsed(html).text.trim()).toBe('SEB');
    });

    it('keeps a source the resolver encodes in one path segment', () => {
      const img = firstImage(render('![x](bank:a"/../rates)'));
      expect(img?.getAttribute('src')).toBe('/bank-logos/a%22%2F..%2Frates/small.webp');
    });

    it('drops an onerror attribute from the alt text and from raw HTML', () => {
      for (const markdown of [
        '![x" onerror="alert(1)](bank:seb)',
        `<img src="${SEB_SRC}" onerror="alert(1)">`,
      ]) {
        const html = render(markdown);
        expect(parsed(html).attributes, markdown).not.toContain('onerror');
      }
    });

    it('renders an image inside a table cell', () => {
      const html = render('| Bank | Rate |\n|---|---:|\n| ![SEB](bank:seb) SEB | 3,34 % |');
      const cell = parsed(html).body.querySelector('tbody td');
      expect(cell?.querySelector('img')?.getAttribute('src')).toBe(SEB_SRC);
      expect(cell?.textContent?.trim()).toBe('SEB');
    });
  });
});

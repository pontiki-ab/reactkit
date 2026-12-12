import { Marked, type Tokens } from 'marked';
import sanitizeHtml from 'sanitize-html';

const ALLOWED_TAGS = [
  'h2',
  'h3',
  'h4',
  'p',
  'strong',
  'em',
  'a',
  'ul',
  'ol',
  'li',
  'blockquote',
  'table',
  'thead',
  'tbody',
  'tr',
  'th',
  'td',
  'code',
  'pre',
  'br',
  'hr',
];

// A link keeps its target only when it is a web address, a mail address or a path on this site.
const SAFE_HREF = /^(https?:\/\/|mailto:|\/(?!\/))/i;

export interface ResolvedImage {
  src: string;
  width: number;
  height: number;
  className?: string;
}

export interface RenderOptions {
  // siteUrl is the address of the site, such as https://www.example.com. A link to another host gets
  // rel="noopener noreferrer". The host with and without www. counts as the same site.
  siteUrl: string;
  // imageResolver turns the source of a Markdown image into an image of the site, or null to drop it.
  // Without it, no image renders.
  imageResolver?: (src: string, alt: string) => ResolvedImage | null;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function hostOf(url: string): string {
  return new URL(url).hostname.replace(/^www\./, '');
}

function isExternal(href: string, siteHost: string): boolean {
  if (!/^https?:/i.test(href)) return false;
  try {
    return hostOf(href) !== siteHost;
  } catch {
    return true;
  }
}

/**
 * Renders Markdown, such as an article body, to HTML that is safe to put in the page. Only the tags of
 * an article survive, and a link keeps only an http, https, mailto or site-relative target. The h1 of
 * the page is the article title, so a `#` heading becomes an h2. Raw HTML shows as text. An image
 * renders only when imageResolver resolves its source.
 */
export function renderMarkdown(source: string, { siteUrl, imageResolver }: RenderOptions): string {
  const siteHost = hostOf(siteUrl);
  // The sanitizer keeps an img only with a source that the resolver returned in this render.
  const images = new Set<string>();
  const imageClasses = new Set<string>();

  const marked = new Marked({
    gfm: true,
    renderer: {
      html({ text, block }: Tokens.HTML | Tokens.Tag) {
        return block ? `<p>${escapeHtml(text.trim())}</p>\n` : escapeHtml(text);
      },
      image({ href, text }: Tokens.Image) {
        const image = imageResolver?.(href, text);
        if (!image) return '';
        images.add(image.src);
        image.className?.split(' ').forEach((name) => imageClasses.add(name));
        const className = image.className ? ` class="${escapeHtml(image.className)}"` : '';
        return `<img src="${escapeHtml(image.src)}" width="${image.width}" height="${image.height}" alt="${escapeHtml(text)}" loading="lazy"${className}>`;
      },
    },
  });

  const html = marked.parse(source, { async: false });
  return sanitizeHtml(html, {
    allowedTags: [...ALLOWED_TAGS, 'img'],
    allowedAttributes: {
      a: ['href', 'rel'],
      img: ['src', 'width', 'height', 'alt', 'loading', 'class'],
    },
    allowedClasses: { img: [...imageClasses] },
    exclusiveFilter: (frame) => frame.tag === 'img' && !images.has(frame.attribs.src ?? ''),
    allowedSchemes: ['http', 'https', 'mailto'],
    allowProtocolRelative: false,
    disallowedTagsMode: 'discard',
    transformTags: {
      h1: 'h2',
      h5: 'h4',
      h6: 'h4',
      a: (_tagName, attribs) => {
        const href = attribs.href ?? '';
        const safe: sanitizeHtml.Attributes = {};
        if (SAFE_HREF.test(href)) {
          safe.href = href;
          if (isExternal(href, siteHost)) safe.rel = 'noopener noreferrer';
        }
        return { tagName: 'a', attribs: safe };
      },
    },
  });
}

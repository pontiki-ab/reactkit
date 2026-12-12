import { describe, expect, it } from 'vitest';
import { createSeo } from './create-seo.js';

type Locale = 'sv' | 'en';
type Href = '/' | '/om-oss' | { pathname: '/nyheter/[slug]'; params: { slug: string } };

const PATHS: Record<Locale, Record<'/' | '/om-oss' | '/nyheter', string>> = {
  sv: { '/': '/sv', '/om-oss': '/sv/om-oss', '/nyheter': '/sv/nyheter' },
  en: { '/': '/en', '/om-oss': '/en/about', '/nyheter': '/en/news' },
};

// The route table of a next-intl site with one translated path per locale.
function getPathname({ locale, href }: { locale: Locale; href: Href }): string {
  if (typeof href === 'string') return PATHS[locale][href];
  return `${PATHS[locale]['/nyheter']}/${href.params.slug}`;
}

function seoWith(indexable = true) {
  return createSeo({
    siteUrl: 'https://sparfyren.example.test',
    locales: ['sv', 'en'],
    defaultLocale: 'sv',
    languageTags: { sv: 'sv-SE', en: 'en-GB' },
    getPathname,
    brandName: 'Sparfyren',
    indexable,
    ogImage: (locale) => ({
      url: `https://sparfyren.example.test/${locale}/opengraph-image`,
      width: 1200,
      height: 630,
    }),
  });
}

const seo = seoWith();

describe('brandedTitle', () => {
  it('appends the brand when the title stays within 60 characters', () => {
    expect(seo.brandedTitle('Om oss')).toBe('Om oss | Sparfyren');
  });

  it('keeps a long title as it is', () => {
    const long = 'x'.repeat(55);
    expect(seo.brandedTitle(long)).toBe(long);
  });
});

describe('alternateUrls', () => {
  it('points x-default at the default locale', () => {
    expect(seo.alternateUrls('/om-oss')).toEqual({
      sv: 'https://sparfyren.example.test/sv/om-oss',
      en: 'https://sparfyren.example.test/en/about',
      'x-default': 'https://sparfyren.example.test/sv/om-oss',
    });
  });

  it('takes a page per locale', () => {
    const urls = seo.alternateUrls((locale) => ({
      pathname: '/nyheter/[slug]',
      params: { slug: `slug-${locale}` },
    }));
    expect(urls.en).toBe('https://sparfyren.example.test/en/news/slug-en');
    expect(urls.sv).toBe('https://sparfyren.example.test/sv/nyheter/slug-sv');
  });
});

describe('pageUrl', () => {
  it('builds the translated path of each locale', () => {
    expect(seo.pageUrl('sv', '/om-oss')).toBe('https://sparfyren.example.test/sv/om-oss');
    expect(seo.pageUrl('en', '/om-oss')).toBe('https://sparfyren.example.test/en/about');
  });
});

describe('pageMetadata', () => {
  const input = { href: '/om-oss', title: 'Om oss', description: 'Beskrivning' } as const;

  it('sets canonical, hreflang and Open Graph for the current locale', () => {
    const metadata = seo.pageMetadata({ ...input, locale: 'en' });
    expect(metadata.title).toBe('Om oss | Sparfyren');
    expect(metadata.alternates?.canonical).toBe('https://sparfyren.example.test/en/about');
    expect(metadata.alternates?.languages).toMatchObject({
      sv: 'https://sparfyren.example.test/sv/om-oss',
      en: 'https://sparfyren.example.test/en/about',
      'x-default': 'https://sparfyren.example.test/sv/om-oss',
    });
    expect(metadata.openGraph).toMatchObject({
      url: 'https://sparfyren.example.test/en/about',
      locale: 'en_GB',
      alternateLocale: ['sv_SE'],
      siteName: 'Sparfyren',
      type: 'website',
    });
    expect(metadata.twitter).toMatchObject({ card: 'summary_large_image', title: 'Om oss' });
    expect(metadata.robots).toBeUndefined();
  });

  it('adds noindex when the page is not indexable', () => {
    const metadata = seo.pageMetadata({ ...input, locale: 'sv', indexable: false });
    expect(metadata.robots).toEqual({ index: false, follow: false });
  });

  it('adds noindex to every page while the site is not indexable', () => {
    expect(seoWith(false).pageMetadata({ ...input, locale: 'sv' }).robots).toEqual({
      index: false,
      follow: false,
    });
  });

  it('uses the default card unless the page names its own', () => {
    expect(seo.pageMetadata({ ...input, locale: 'en' }).openGraph?.images).toEqual([
      { url: 'https://sparfyren.example.test/en/opengraph-image', width: 1200, height: 630 },
    ]);
    const own = { url: 'https://sparfyren.example.test/own.png', width: 600, height: 315 };
    expect(seo.pageMetadata({ ...input, locale: 'en', ogImage: own }).openGraph?.images).toEqual([
      own,
    ]);
  });
});

describe('sitemapEntries', () => {
  it('gives one row per locale with the alternates of all', () => {
    const rows = seo.sitemapEntries('/om-oss', { priority: 0.5, changeFrequency: 'monthly' });
    expect(rows.map((row) => row.url)).toEqual([
      'https://sparfyren.example.test/sv/om-oss',
      'https://sparfyren.example.test/en/about',
    ]);
    expect(rows[0].alternates?.languages).toMatchObject({ en: rows[1].url, sv: rows[0].url });
  });

  it('leaves lastModified out when the data has none', () => {
    const [row] = seo.sitemapEntries('/om-oss', {
      priority: 0.5,
      changeFrequency: 'monthly',
      lastModified: null,
    });
    expect(row).not.toHaveProperty('lastModified');
  });

  it('takes a page per locale and its change time', () => {
    const rows = seo.sitemapEntries(
      (locale) => ({ pathname: '/nyheter/[slug]', params: { slug: `slug-${locale}` } }),
      { priority: 0.5, changeFrequency: 'monthly', lastModified: '2026-12-01T00:00:00Z' },
    );
    expect(rows.map((row) => row.url)).toEqual([
      'https://sparfyren.example.test/sv/nyheter/slug-sv',
      'https://sparfyren.example.test/en/news/slug-en',
    ]);
    expect(rows[0].lastModified).toBe('2026-12-01T00:00:00Z');
  });
});

describe('a route table without next-intl', () => {
  it('takes a key of the table as href', () => {
    const table = { de: { contact: '/de/kontakt/' }, en: { contact: '/en/contact/' } } as const;
    const site = createSeo({
      siteUrl: 'https://gooodlet.example.test',
      locales: ['de', 'en'],
      defaultLocale: 'de',
      languageTags: { de: 'de-DE', en: 'en-US' },
      getPathname: ({ locale, href }: { locale: 'de' | 'en'; href: 'contact' }) =>
        table[locale][href],
      brandName: 'gooodlet',
      indexable: true,
    });
    const metadata = site.pageMetadata({
      locale: 'de',
      href: 'contact',
      title: 'Kontakt',
      description: 'Text',
    });
    expect(metadata.alternates?.canonical).toBe('https://gooodlet.example.test/de/kontakt/');
    expect(metadata.openGraph).not.toHaveProperty('images');
  });
});

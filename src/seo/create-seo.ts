import type { Metadata, MetadataRoute } from 'next';

// Google cuts a longer title in its search results.
const MAX_TITLE_LENGTH = 60;

export interface OgImage {
  url: string;
  width: number;
  height: number;
  alt?: string;
}

export interface SeoConfig<L extends string, H> {
  // siteUrl is the origin without a trailing slash, such as https://www.example.com.
  siteUrl: string;
  locales: readonly L[];
  defaultLocale: L;
  // languageTags maps each locale to its BCP 47 tag, such as sv to sv-SE.
  languageTags: Record<L, string>;
  // getPathname returns the path of a page in one locale. next-intl's getPathname fits as it is.
  getPathname: (args: { locale: L; href: H }) => string;
  brandName: string;
  // indexable is the switch of the whole site. While it is false, every page says noindex.
  indexable: boolean;
  // ogImage is the share card of a page that names none of its own.
  ogImage?: (locale: L) => OgImage;
}

// LocalizedHref is a page, or a function that names it per locale, such as an article with a slug per
// language.
export type LocalizedHref<L extends string, H> = H | ((locale: L) => H);

export interface PageMetadataInput<L extends string, H> {
  locale: L;
  href: LocalizedHref<L, H>;
  title: string;
  description: string;
  indexable?: boolean;
  type?: 'website' | 'article';
  ogImage?: OgImage;
}

export interface SitemapOptions {
  priority: number;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;
  // lastModified is the time of the last change of the content. Leave it out when the data has none.
  lastModified?: string | null;
}

export function createSeo<L extends string, H>(config: SeoConfig<L, H>) {
  const { siteUrl, locales, defaultLocale, languageTags, getPathname, brandName } = config;

  function hrefIn(href: LocalizedHref<L, H>, locale: L): H {
    return typeof href === 'function' ? (href as (locale: L) => H)(locale) : href;
  }

  function ogLocale(locale: L): string {
    return languageTags[locale].replace('-', '_');
  }

  function brandedTitle(title: string): string {
    const branded = `${title} | ${brandName}`;
    return branded.length <= MAX_TITLE_LENGTH ? branded : title;
  }

  function pageUrl(locale: L, href: H): string {
    return `${siteUrl}${getPathname({ locale, href })}`;
  }

  function alternateUrls(href: LocalizedHref<L, H>): Record<string, string> {
    const languages: Record<string, string> = {};
    for (const locale of locales) {
      languages[locale] = pageUrl(locale, hrefIn(href, locale));
    }
    languages['x-default'] = languages[defaultLocale];
    return languages;
  }

  function pageMetadata(input: PageMetadataInput<L, H>): Metadata {
    const { locale, title, description, type = 'website' } = input;
    const languages = alternateUrls(input.href);
    const canonical = languages[locale];
    const image = input.ogImage ?? config.ogImage?.(locale);
    const indexable = config.indexable && (input.indexable ?? true);

    return {
      title: brandedTitle(title),
      description,
      ...(!indexable && { robots: { index: false, follow: false } }),
      alternates: { canonical, languages },
      openGraph: {
        title,
        description,
        url: canonical,
        siteName: brandName,
        locale: ogLocale(locale),
        alternateLocale: locales.filter((other) => other !== locale).map(ogLocale),
        type,
        ...(image && { images: [image] }),
      },
      twitter: { card: 'summary_large_image', title, description },
    };
  }

  function sitemapEntries(
    href: LocalizedHref<L, H>,
    { priority, changeFrequency, lastModified }: SitemapOptions,
  ): MetadataRoute.Sitemap {
    const languages = alternateUrls(href);
    return locales.map((locale) => ({
      url: languages[locale],
      ...(lastModified && { lastModified }),
      changeFrequency,
      priority,
      alternates: { languages },
    }));
  }

  return { brandedTitle, pageUrl, alternateUrls, pageMetadata, sitemapEntries };
}

export type Seo<L extends string, H> = ReturnType<typeof createSeo<L, H>>;

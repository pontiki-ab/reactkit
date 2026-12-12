import type { MetadataRoute } from 'next';

// robots is the answer of app/robots.ts. While the site is not indexable it turns every crawler away.
export function robots({
  indexable,
  sitemapUrl,
}: {
  indexable: boolean;
  sitemapUrl: string;
}): MetadataRoute.Robots {
  if (!indexable) {
    return { rules: { userAgent: '*', disallow: '/' } };
  }
  return { rules: { userAgent: '*', allow: '/' }, sitemap: sitemapUrl };
}

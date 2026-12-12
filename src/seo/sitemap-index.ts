import { escapeXml, xmlDocument } from './xml.js';

// sitemapIndex writes the index of the section sitemaps, because Next.js writes the sections but not
// the index. Serve it with Content-Type application/xml; charset=utf-8.
export function sitemapIndex(sitemapUrls: string[]): string {
  return xmlDocument([
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapUrls.map((url) => `  <sitemap><loc>${escapeXml(url)}</loc></sitemap>`),
    '</sitemapindex>',
  ]);
}

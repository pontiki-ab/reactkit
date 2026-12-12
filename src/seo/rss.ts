import { escapeXml, xmlDocument } from './xml.js';

export interface RssChannel {
  title: string;
  description: string;
  // link is the absolute URL of the page that lists the items.
  link: string;
  // selfUrl is the absolute URL of the feed itself.
  selfUrl: string;
  // language is a BCP 47 tag, such as sv-SE.
  language: string;
}

export interface RssItem {
  title: string;
  // link is the absolute URL of the item. It is the guid too.
  link: string;
  // published is an ISO 8601 time.
  published: string;
  description: string;
  categories?: string[];
}

function rssItem(item: RssItem): string {
  const link = escapeXml(item.link);
  return [
    '    <item>',
    `      <title>${escapeXml(item.title)}</title>`,
    `      <link>${link}</link>`,
    `      <guid isPermaLink="true">${link}</guid>`,
    `      <pubDate>${new Date(item.published).toUTCString()}</pubDate>`,
    `      <description>${escapeXml(item.description)}</description>`,
    ...(item.categories ?? []).map((name) => `      <category>${escapeXml(name)}</category>`),
    '    </item>',
  ].join('\n');
}

// rssFeed writes an RSS 2.0 feed. Serve it with Content-Type application/rss+xml; charset=utf-8.
export function rssFeed(channel: RssChannel, items: RssItem[]): string {
  return xmlDocument([
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(channel.title)}</title>`,
    `    <link>${escapeXml(channel.link)}</link>`,
    `    <description>${escapeXml(channel.description)}</description>`,
    `    <language>${escapeXml(channel.language)}</language>`,
    `    <atom:link href="${escapeXml(channel.selfUrl)}" rel="self" type="application/rss+xml"/>`,
    ...items.map(rssItem),
    '  </channel>',
    '</rss>',
  ]);
}

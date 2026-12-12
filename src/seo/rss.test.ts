import { describe, expect, it } from 'vitest';
import { rssFeed } from './rss.js';

const channel = {
  title: 'News',
  description: 'Savings news',
  link: 'https://sparfyren.example.test/en/news',
  selfUrl: 'https://sparfyren.example.test/en/news/rss.xml',
  language: 'en-GB',
};

const item = {
  title: 'Rate & rate',
  link: 'https://sparfyren.example.test/en/news/rate-and-rate',
  published: '2026-11-14T08:00:00Z',
  description: 'How the <rate> changes.',
  categories: ['Rates'],
};

describe('rssFeed', () => {
  it('writes the channel and one item per entry', () => {
    const xml = rssFeed(channel, [item]);
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"')).toBe(true);
    expect(xml).toContain('<language>en-GB</language>');
    expect(xml).toContain('<link>https://sparfyren.example.test/en/news</link>');
    expect(xml).toContain(
      '<atom:link href="https://sparfyren.example.test/en/news/rss.xml" rel="self" type="application/rss+xml"/>',
    );
    expect(xml).toContain(
      '<guid isPermaLink="true">https://sparfyren.example.test/en/news/rate-and-rate</guid>',
    );
    expect(xml).toContain('<pubDate>Sat, 14 Nov 2026 08:00:00 GMT</pubDate>');
    expect(xml).toContain('<category>Rates</category>');
  });

  it('escapes XML characters', () => {
    const xml = rssFeed(channel, [item]);
    expect(xml).toContain('<title>Rate &amp; rate</title>');
    expect(xml).toContain('<description>How the &lt;rate&gt; changes.</description>');
  });

  it('writes an empty channel without items', () => {
    expect(rssFeed(channel, [])).not.toContain('<item>');
  });
});

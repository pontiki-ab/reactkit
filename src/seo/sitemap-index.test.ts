import { describe, expect, it } from 'vitest';
import { sitemapIndex } from './sitemap-index.js';

describe('sitemapIndex', () => {
  it('lists one sitemap per URL', () => {
    expect(
      sitemapIndex([
        'https://sparfyren.example.test/sitemaps/sitemap/static.xml',
        'https://sparfyren.example.test/sitemaps/sitemap/news.xml?a=1&b=2',
      ]),
    ).toBe(
      [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        '  <sitemap><loc>https://sparfyren.example.test/sitemaps/sitemap/static.xml</loc></sitemap>',
        '  <sitemap><loc>https://sparfyren.example.test/sitemaps/sitemap/news.xml?a=1&amp;b=2</loc></sitemap>',
        '</sitemapindex>',
        '',
      ].join('\n'),
    );
  });
});

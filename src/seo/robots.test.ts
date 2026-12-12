import { describe, expect, it } from 'vitest';
import { robots } from './robots.js';

const sitemapUrl = 'https://sparfyren.example.test/sitemap.xml';

describe('robots', () => {
  it('disallows everything while the site is not indexable', () => {
    expect(robots({ indexable: false, sitemapUrl })).toEqual({
      rules: { userAgent: '*', disallow: '/' },
    });
  });

  it('allows crawlers and names the sitemap once the site is indexable', () => {
    expect(robots({ indexable: true, sitemapUrl })).toEqual({
      rules: { userAgent: '*', allow: '/' },
      sitemap: sitemapUrl,
    });
  });
});

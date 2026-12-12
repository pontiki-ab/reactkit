import type { Page, Route } from '@playwright/test';
import { describe, expect, it, vi } from 'vitest';
import { fakeTurnstile, jsonLd, jsonLdTypes } from './playwright.js';

function pageWith(blocks: string[]): Page {
  return {
    locator: () => ({ allTextContents: () => Promise.resolve(blocks) }),
  } as unknown as Page;
}

describe('jsonLd', () => {
  it('parses every block of the page', async () => {
    const page = pageWith([
      '{"@type":"Organization","name":"A"}',
      '{"@type":"NewsArticle","headline":"\\u003c/script>"}',
    ]);
    expect(await jsonLd(page)).toEqual([
      { '@type': 'Organization', name: 'A' },
      { '@type': 'NewsArticle', headline: '</script>' },
    ]);
    expect(await jsonLdTypes(page)).toEqual(['Organization', 'NewsArticle']);
  });
});

describe('fakeTurnstile', () => {
  it('answers the requests to Cloudflare with a script', async () => {
    const route = vi.fn<(pattern: string, handler: (route: Route) => unknown) => Promise<void>>();
    await fakeTurnstile({ route } as unknown as Page);
    expect(route.mock.calls[0][0]).toBe('https://challenges.cloudflare.com/**');

    const fulfill = vi.fn();
    await route.mock.calls[0][1]({ fulfill } as unknown as Route);
    expect(fulfill.mock.calls[0][0]).toMatchObject({ contentType: 'text/javascript' });
    expect(fulfill.mock.calls[0][0].body).toContain('window.turnstile');
  });
});

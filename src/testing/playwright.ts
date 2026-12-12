import { test as base, type Page } from '@playwright/test';

// test is the Playwright test of a site. Its page.goto also waits until the element with
// data-hydrated="true" shows, so no test clicks an element before React handles its events.
export const test = base.extend({
  page: async ({ page }, use) => {
    // A test run must not count as a visit in Umami.
    await page.route(/analytics\./, (route) => route.abort());

    const goto = page.goto.bind(page);
    page.goto = async (url, options) => {
      // networkidle is flaky when a page calls the API late.
      const response = await goto(url, { waitUntil: 'load', ...options });
      await page.waitForFunction(
        () => document.querySelector('[data-hydrated]')?.getAttribute('data-hydrated') === 'true',
        undefined,
        { timeout: 30000, polling: 100 },
      );
      // React can still flush effects after the marker is set, so wait two frames and 50 ms more.
      await page.evaluate(
        () =>
          new Promise<void>((resolve) => {
            requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(resolve, 50)));
          }),
      );
      return response;
    };

    // use is the fixture callback of Playwright, not a React hook.
    // eslint-disable-next-line react-hooks/rules-of-hooks
    await use(page);
  },
});

export { expect, type Browser, type Page } from '@playwright/test';

export type JsonLdNode = { '@type': string } & Record<string, unknown>;

// jsonLd returns every JSON-LD block of the page, parsed.
export async function jsonLd(page: Page): Promise<JsonLdNode[]> {
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  return blocks.map((text) => JSON.parse(text) as JsonLdNode);
}

// jsonLdTypes returns the @type of every JSON-LD block of the page.
export async function jsonLdTypes(page: Page): Promise<string[]> {
  return (await jsonLd(page)).map((node) => node['@type']);
}

// FAKE_TURNSTILE stands in for the script of Cloudflare, so a test needs no network. The widget
// solves at once, and a reset solves again with a new token, as the real widget does.
const FAKE_TURNSTILE = `
  let callback;
  let count = 0;
  const solve = () => setTimeout(() => callback('test-token-' + ++count), 0);
  window.turnstile = {
    render(_element, options) { callback = options.callback; solve(); return 'widget'; },
    reset() { solve(); },
    remove() {},
    getResponse() { return 'test-token-' + count; },
    isExpired() { return false; },
    execute() {},
  };
  const onload = new URL(document.currentScript.src).searchParams.get('onload');
  if (onload && window[onload]) window[onload]();
`;

// fakeTurnstile answers every request to Cloudflare with FAKE_TURNSTILE. The tokens are
// test-token-1, test-token-2 and so on.
export async function fakeTurnstile(page: Page): Promise<void> {
  await page.route('https://challenges.cloudflare.com/**', (route) =>
    route.fulfill({ contentType: 'text/javascript', body: FAKE_TURNSTILE }),
  );
}

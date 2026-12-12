import { afterEach, describe, expect, it, vi } from 'vitest';
import { findFixture, isMockMode, type MockRequest } from './mock.js';

describe('isMockMode', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('is on only for NEXT_PUBLIC_USE_MOCK_DATA=true', () => {
    expect(isMockMode()).toBe(false);
    vi.stubEnv('NEXT_PUBLIC_USE_MOCK_DATA', '1');
    expect(isMockMode()).toBe(false);
    vi.stubEnv('NEXT_PUBLIC_USE_MOCK_DATA', 'true');
    expect(isMockMode()).toBe(true);
  });
});

describe('findFixture', () => {
  const fixtures = {
    '/api/v1/siteInfo': { contactEmail: 'info@example.test' },
    '/api/v1/providers/{slug}/products': ({ params, query }: MockRequest) => ({
      slug: params.slug,
      lang: query.get('lang'),
    }),
  };

  it('answers a fixed path with its value', () => {
    expect(findFixture(fixtures, '/api/v1/siteInfo')).toEqual({
      contactEmail: 'info@example.test',
    });
  });

  it('passes the decoded path marks and the query to a fixture function', () => {
    expect(findFixture(fixtures, '/api/v1/providers/sv%20bank/products?lang=sv')).toEqual({
      slug: 'sv bank',
      lang: 'sv',
    });
  });

  it('matches a mark to one path segment and a dot to a dot', () => {
    expect(findFixture(fixtures, '/api/v1/providers/a/b/products')).toBeUndefined();
    expect(findFixture({ '/feed.xml': 'feed' }, '/feedxxml')).toBeUndefined();
    expect(findFixture({ '/feed.xml': 'feed' }, '/feed.xml')).toBe('feed');
  });
});

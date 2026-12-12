import { afterEach, describe, expect, it, vi } from 'vitest';
import type { MockRequest } from './mock.js';
import { ApiError } from './problem.js';
import { createServerClient } from './server.js';

const API = 'https://api.example.test';

function stubFetch(answer: Response | Error) {
  const fetchMock = vi.fn<typeof fetch>();
  if (answer instanceof Error) fetchMock.mockRejectedValue(answer);
  else fetchMock.mockResolvedValue(answer);
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

const client = createServerClient({
  baseUrl: () => API,
  fixtures: {
    '/api/v1/siteInfo': { contactEmail: 'info@example.test' },
    '/api/v1/news/{slug}': ({ params }: MockRequest) =>
      params.slug === 'known' ? { slug: 'known' } : undefined,
  },
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('get', () => {
  it('reads the JSON answer, sends no cookies and sets a timeout', async () => {
    const fetchMock = stubFetch(Response.json({ contactEmail: 'info@example.test' }));

    await expect(client.get('/api/v1/siteInfo')).resolves.toEqual({
      contactEmail: 'info@example.test',
    });

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(`${API}/api/v1/siteInfo`);
    expect(init?.credentials).toBe('omit');
    expect(init?.signal).toBeInstanceOf(AbortSignal);
    expect(init).not.toHaveProperty('next');
  });

  it('passes revalidate on to Next.js', async () => {
    const fetchMock = stubFetch(Response.json({}));
    const cached = createServerClient({ baseUrl: () => API, revalidate: 300 });

    await cached.get('/api/v1/rates');

    expect(fetchMock.mock.calls[0][1]).toMatchObject({ next: { revalidate: 300 } });
  });

  it('throws an ApiError with the status and the problem of a failed answer', async () => {
    stubFetch(Response.json({ status: 503, code: 'mail_not_sent' }, { status: 503 }));

    const error = await client.get('/api/v1/siteInfo').catch((e: unknown) => e);

    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ status: 503, problem: { code: 'mail_not_sent' } });
  });

  it('throws an ApiError with status 0 when no answer arrives', async () => {
    stubFetch(new TypeError('fetch failed'));

    await expect(client.get('/api/v1/siteInfo')).rejects.toMatchObject({ status: 0 });
  });

  it('throws an ApiError for an answer that is not JSON', async () => {
    stubFetch(new Response('<html>', { status: 200 }));

    await expect(client.get('/api/v1/siteInfo')).rejects.toBeInstanceOf(ApiError);
  });
});

describe('getOrNull', () => {
  it('returns null for a 404 and throws for another failure', async () => {
    stubFetch(new Response('', { status: 404 }));
    await expect(client.getOrNull('/api/v1/news/gone')).resolves.toBeNull();

    stubFetch(new Response('', { status: 500 }));
    await expect(client.getOrNull('/api/v1/news/gone')).rejects.toMatchObject({ status: 500 });
  });
});

describe('getFile', () => {
  it('returns the answer to stream, and null for a 404', async () => {
    const answer = new Response('png', { status: 200 });
    stubFetch(answer);
    await expect(client.getFile('/api/v1/images/a.png')).resolves.toBe(answer);

    stubFetch(new Response('', { status: 404 }));
    await expect(client.getFile('/api/v1/images/a.png')).resolves.toBeNull();
  });
});

describe('mock mode', () => {
  it('answers from the fixtures and calls no API', async () => {
    vi.stubEnv('NEXT_PUBLIC_USE_MOCK_DATA', 'true');
    const fetchMock = stubFetch(new Error('no network in mock mode'));

    await expect(client.get('/api/v1/siteInfo')).resolves.toEqual({
      contactEmail: 'info@example.test',
    });
    await expect(client.get('/api/v1/news/known?lang=sv')).resolves.toEqual({ slug: 'known' });
    await expect(client.getFile('/api/v1/images/a.png')).resolves.toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('answers 404 when a fixture has no answer or no fixture matches', async () => {
    vi.stubEnv('NEXT_PUBLIC_USE_MOCK_DATA', 'true');

    await expect(client.get('/api/v1/news/unknown')).rejects.toMatchObject({ status: 404 });
    await expect(client.getOrNull('/api/v1/nothing-here')).resolves.toBeNull();
  });
});

import { toast } from 'sonner';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  brokenResponse,
  FakeXhr,
  jsonResponse,
  mockFetch,
  problemResponse,
  sentRequest,
} from '../testing/index.js';
import { createClient } from './client.js';
import { ApiError } from './problem.js';

const API = 'https://api.example.test/api';
const TOKEN_KEY = 'test.sessionToken';

function errorToasts(): string[] {
  const messages: string[] = [];
  vi.spyOn(toast, 'error').mockImplementation((message) => {
    messages.push(String(message));
    return 0;
  });
  return messages;
}

const onUnauthorized = vi.fn();
const client = createClient({ baseUrl: API, auth: 'bearer', tokenKey: TOKEN_KEY, onUnauthorized });

beforeEach(() => {
  localStorage.setItem(TOKEN_KEY, 'test-token');
});

afterEach(() => {
  onUnauthorized.mockReset();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('request', () => {
  it('sends the stored token as a bearer token', async () => {
    const fetchMock = mockFetch(jsonResponse({ ok: true }));

    await expect(client.request('/things')).resolves.toEqual({ ok: true });

    const sent = sentRequest(fetchMock);
    expect(sent.url).toBe(`${API}/things`);
    expect(sent.method).toBe('GET');
    expect(sent.credentials).toBeUndefined();
    expect(sent.headers.Authorization).toBe('Bearer test-token');
    expect(sent.headers['Content-Type']).toBeUndefined();
  });

  it('sends no Authorization header without a token', async () => {
    client.clearToken();
    const fetchMock = mockFetch(jsonResponse({}));

    await client.request('/sessions', { method: 'POST', body: {} });

    expect(Object.keys(sentRequest(fetchMock).headers)).not.toContain('Authorization');
  });

  it('sends a JSON body with its content type and the headers of the caller', async () => {
    const fetchMock = mockFetch(jsonResponse({}));

    await client.request('/things', {
      method: 'POST',
      body: { name: 'Example' },
      headers: { 'Idempotency-Key': 'k1' },
    });

    const sent = sentRequest(fetchMock);
    expect(sent.headers['Content-Type']).toBe('application/json');
    expect(sent.headers['Idempotency-Key']).toBe('k1');
    expect(sent.body).toEqual({ name: 'Example' });
  });

  it('sends a FormData body as it is, without a content type', async () => {
    const fetchMock = mockFetch(jsonResponse({}));
    const form = new FormData();
    form.set('altEn', 'A bank');

    await client.request('/things', { method: 'POST', body: form });

    const init = fetchMock.mock.calls[0][1];
    expect(init?.body).toBe(form);
    expect(init?.headers).not.toHaveProperty('Content-Type');
  });

  it('returns undefined for 204 and for an empty 200 answer', async () => {
    mockFetch(new Response(null, { status: 204 }), new Response('', { status: 200 }));

    await expect(client.request('/x', { method: 'DELETE' })).resolves.toBeUndefined();
    await expect(client.request('/x', { method: 'PUT' })).resolves.toBeUndefined();
  });

  it('returns the body as text', async () => {
    mockFetch(new Response('<html>', { status: 200, headers: { 'Content-Type': 'text/plain' } }));

    await expect(client.request('/x', { text: true })).resolves.toBe('<html>');
  });

  it('turns an unreadable answer into an ApiError and an error toast', async () => {
    const toasts = errorToasts();
    mockFetch(new Response('<html>', { status: 200 }));

    const error = await client.request('/things').catch((e: unknown) => e);

    expect(error).toBeInstanceOf(ApiError);
    expect(toasts).toEqual(['The API sent an answer that the app cannot read.']);
  });

  it('turns a problem answer into an ApiError with the text of the status and a toast', async () => {
    const toasts = errorToasts();
    mockFetch(problemResponse(409, 'store: conflict'));

    const error = (await client
      .request('/x', { method: 'PUT' })
      .catch((e: unknown) => e)) as ApiError;

    expect(error.status).toBe(409);
    expect(error.message).toBe(
      'This conflicts with an existing entry. The name or ID may be taken, or something still uses this entry.',
    );
    expect(error.problem?.detail).toBe('store: conflict');
    expect(toasts).toEqual([error.message]);
  });

  it('picks the text by the problem code of the app and by the locale for the rest', async () => {
    const german = createClient({
      baseUrl: API,
      auth: 'bearer',
      tokenKey: TOKEN_KEY,
      locale: 'de',
      explain: (_, problem) =>
        problem?.code === 'exports_busy' ? 'Gerade laufen zu viele Exporte.' : undefined,
    });
    errorToasts();
    mockFetch(problemResponse(429, '', 'exports_busy'), problemResponse(429, '', 'rate_limited'));

    await expect(german.request('/x')).rejects.toThrow('Gerade laufen zu viele Exporte.');
    await expect(german.request('/x')).rejects.toThrow(
      'Das waren zu viele Anfragen. Warte eine Minute und versuch es noch einmal.',
    );
  });

  it('shows no toast for a quiet request', async () => {
    const toasts = errorToasts();
    mockFetch(problemResponse(403, ''));

    await expect(client.request('/things', { quiet: true })).rejects.toThrow(
      'You have no access to this.',
    );
    expect(toasts).toEqual([]);
  });

  it('reports a network failure as status 0', async () => {
    errorToasts();
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));

    const error = (await client.request('/things').catch((e: unknown) => e)) as ApiError;

    expect(error.status).toBe(0);
    expect(error.message).toBe('The API is not reachable. Check your connection.');
  });

  it('clears the token and calls onUnauthorized on a 401', async () => {
    const toasts = errorToasts();
    mockFetch(problemResponse(401, ''));

    await expect(client.request('/things', { quiet: true })).rejects.toMatchObject({
      status: 401,
    });

    expect(client.getToken()).toBeNull();
    expect(onUnauthorized).toHaveBeenCalledTimes(1);
    expect(toasts).toEqual([]);
  });

  it('keeps the token on a 403', async () => {
    errorToasts();
    mockFetch(problemResponse(403, ''));

    await expect(client.request('/things')).rejects.toMatchObject({ status: 403 });

    expect(client.getToken()).toBe('test-token');
    expect(onUnauthorized).not.toHaveBeenCalled();
  });
});

describe('a cookie client', () => {
  const reload = vi.fn();
  const onCookieUnauthorized = vi.fn();
  const cookieClient = createClient({
    baseUrl: API,
    auth: 'cookie',
    onUnauthorized: onCookieUnauthorized,
  });

  beforeEach(() => {
    vi.stubGlobal('location', { ...window.location, reload });
    reload.mockReset();
    onCookieUnauthorized.mockReset();
  });

  it('sends the cookies and no Authorization header', async () => {
    const fetchMock = mockFetch(jsonResponse({}));

    await cookieClient.request('/alerts');

    const sent = sentRequest(fetchMock);
    expect(sent.credentials).toBe('include');
    expect(Object.keys(sent.headers)).not.toContain('Authorization');
  });

  it('reloads once on a 401, and calls onUnauthorized on a second 401', async () => {
    errorToasts();
    mockFetch(problemResponse(401, ''), problemResponse(401, ''));

    await expect(cookieClient.request('/alerts')).rejects.toMatchObject({ status: 401 });
    expect(reload).toHaveBeenCalledTimes(1);
    expect(onCookieUnauthorized).not.toHaveBeenCalled();

    await expect(cookieClient.request('/alerts')).rejects.toMatchObject({ status: 401 });
    expect(reload).toHaveBeenCalledTimes(1);
    expect(onCookieUnauthorized).toHaveBeenCalledTimes(1);
  });

  it('reloads again after an answer that worked', async () => {
    errorToasts();
    mockFetch(problemResponse(401, ''), jsonResponse({}), problemResponse(401, ''));

    await cookieClient.request('/alerts').catch(() => undefined);
    await cookieClient.request('/alerts');
    await cookieClient.request('/alerts').catch(() => undefined);

    expect(reload).toHaveBeenCalledTimes(2);
  });
});

describe('download', () => {
  it('answers the body as a file', async () => {
    const fetchMock = mockFetch(jsonResponse({ a: 1 }));

    const blob = await client.download('/users/u1/export', { method: 'POST' });

    expect(blob.type).toBe('application/json');
    expect(await blob.text()).toBe('{"a":1}');
    const sent = sentRequest(fetchMock);
    expect(sent.method).toBe('POST');
    expect(sent.body).toBeUndefined();
    expect(sent.headers.Authorization).toBe('Bearer test-token');
  });

  it('turns an answer that breaks off into an ApiError and an error toast', async () => {
    const toasts = errorToasts();
    mockFetch(brokenResponse());

    const error = await client.download('/x', { method: 'POST' }).catch((e: unknown) => e);

    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ status: 0 });
    expect(toasts).toEqual(['The API is not reachable. Check your connection.']);
  });

  it('turns a problem answer into an ApiError and an error toast', async () => {
    const toasts = errorToasts();
    mockFetch(problemResponse(404, 'store: not found'));

    await expect(client.download('/x')).rejects.toMatchObject({ status: 404 });
    expect(toasts).toEqual(['This entry no longer exists. Reload the page.']);
  });
});

describe('upload', () => {
  const form = () => {
    const body = new FormData();
    body.append('file', new File(['x'], 'clip.mp4', { type: 'video/mp4' }));
    return body;
  };

  beforeEach(() => {
    vi.stubGlobal('XMLHttpRequest', FakeXhr);
  });

  it('sends the form with the bearer token and reports progress', async () => {
    FakeXhr.body = JSON.stringify({ id: 'e1' });
    const progress = vi.fn();
    const body = form();

    await expect(
      client.upload('/exercises/e1/video', body, { method: 'PUT', onProgress: progress }),
    ).resolves.toEqual({ id: 'e1' });

    expect(FakeXhr.last.method).toBe('PUT');
    expect(FakeXhr.last.url).toBe(`${API}/exercises/e1/video`);
    expect(FakeXhr.last.withCredentials).toBe(false);
    expect(FakeXhr.last.headers.Authorization).toBe('Bearer test-token');
    expect(FakeXhr.last.sent).toBe(body);
    expect(progress).toHaveBeenCalledWith(5, 10);
  });

  it('turns a problem answer into an ApiError with its text and no toast when quiet', async () => {
    const toasts = errorToasts();
    FakeXhr.status = 422;
    FakeXhr.body = JSON.stringify({ type: 'about:blank', title: 'Unprocessable', status: 422 });

    const error = (await client
      .upload('/exercises/e1/video', form(), { quiet: true })
      .catch((e: unknown) => e)) as ApiError;

    expect(error).toBeInstanceOf(ApiError);
    expect(error.status).toBe(422);
    expect(error.message).toBe('The API does not accept this input.');
    expect(toasts).toEqual([]);
  });

  it('reports a network failure as status 0 with a toast', async () => {
    const toasts = errorToasts();
    FakeXhr.hold = true;
    const result = client.upload('/x', form()).catch((e: unknown) => e);

    FakeXhr.last.onerror?.();

    expect(await result).toMatchObject({ status: 0 });
    expect(toasts).toEqual(['The API is not reachable. Check your connection.']);
  });
});

describe('authHeaders', () => {
  it('signs a fetch outside the client', () => {
    expect(client.authHeaders()).toEqual({ Authorization: 'Bearer test-token' });
    expect(createClient({ baseUrl: API, auth: 'cookie' }).authHeaders()).toEqual({});
  });
});

describe('the token store', () => {
  it('tells a subscriber about each change until it unsubscribes', async () => {
    const listener = vi.fn();
    const unsubscribe = client.subscribe(listener);

    client.setToken('next-token');
    mockFetch(problemResponse(401, ''));
    await client.request('/things', { quiet: true }).catch(() => undefined);
    unsubscribe();
    client.setToken('last-token');

    expect(listener).toHaveBeenCalledTimes(2);
    expect(localStorage.getItem(TOKEN_KEY)).toBe('last-token');
  });
});

import { describe, expect, it } from 'vitest';
import {
  brokenResponse,
  jsonResponse,
  later,
  mockFetch,
  mockRoutes,
  requestsTo,
  sentRequest,
  sentRequests,
} from './fetch.js';

const API = 'https://api.example.test/api';

describe('mockFetch', () => {
  it('answers the calls in order and records what they sent', async () => {
    const fetchMock = mockFetch(jsonResponse({ id: 1 }), jsonResponse({ id: 2 }, 201));

    await fetch(`${API}/v1/users`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Anna' }),
    });
    const second = await fetch(`${API}/v1/users/2`);

    expect(second.status).toBe(201);
    expect(sentRequest(fetchMock)).toEqual({
      url: `${API}/v1/users`,
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: { name: 'Anna' },
    });
    expect(sentRequests(fetchMock, 'POST')).toHaveLength(1);
  });

  it('keeps a form body as it was sent', async () => {
    const fetchMock = mockFetch(jsonResponse({}));
    const form = new FormData();

    await fetch(`${API}/v1/files`, { method: 'POST', body: form });

    expect(sentRequest(fetchMock).body).toBe(form);
  });

  it('types the body as the test names it', async () => {
    const fetchMock = mockFetch(jsonResponse({}));

    await fetch(`${API}/v1/users`, { method: 'POST', body: JSON.stringify({ name: 'Anna' }) });

    expect(sentRequest<{ name: string }>(fetchMock).body.name).toBe('Anna');
    expect(sentRequests<{ name: string }>(fetchMock)[0].body.name).toBe('Anna');
    expect(requestsTo<{ name: string }>(fetchMock, '/v1/users', 'POST')[0].body.name).toBe('Anna');
  });
});

describe('mockRoutes', () => {
  it('answers a route of the spec with its body or its Response, and anything else with 404', async () => {
    const fetchMock = mockRoutes({
      'GET /v1/users': [{ id: 1 }],
      'DELETE /v1/users/1': new Response(null, { status: 204 }),
    });

    await expect((await fetch(`${API}/v1/users`)).json()).resolves.toEqual([{ id: 1 }]);
    expect((await fetch(`${API}/v1/users/1`, { method: 'DELETE' })).status).toBe(204);
    const missing = await fetch(`${API}/v1/teams`);
    expect(missing.status).toBe(404);
    await expect(missing.json()).resolves.toMatchObject({ detail: 'GET /v1/teams' });

    expect(requestsTo(fetchMock, '/v1/users')).toHaveLength(1);
    expect(requestsTo(fetchMock, '/v1/users/1', 'DELETE')).toHaveLength(1);
  });

  it('holds an answer back until the test releases it', async () => {
    const slow = later({ id: 1 });
    mockRoutes({ 'GET /v1/me': slow.answer });

    let answered = false;
    const call = fetch(`${API}/v1/me`).then((r) => {
      answered = true;
      return r.json();
    });
    await Promise.resolve();
    expect(answered).toBe(false);

    slow.release();
    await expect(call).resolves.toEqual({ id: 1 });
  });
});

describe('a Request object', () => {
  it('answers a route and records the URL, method, headers and JSON body', async () => {
    const fetchMock = mockRoutes({ 'POST /v1/users': { id: 1 } });

    const answer = await fetch(
      new Request(`${API}/v1/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer t' },
        body: JSON.stringify({ name: 'Anna' }),
      }),
    );

    await expect(answer.json()).resolves.toEqual({ id: 1 });
    expect(sentRequest(fetchMock)).toMatchObject({
      url: `${API}/v1/users`,
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: 'Bearer t' },
      body: { name: 'Anna' },
    });
    expect(requestsTo(fetchMock, '/v1/users', 'POST')).toHaveLength(1);
  });

  it('records the body of a Request that mockFetch answers', async () => {
    const fetchMock = mockFetch(jsonResponse({}));

    await fetch(new Request(`${API}/v1/notes`, { method: 'PUT', body: 'plain text' }));

    expect(sentRequest(fetchMock).body).toBe('plain text');
    expect(sentRequest(fetchMock).method).toBe('PUT');
  });
});

describe('a relative URL', () => {
  it('resolves against the page', async () => {
    const fetchMock = mockRoutes({ 'GET /v1/me': { id: 1 } });

    await expect((await fetch('/api/v1/me')).json()).resolves.toEqual({ id: 1 });
    expect(requestsTo(fetchMock, '/v1/me')).toHaveLength(1);
  });
});

describe('brokenResponse', () => {
  it('breaks off while the body is read', async () => {
    await expect(brokenResponse().json()).rejects.toThrow();
  });
});

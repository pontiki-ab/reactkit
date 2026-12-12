import { vi } from 'vitest';

export function jsonResponse(body: unknown, status = 200, contentType = 'application/json') {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': contentType } });
}

// problemResponse answers with an RFC 9457 problem, as gokit writes it.
export function problemResponse(status: number, detail: string, code: string | null = null) {
  return jsonResponse(
    { type: 'about:blank', title: 'Error', status, detail, instance: null, code },
    status,
    'application/problem+json',
  );
}

// brokenResponse answers 200 with a first chunk of the body, then breaks off, as a dropped
// connection does.
export function brokenResponse(first = '{"user":') {
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(new TextEncoder().encode(first));
      controller.error(new TypeError('network error'));
    },
  });
  return new Response(body, { status: 200, headers: { 'Content-Type': 'application/json' } });
}

export type FetchMock = ReturnType<typeof vi.fn<typeof fetch>>;

// A generated client passes fetch a Request, whose body only an async read gets. mockFetch and
// mockRoutes read it before they answer, so sentRequest can return it.
const requestBodies = new WeakMap<Request, unknown>();

async function readRequestBody(input: RequestInfo | URL): Promise<void> {
  if (!(input instanceof Request) || input.body === null || requestBodies.has(input)) return;
  const copy = input.clone();
  const type = copy.headers.get('Content-Type') ?? '';
  if (type.startsWith('multipart/form-data')) {
    requestBodies.set(input, await copy.formData());
    return;
  }
  const text = await copy.text();
  requestBodies.set(input, type.includes('json') ? JSON.parse(text) : text);
}

// mockFetch answers the next calls of fetch with the responses in their order.
export function mockFetch(...responses: Response[]): FetchMock {
  const fetchMock = vi.fn<typeof fetch>();
  for (const response of responses) {
    fetchMock.mockImplementationOnce(async (input) => {
      await readRequestBody(input);
      return response;
    });
  }
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

function urlOf(input: RequestInfo | URL): string {
  return input instanceof Request ? input.url : String(input);
}

function methodOf(input: RequestInfo | URL, init: RequestInit | undefined): string {
  return init?.method ?? (input instanceof Request ? input.method : 'GET');
}

// apiPathOf drops the /api prefix of the app APIs, so a route key reads as the path in the spec. A
// relative URL resolves against the page, as in a browser.
function apiPathOf(url: string): string {
  return new URL(url, globalThis.location?.origin).pathname.replace(/^\/api/, '');
}

// mockRoutes answers each "METHOD /v1/path" with its JSON body, or with a Response that it holds,
// and anything else with 404. A body may be a promise, such as the answer of later.
export function mockRoutes(routes: Record<string, unknown>): FetchMock {
  const fetchMock = vi.fn<typeof fetch>(async (input, init) => {
    await readRequestBody(input);
    const key = `${methodOf(input, init)} ${apiPathOf(urlOf(input))}`;
    if (key in routes) {
      const answer = await routes[key];
      return answer instanceof Response ? answer : jsonResponse(answer);
    }
    return problemResponse(404, key);
  });
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

// Body is the type a test expects the body to have, such as SentRequest<{ id: string }>. The helpers do
// not check it.
export interface SentRequest<Body = unknown> {
  url: string;
  // method is GET when the call names none, as in fetch.
  method: string;
  credentials: RequestCredentials | undefined;
  headers: Record<string, string>;
  // body is the parsed JSON of a string body, or the body as sent, such as a FormData.
  body: Body;
}

export function sentRequest<Body = unknown>(fetchMock: FetchMock, call = 0): SentRequest<Body> {
  const [input, init] = fetchMock.mock.calls[call];
  if (input instanceof Request) {
    return {
      url: input.url,
      method: input.method,
      credentials: input.credentials,
      headers: Object.fromEntries(input.headers),
      body: requestBodies.get(input) as Body,
    };
  }
  return {
    url: String(input),
    method: methodOf(input, init),
    credentials: init?.credentials,
    headers: (init?.headers ?? {}) as Record<string, string>,
    body: typeof init?.body === 'string' ? JSON.parse(init.body) : (init?.body ?? undefined),
  };
}

export function sentRequests<Body = unknown>(
  fetchMock: FetchMock,
  method?: string,
): SentRequest<Body>[] {
  return fetchMock.mock.calls
    .map((_, i) => sentRequest<Body>(fetchMock, i))
    .filter((r) => method === undefined || r.method === method);
}

// requestsTo lists the requests to one path of the spec, such as /v1/users.
export function requestsTo<Body = unknown>(
  fetchMock: FetchMock,
  path: string,
  method = 'GET',
): SentRequest<Body>[] {
  return sentRequests<Body>(fetchMock, method).filter((r) => apiPathOf(r.url) === path);
}

// later holds a mockRoutes answer back until release runs, to test a slow load.
export function later(body: unknown) {
  let release = () => {};
  const answer = new Promise((resolve) => (release = () => resolve(body)));
  return { answer, release };
}

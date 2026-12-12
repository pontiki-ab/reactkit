import { toast } from 'sonner';
import { texts, type Locale } from '../locale/texts.js';
import { explain as explainStatus } from './explain.js';
import { ApiError, readProblem, type Problem } from './problem.js';

// The SSO gate in front of a cookie app refreshes the cookie on a page request, so the client reloads
// once on a 401. This key in sessionStorage stops a loop of reloads.
const RELOAD_KEY = 'reactkit.reloadedOn401';

interface BaseClientOptions {
  // baseUrl comes before every path, such as https://api.example.com/api.
  baseUrl: string;
  // locale picks the language of the error texts. It defaults to English.
  locale?: Locale;
  // explain returns the text for a problem code of the app, or undefined for the text of the status.
  explain?: (status: number, problem: Problem | undefined) => string | undefined;
  // onUnauthorized runs on a 401 that the client cannot fix itself, such as moving to the login page.
  onUnauthorized?: () => void;
}

export interface BearerClientOptions extends BaseClientOptions {
  auth: 'bearer';
  // tokenKey is the localStorage key of the session token.
  tokenKey: string;
}

export interface CookieClientOptions extends BaseClientOptions {
  auth: 'cookie';
}

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  // body goes as JSON. A FormData body goes as it is, and fetch sets its multipart header.
  body?: unknown;
  headers?: Record<string, string>;
  // quiet skips the error toast, for a caller that shows the error in place.
  quiet?: boolean;
  // text returns the answer body as it is, for an endpoint that answers text/plain.
  text?: boolean;
}

export interface UploadOptions {
  method?: 'POST' | 'PUT';
  headers?: Record<string, string>;
  onProgress?: (loaded: number, total: number) => void;
  quiet?: boolean;
}

export interface Client {
  // request rejects with an ApiError only.
  request<T>(path: string, options?: RequestOptions): Promise<T>;
  // download reads the answer as a file. It rejects with an ApiError only, also when the answer breaks
  // off in the middle, so a caller never gets a part of a file.
  download(path: string, options?: Omit<RequestOptions, 'text'>): Promise<Blob>;
  // upload sends a form with XMLHttpRequest, because fetch reports no upload progress.
  upload<T>(path: string, body: FormData, options?: UploadOptions): Promise<T>;
  // authHeaders returns the headers that sign a request, for a fetch outside the client.
  authHeaders(): Record<string, string>;
}

// TokenStore keeps the session token in localStorage. subscribe calls the listener after each
// setToken and clearToken, so a component can follow the sign-in state.
export interface TokenStore {
  getToken(): string | null;
  setToken(token: string): void;
  clearToken(): void;
  subscribe(listener: () => void): () => void;
}

export interface BearerClient extends Client, TokenStore {}

export function createClient(options: BearerClientOptions): BearerClient;
export function createClient(options: CookieClientOptions): Client;
export function createClient(options: BearerClientOptions | CookieClientOptions): BearerClient {
  const { baseUrl, locale = 'en', onUnauthorized } = options;
  const tokenKey = options.auth === 'bearer' ? options.tokenKey : null;
  const cookie = options.auth === 'cookie';

  const listeners = new Set<() => void>();
  const getToken = () => (tokenKey === null ? null : localStorage.getItem(tokenKey));
  const setToken = (token: string) => {
    if (tokenKey === null) return;
    localStorage.setItem(tokenKey, token);
    listeners.forEach((listener) => listener());
  };
  const clearToken = () => {
    if (tokenKey === null) return;
    localStorage.removeItem(tokenKey);
    listeners.forEach((listener) => listener());
  };
  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };

  function authHeaders(): Record<string, string> {
    const token = getToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  function explain(status: number, problem?: Problem): string {
    return options.explain?.(status, problem) ?? explainStatus(status, locale);
  }

  function fail(error: ApiError, quiet: boolean): ApiError {
    if (!quiet) toast.error(error.message);
    return error;
  }

  function unauthorized() {
    if (cookie && sessionStorage.getItem(RELOAD_KEY) === null) {
      sessionStorage.setItem(RELOAD_KEY, '1');
      window.location.reload();
      return;
    }
    clearToken();
    onUnauthorized?.();
  }

  async function check(response: Response, quiet: boolean): Promise<Response> {
    if (response.ok) {
      if (cookie) sessionStorage.removeItem(RELOAD_KEY);
      return response;
    }
    if (response.status === 401) unauthorized();
    const problem = await readProblem(response);
    throw fail(new ApiError(response.status, explain(response.status, problem), problem), quiet);
  }

  async function readJson<T>(response: Response, quiet: boolean): Promise<T> {
    const text = await response.text();
    if (!text) return undefined as T;
    try {
      return JSON.parse(text) as T;
    } catch {
      throw fail(new ApiError(response.status, texts[locale].apiUnreadable), quiet);
    }
  }

  async function send(path: string, call: RequestOptions): Promise<Response> {
    const { method = 'GET', body, headers, quiet = false } = call;
    const isForm = body instanceof FormData;
    const json = body === undefined || isForm ? undefined : JSON.stringify(body);
    let response: Response;
    try {
      response = await fetch(`${baseUrl}${path}`, {
        method,
        headers: {
          ...authHeaders(),
          ...(json !== undefined && { 'Content-Type': 'application/json' }),
          ...headers,
        },
        body: isForm ? body : json,
        ...(cookie && { credentials: 'include' }),
      });
    } catch {
      throw fail(new ApiError(0, explain(0)), quiet);
    }
    return check(response, quiet);
  }

  async function request<T>(path: string, call: RequestOptions = {}): Promise<T> {
    const response = await send(path, call);
    if (call.text) return (await response.text()) as T;
    return readJson<T>(response, call.quiet ?? false);
  }

  async function download(path: string, call: RequestOptions = {}): Promise<Blob> {
    const response = await send(path, call);
    try {
      return await response.blob();
    } catch {
      throw fail(new ApiError(0, explain(0)), call.quiet ?? false);
    }
  }

  function upload<T>(path: string, body: FormData, call: UploadOptions = {}): Promise<T> {
    const { method = 'POST', headers, onProgress, quiet = false } = call;
    return new Promise<T>((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open(method, `${baseUrl}${path}`);
      xhr.withCredentials = cookie;
      for (const [name, value] of Object.entries({ ...authHeaders(), ...headers })) {
        xhr.setRequestHeader(name, value);
      }
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) onProgress?.(e.loaded, e.total);
      };
      xhr.onerror = () => reject(fail(new ApiError(0, explain(0)), quiet));
      xhr.onload = () => {
        const text = xhr.status === 204 ? null : xhr.responseText;
        check(new Response(text, { status: xhr.status }), quiet)
          .then((response) => readJson<T>(response, quiet))
          .then(resolve, reject);
      };
      xhr.send(body);
    });
  }

  return { request, download, upload, authHeaders, getToken, setToken, clearToken, subscribe };
}

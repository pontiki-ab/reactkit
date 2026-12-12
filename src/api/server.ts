import { cache } from 'react';
import { findFixture, isMockMode, type Fixture } from './mock.js';
import { ApiError, readProblem } from './problem.js';

export { ApiError, type Problem } from './problem.js';
export { apiPath, withQuery } from './paths.js';

const TIMEOUT_MS = 10_000;

export interface ServerClientOptions {
  // baseUrl returns the API host. The client calls it on every request, because the host differs
  // between the build, the server and the browser.
  baseUrl: () => string;
  // revalidate sets the Next.js cache lifetime of each answer, in seconds. Without it the page decides.
  revalidate?: number | false;
  // fixtures answer every get in mock mode, keyed by a path of the spec. See findFixture.
  fixtures?: Record<string, Fixture>;
}

export interface ServerClient {
  // get reads the JSON answer of a GET. It gives up after 10 s, never retries, and throws an ApiError
  // for every failure. A render shares one call per path.
  get<T>(path: string): Promise<T>;
  // getOrNull is get, but a 404 returns null.
  getOrNull<T>(path: string): Promise<T | null>;
  // getFile returns the answer for the caller to stream, or null for a 404 and in mock mode.
  getFile(path: string): Promise<Response | null>;
}

type NextInit = RequestInit & { next?: { revalidate: number | false } };

export function createServerClient({
  baseUrl,
  revalidate,
  fixtures = {},
}: ServerClientOptions): ServerClient {
  async function send(path: string): Promise<Response> {
    const init: NextInit = {
      credentials: 'omit',
      signal: AbortSignal.timeout(TIMEOUT_MS),
      ...(revalidate !== undefined && { next: { revalidate } }),
    };
    let response: Response;
    try {
      response = await fetch(`${baseUrl()}${path}`, init);
    } catch (error) {
      throw new ApiError(0, `${path}: ${error instanceof Error ? error.message : String(error)}`);
    }
    if (!response.ok) {
      const problem = await readProblem(response);
      throw new ApiError(response.status, `${path}: HTTP ${response.status}`, problem);
    }
    return response;
  }

  async function getJson<T>(path: string): Promise<T> {
    if (isMockMode()) {
      const answer = findFixture<T>(fixtures, path);
      if (answer === undefined) throw new ApiError(404, `${path}: HTTP 404`);
      return answer;
    }
    const response = await send(path);
    try {
      return (await response.json()) as T;
    } catch {
      throw new ApiError(response.status, `${path}: the answer is not JSON`);
    }
  }

  // The timeout signal turns off the fetch memoization of Next.js, so React cache shares one call per
  // path inside a render instead.
  const get = cache(getJson) as typeof getJson;

  async function getOrNull<T>(path: string): Promise<T | null> {
    try {
      return await get<T>(path);
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) return null;
      throw error;
    }
  }

  async function getFile(path: string): Promise<Response | null> {
    if (isMockMode()) return null;
    try {
      return await send(path);
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) return null;
      throw error;
    }
  }

  return { get, getOrNull, getFile };
}

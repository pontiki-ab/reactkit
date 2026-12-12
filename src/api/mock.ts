// isMockMode is true when the build answers from fixtures instead of the API. CI and Playwright set
// NEXT_PUBLIC_USE_MOCK_DATA=true. Next.js inlines the value at build time.
export function isMockMode(): boolean {
  return process.env.NEXT_PUBLIC_USE_MOCK_DATA === 'true';
}

// MockRequest is what a fixture function gets: the {name} marks of the path and the query string.
export interface MockRequest {
  params: Record<string, string>;
  query: URLSearchParams;
}

// A fixture is a value, or a function that builds the value from the request. A function that returns
// undefined answers 404.
export type Fixture = unknown | ((request: MockRequest) => unknown);

function matchTemplate(template: string, path: string): Record<string, string> | null {
  const names: string[] = [];
  const pattern = template
    .replace(/[.*+?^$()|[\]\\]/g, '\\$&')
    .replace(/\{(\w+)\}/g, (_, name: string) => {
      names.push(name);
      return '([^/]+)';
    });
  const match = new RegExp(`^${pattern}$`).exec(path);
  if (!match) return null;
  return Object.fromEntries(names.map((name, i) => [name, decodeURIComponent(match[i + 1])]));
}

// findFixture answers a path from the fixtures, keyed by a path of the spec such as /api/v1/news/{slug}.
// It returns undefined when no fixture matches or the fixture has no answer.
export function findFixture<T>(
  fixtures: Record<string, Fixture>,
  pathWithQuery: string,
): T | undefined {
  const [path, query = ''] = pathWithQuery.split('?');
  for (const [template, answer] of Object.entries(fixtures)) {
    const params = matchTemplate(template, path);
    if (params) {
      const request = { params, query: new URLSearchParams(query) };
      return (typeof answer === 'function' ? answer(request) : answer) as T | undefined;
    }
  }
  return undefined;
}

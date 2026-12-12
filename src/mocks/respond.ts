import { HttpResponse, type PathParams } from 'msw';

const TITLES: Record<number, string> = {
  400: 'Bad Request',
  401: 'Unauthorized',
  403: 'Forbidden',
  404: 'Not Found',
  409: 'Conflict',
  413: 'Request Entity Too Large',
  422: 'Unprocessable Entity',
  500: 'Internal Server Error',
  503: 'Service Unavailable',
};

// problem answers with an RFC 9457 problem, as gokit httpserver writes it.
export function problem(status: number, detail: string, code: string | null = null) {
  return HttpResponse.json(
    { type: 'about:blank', title: TITLES[status] ?? 'Error', status, detail, instance: null, code },
    { status, headers: { 'Content-Type': 'application/problem+json' } },
  );
}

export const notFound = () => problem(404, 'store: not found');

export const conflict = (detail: string, code: string | null = null) => problem(409, detail, code);

export const createdJson = (body: object) => HttpResponse.json(body, { status: 201 });

export const noContent = () => new HttpResponse(null, { status: 204 });

// page answers one page of an offset list, as gokit paging does. limit defaults to 50.
export function page<T>(items: T[], url: URL) {
  const offset = Number(url.searchParams.get('offset') ?? 0);
  const limit = Number(url.searchParams.get('limit') ?? 50);
  return HttpResponse.json({ items: items.slice(offset, offset + limit), total: items.length });
}

// listAll answers a list that the API does not page, in the same shape as page.
export function listAll<T>(items: T[]) {
  return HttpResponse.json({ items, total: items.length });
}

// params reads the path parameters of a handler as plain strings.
export const params = (p: PathParams) => p as Record<string, string>;

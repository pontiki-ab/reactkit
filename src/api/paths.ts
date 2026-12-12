// apiPath fills the {name} marks of a path of the spec. The generated *Data type of an operation fixes the
// path and its parameters, so a path that the spec drops or renames fails the typecheck.
export function apiPath<D extends { url: string; path?: unknown }>(
  url: D['url'],
  ...params: D extends { path: infer P } ? [P] : []
): string {
  const values = ((params as unknown[])[0] ?? {}) as Record<string, string>;
  return url.replace(/\{(\w+)\}/g, (_, name: string) => encodeURIComponent(values[name]));
}

// withQuery adds the parameters that hold a value. An empty string and undefined add nothing. A list adds one
// parameter per item.
export function withQuery(
  path: string,
  params: Record<string, string | number | boolean | readonly string[] | undefined>,
): string {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === '') continue;
    for (const item of Array.isArray(value) ? value : [value]) query.append(key, String(item));
  }
  const text = query.toString();
  return text ? `${path}?${text}` : path;
}

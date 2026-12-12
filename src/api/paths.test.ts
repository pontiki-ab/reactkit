import { describe, expect, it } from 'vitest';
import { apiPath, withQuery } from './paths.js';

describe('apiPath', () => {
  type Sessions = { url: '/api/sessions' };
  type Thing = { url: '/things/{id}/parts/{part}'; path: { id: string; part: string } };

  it('returns a path without parameters as it is', () => {
    expect(apiPath<Sessions>('/api/sessions')).toBe('/api/sessions');
  });

  it('fills each parameter of a path', () => {
    expect(apiPath<Thing>('/things/{id}/parts/{part}', { id: 't1', part: 'p1' })).toBe(
      '/things/t1/parts/p1',
    );
  });

  it('encodes a value with a slash and a space', () => {
    expect(apiPath<Thing>('/things/{id}/parts/{part}', { id: 'a/b c', part: 'p' })).toBe(
      '/things/a%2Fb%20c/parts/p',
    );
  });

  it('refuses a path that the spec does not have', () => {
    // @ts-expect-error the spec has no such path
    apiPath<Sessions>('/session');
  });
});

describe('withQuery', () => {
  it('adds the parameters that hold a value', () => {
    expect(
      withQuery('/api/logs', { level: 'error', provider: '', limit: 50, run: undefined }),
    ).toBe('/api/logs?level=error&limit=50');
  });

  it('adds one parameter per item of a list', () => {
    expect(withQuery('/api/logs', { kind: ['a', 'b'] })).toBe('/api/logs?kind=a&kind=b');
  });

  it('adds no question mark without a value', () => {
    expect(withQuery('/api/logs', { level: undefined })).toBe('/api/logs');
  });
});

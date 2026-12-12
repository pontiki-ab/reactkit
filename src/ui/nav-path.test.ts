import { describe, expect, it } from 'vitest';
import { activePath } from './nav-path.js';

describe('activePath', () => {
  const paths = ['/', '/news', '/news/tags'];

  it.each([
    ['/', '/'],
    ['/news', '/news'],
    ['/news/12', '/news'],
    ['/news/tags/12', '/news/tags'],
    ['/newsletter', undefined],
    ['/users', undefined],
  ])('picks the longest path that covers %s', (pathname, want) => {
    expect(activePath(pathname, paths)).toBe(want);
  });
});

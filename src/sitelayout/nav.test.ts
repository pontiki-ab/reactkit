import { Home } from 'lucide-react';
import { describe, expect, it } from 'vitest';
import { activeNavLink, type SiteNavEntry } from './nav.js';

const NAV: SiteNavEntry<string>[] = [
  { id: 'home', href: '/', label: 'Rates', icon: Home },
  { id: 'historic', href: '/historic', label: 'Historic', icon: Home, activeUnder: ['/data-api'] },
  {
    id: 'learn',
    label: 'Learn',
    icon: Home,
    links: [
      { id: 'hub', href: '/learn', label: 'Learn', icon: Home },
      { id: 'course', href: '/learn/course', label: 'Course', icon: Home },
    ],
  },
];

describe('activeNavLink', () => {
  it.each([
    ['/', 'home'],
    ['/historic', 'historic'],
    ['/historic/2024', 'historic'],
    ['/data-api/keys', 'historic'],
    ['/learn', 'hub'],
    ['/learn/course/chapter-1', 'course'],
  ])('marks %s with %s', (pathname, id) => {
    expect(activeNavLink(NAV, pathname)?.id).toBe(id);
  });

  it.each(['/about', '/historical', '/learning'])('marks nothing on %s', (pathname) => {
    expect(activeNavLink(NAV, pathname)).toBeUndefined();
  });
});

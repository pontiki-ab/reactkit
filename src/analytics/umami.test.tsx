import { render } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Umami } from './umami.js';

const navigation = vi.hoisted(() => ({ pathname: '/de/' }));

vi.mock('next/navigation.js', () => ({ usePathname: () => navigation.pathname }));

// React keeps a hoisted script in the head after the unmount, so each test loads its own src.
function src(name: string): string {
  return `https://analytics.example.test/${name}.js`;
}

function tracker(name: string): HTMLScriptElement | null {
  return document.head.querySelector(`script[src="${src(name)}"]`);
}

beforeEach(() => {
  navigation.pathname = '/de/';
});

describe('Umami', () => {
  it('loads the tracker async in the head, with the website ID and without the hash', () => {
    render(<Umami websiteId="site-1" src={src('loads')} beforeSend="beforeUmami" />);
    expect(tracker('loads')?.async).toBe(true);
    expect(tracker('loads')?.dataset).toMatchObject({
      websiteId: 'site-1',
      excludeHash: 'true',
      beforeSend: 'beforeUmami',
    });
  });

  it('loads nothing while the website ID is unset', () => {
    render(<Umami websiteId={undefined} src={src('unset')} />);
    render(<Umami websiteId="" src={src('unset')} />);
    expect(tracker('unset')).toBeNull();
  });

  it('loads nothing on a skipped path, with or without the trailing slash', () => {
    navigation.pathname = '/de/einloggen';
    render(<Umami websiteId="site-1" src={src('skipped')} skipPaths={['/de/einloggen/']} />);
    expect(tracker('skipped')).toBeNull();
  });

  it('loads the tracker on every other path', () => {
    navigation.pathname = '/de/kontakt/';
    render(<Umami websiteId="site-1" src={src('other')} skipPaths={['/de/einloggen']} />);
    expect(tracker('other')).not.toBeNull();
  });
});

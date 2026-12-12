import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { BookOpen, Home, PiggyBank } from 'lucide-react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LocaleProvider } from '../locale/index.js';
import { SiteHeader } from './header.js';
import type { SiteLinkProps } from './link.js';
import type { SiteNavEntry } from './nav.js';

function Anchor({ href, ...props }: SiteLinkProps<string>) {
  return <a href={href} {...props} />;
}

const NAV: SiteNavEntry<string>[] = [
  { id: 'savings', href: '/sparkonton', label: 'Sparkonton', icon: PiggyBank },
  {
    id: 'guides',
    label: 'Guider',
    icon: BookOpen,
    links: [
      { id: 'learn', href: '/lar-dig', label: 'Lär dig', icon: BookOpen },
      { id: 'faq', href: '/lar-dig/vanliga-fragor', label: 'Vanliga frågor', icon: Home },
    ],
  },
];

// stubWidth makes the window narrower than the menu breakpoint until widen() runs.
function stubWidth() {
  let narrow = true;
  const listeners = new Set<() => void>();
  vi.spyOn(window, 'matchMedia').mockImplementation(
    (query) =>
      ({
        matches: narrow && query === '(max-width: 991px)',
        media: query,
        addEventListener: (_: string, listener: () => void) => listeners.add(listener),
        removeEventListener: (_: string, listener: () => void) => listeners.delete(listener),
      }) as unknown as MediaQueryList,
  );
  return {
    widen: () => {
      narrow = false;
      listeners.forEach((listener) => listener());
    },
  };
}

function renderHeader(pathname = '/sparkonton') {
  return render(
    <LocaleProvider locale="sv">
      <SiteHeader
        nav={NAV}
        pathname={pathname}
        Link={Anchor}
        brandMark={<span data-testid="mark" />}
        brandName="Sparfyren"
        languages={[
          { locale: 'sv', href: '/sv/sparkonton' },
          { locale: 'en', href: '/en/savings-accounts' },
        ]}
        menuBreakpoint="62rem"
      />
    </LocaleProvider>,
  );
}

describe('SiteHeader', () => {
  afterEach(() => vi.restoreAllMocks());

  it('links the brand to the home page', () => {
    renderHeader();
    const brand = screen.getByRole('link', { name: 'Sparfyren' });
    expect(brand.getAttribute('href')).toBe('/');
    expect(within(brand).getByTestId('mark')).toBeTruthy();
  });

  it('marks the link of the page and the group that holds it', () => {
    renderHeader('/lar-dig/vanliga-fragor/ranta');
    const nav = screen.getByTestId('header-nav');
    expect(within(nav).getByTestId('nav-item-savings').getAttribute('aria-current')).toBeNull();
    expect(within(nav).getByTestId('nav-dropdown-guides').className).toContain('text-primary');
    expect(
      within(nav)
        .getByRole('link', { name: 'Vanliga frågor', hidden: true })
        .getAttribute('aria-current'),
    ).toBe('page');
  });

  it('shows the menu from the breakpoint and the menu button below it', () => {
    renderHeader();
    expect(screen.getByTestId('header-nav').className).toContain('min-[62rem]:flex');
    expect(screen.getByRole('button', { name: 'Meny' }).className).toContain('min-[62rem]:hidden');
  });

  it('keeps the group links in the HTML while the group is closed', () => {
    renderHeader();
    const button = screen.getByTestId('nav-dropdown-guides');
    const panel = document.getElementById(button.getAttribute('aria-controls')!)!;
    expect(panel.hidden).toBe(true);
    expect(within(panel).getAllByRole('link', { hidden: true })).toHaveLength(2);
  });

  it('opens a group on click and closes it on Escape and on a click outside', () => {
    renderHeader();
    const button = screen.getByTestId('nav-dropdown-guides');
    fireEvent.click(button);
    expect(button.getAttribute('aria-expanded')).toBe('true');
    fireEvent.keyDown(button, { key: 'Escape' });
    expect(button.getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(button);
    fireEvent.pointerDown(document.body);
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it('opens the drawer with each group as a headed list and the languages', () => {
    stubWidth();
    renderHeader();
    fireEvent.click(screen.getByRole('button', { name: 'Meny' }));
    const drawer = screen.getByRole('dialog');
    expect(within(drawer).getByRole('heading', { name: 'Guider' })).toBeTruthy();
    expect(within(drawer).getByTestId('mobile-nav-faq').getAttribute('href')).toBe(
      '/lar-dig/vanliga-fragor',
    );
    expect(within(drawer).getByRole('link', { name: 'Byt språk till English' })).toBeTruthy();
    expect(within(drawer).getByRole('button', { name: 'Stäng menyn' })).toBeTruthy();
  });

  it('closes the drawer when the window grows past the breakpoint', () => {
    const width = stubWidth();
    renderHeader();
    fireEvent.click(screen.getByRole('button', { name: 'Meny' }));
    expect(screen.getByRole('dialog')).toBeTruthy();
    act(() => width.widen());
    expect(screen.getByRole('dialog').getAttribute('data-state')).toBe('closed');
  });
});

import { render, screen } from '@testing-library/react';
import { HouseIcon, NewspaperIcon, TagsIcon } from 'lucide-react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { LocaleProvider } from '../locale/index.js';
import { Sidebar, SidebarMenuBadge, SidebarProvider } from '../ui/sidebar.js';
import { TooltipProvider } from '../ui/tooltip.js';
import { activePath, SidebarNav, type NavGroup } from './sidebar-nav.js';

const GROUPS: NavGroup[] = [
  { items: [{ path: '/', label: 'Dashboard', icon: HouseIcon }] },
  {
    label: 'Content',
    items: [
      { path: '/news', label: 'News', icon: NewspaperIcon },
      {
        path: '/news/tags',
        label: 'News tags',
        icon: TagsIcon,
        badge: <SidebarMenuBadge aria-label="3 new tags">3</SidebarMenuBadge>,
      },
    ],
  },
];

function renderNav(path: string) {
  render(
    <LocaleProvider locale="de">
      <MemoryRouter initialEntries={[path]}>
        <TooltipProvider>
          <SidebarProvider>
            <Sidebar>
              <SidebarNav groups={GROUPS} />
            </Sidebar>
          </SidebarProvider>
        </TooltipProvider>
      </MemoryRouter>
    </LocaleProvider>,
  );
}

function current(): string[] {
  return screen
    .getAllByRole('link')
    .filter((link) => link.getAttribute('aria-current') === 'page')
    .map((link) => link.textContent ?? '');
}

describe('activePath', () => {
  const paths = ['/', '/news', '/news/tags'];

  it.each([
    ['/', '/'],
    ['/news', '/news'],
    ['/news/12', '/news'],
    ['/news/tags/12', '/news/tags'],
    ['/newsletter', undefined],
    ['/users', undefined],
  ])('picks the longest path that holds %s', (pathname, want) => {
    expect(activePath(pathname, paths)).toBe(want);
  });
});

describe('SidebarNav', () => {
  it('lists the groups in a labelled navigation with the badge of an item', () => {
    renderNav('/');

    expect(screen.getByRole('navigation', { name: 'Hauptmenü' })).toBeTruthy();
    expect(screen.getByText('Content')).toBeTruthy();
    expect(screen.getByLabelText('3 new tags').textContent).toBe('3');
    expect(current()).toEqual(['Dashboard']);
  });

  it('marks only the longest matching item', () => {
    renderNav('/news/tags/7');

    expect(current()).toEqual(['News tags']);
  });
});

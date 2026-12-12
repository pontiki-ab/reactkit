import { render, screen } from '@testing-library/react';
import { lazy } from 'react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { Sidebar } from '../ui/sidebar.js';
import { AppShell } from './app-shell.js';
import { SidebarNav } from './sidebar-nav.js';
import { TopBar } from './top-bar.js';

function renderShell(page: React.ReactNode) {
  render(
    <MemoryRouter initialEntries={['/']}>
      <Routes>
        <Route
          element={
            <AppShell
              sidebar={
                <Sidebar>
                  <SidebarNav
                    groups={[{ items: [{ path: '/', label: 'Start', icon: () => null }] }]}
                  />
                </Sidebar>
              }
              topBar={<TopBar title="Shop" actions={<a href="https://example.test">Site</a>} />}
            />
          }
        >
          <Route path="/" element={page} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

describe('AppShell', () => {
  it('has one main landmark, a skip link to it, the navigation and the top bar', () => {
    renderShell(<p>Page content</p>);

    const main = screen.getByRole('main');
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(main.id).toBe('main');
    expect(main.textContent).toContain('Page content');
    expect(screen.getByRole('link', { name: 'Skip to content' }).getAttribute('href')).toBe(
      '#main',
    );
    expect(screen.getByRole('navigation', { name: 'Main menu' })).toBeTruthy();
    expect(screen.getByRole('banner').textContent).toContain('Shop');
    expect(screen.getByRole('link', { name: 'Site' })).toBeTruthy();
  });

  it('shows a loading state while a lazy page loads', () => {
    const Page = lazy(() => new Promise<never>(() => {}));
    renderShell(<Page />);

    expect(screen.getByRole('status', { name: 'Loading' })).toBeTruthy();
  });
});

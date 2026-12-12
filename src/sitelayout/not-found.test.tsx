import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LocaleProvider } from '../locale/index.js';
import type { SiteLinkProps } from './link.js';
import { SiteNotFound } from './not-found.js';

function Anchor({ href, ...props }: SiteLinkProps<string>) {
  return <a href={href} {...props} />;
}

describe('SiteNotFound', () => {
  afterEach(() => vi.restoreAllMocks());

  it('links home, goes back, and lists the links', () => {
    const back = vi.spyOn(window.history, 'back').mockImplementation(() => {});
    render(
      <LocaleProvider locale="en">
        <SiteNotFound Link={Anchor} links={[{ href: '/savings', label: 'Savings accounts' }]} />
      </LocaleProvider>,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Go to the start page' }).getAttribute('href')).toBe(
      '/',
    );
    fireEvent.click(screen.getByRole('button', { name: 'Go back' }));
    expect(back).toHaveBeenCalled();
    const popular = screen.getByRole('navigation', { name: 'Popular pages' });
    expect(popular.textContent).toBe('Savings accounts');
  });

  it('leaves the link list out without links', () => {
    render(<SiteNotFound Link={Anchor} />);
    expect(screen.queryByRole('navigation')).toBeNull();
  });
});

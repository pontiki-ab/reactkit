import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { SiteLinkProps } from './link.js';
import { PageBreadcrumb } from './page-breadcrumb.js';

function Anchor({ href, ...props }: SiteLinkProps<string>) {
  return <a href={href} {...props} />;
}

const PATHS: Record<string, string> = {
  '/': '',
  '/banker': '/banker',
  '/banker/seb': '/banker/seb',
};

describe('PageBreadcrumb', () => {
  it('links home and each crumb but the page, and writes the same trail as JSON-LD', () => {
    const { container } = render(
      <PageBreadcrumb
        locale="sv"
        crumbs={[
          { name: 'Banker', href: '/banker' },
          { name: 'SEB', href: '/banker/seb' },
        ]}
        Link={Anchor}
        pageUrl={(locale, href) => `https://www.example.se/${locale}${PATHS[href]}`}
      />,
    );
    const trail = screen.getByRole('navigation', { name: 'Brödsmulor' });
    expect(trail).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Start' }).getAttribute('href')).toBe('/');
    expect(screen.getByRole('link', { name: 'Banker' }).getAttribute('href')).toBe('/banker');
    const page = screen.getByText('SEB');
    expect(page.getAttribute('aria-current')).toBe('page');
    expect(page.hasAttribute('href')).toBe(false);
    expect(trail.querySelectorAll('ol > li[data-slot="breadcrumb-item"]')).toHaveLength(3);

    const json = JSON.parse(
      container.querySelector('script[type="application/ld+json"]')!.textContent!,
    );
    expect(json['@type']).toBe('BreadcrumbList');
    expect(json.itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, name: 'Start', item: 'https://www.example.se/sv' },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Banker',
        item: 'https://www.example.se/sv/banker',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'SEB',
        item: 'https://www.example.se/sv/banker/seb',
      },
    ]);
  });
});

import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SiteFooter } from './footer.js';
import type { SiteLinkProps } from './link.js';

function Anchor({ href, ...props }: SiteLinkProps<string>) {
  return <a href={href} {...props} />;
}

describe('SiteFooter', () => {
  it('shows the brand, the tagline, the children, the columns and the copyright', () => {
    render(
      <SiteFooter
        locale="de"
        Link={Anchor}
        brandMark={<span data-testid="mark" />}
        brandName="Sparfyren"
        tagline="Zinsen vergleichen."
        columns={[
          { title: 'Vergleichen', links: [{ href: '/sparkonten', label: 'Sparkonten' }] },
          { title: 'Rechtliches', links: [{ href: '/impressum', label: 'Impressum' }] },
        ]}
      >
        <a href="mailto:hallo@example.de">hallo@example.de</a>
      </SiteFooter>,
    );
    expect(screen.getByRole('link', { name: 'Sparfyren' }).getAttribute('href')).toBe('/');
    expect(screen.getByText('Zinsen vergleichen.')).toBeTruthy();
    expect(screen.getByRole('link', { name: 'hallo@example.de' })).toBeTruthy();
    const legal = screen.getByRole('navigation', { name: 'Rechtliches' });
    expect(within(legal).getByRole('link', { name: 'Impressum' }).getAttribute('href')).toBe(
      '/impressum',
    );
    expect(screen.getByText(`Copyright ${new Date().getFullYear()} Sparfyren`)).toBeTruthy();
    expect(screen.getByRole('contentinfo').querySelector('.md\\:grid-cols-4')).toBeTruthy();
  });
});

import { render, screen } from '@testing-library/react';
import { PiggyBank } from 'lucide-react';
import { describe, expect, it } from 'vitest';
import { LocaleProvider } from '../locale/index.js';
import { SiteHeader } from './header.js';
import { LanguageLinksProvider, PageLanguages } from './language-links.js';
import type { SiteLinkProps } from './link.js';

function Anchor({ href, ...props }: SiteLinkProps<string>) {
  return <a href={href} {...props} />;
}

const ARTICLE = [
  { locale: 'sv' as const, href: '/sv/nyheter/ranta-sjunker' },
  { locale: 'en' as const, href: '/en/news/rate-falls' },
];

function Page({ article }: { article: boolean }) {
  return (
    <LocaleProvider locale="sv">
      <LanguageLinksProvider>
        <SiteHeader
          nav={[{ id: 'news', href: '/nyheter', label: 'Nyheter', icon: PiggyBank }]}
          pathname="/nyheter/ranta-sjunker"
          Link={Anchor}
          brandMark={null}
          brandName="Sparfyren"
          languages={[
            { locale: 'sv', href: '/sv/nyheter/ranta-sjunker' },
            { locale: 'en', href: '/en/news/ranta-sjunker' },
          ]}
          menuBreakpoint="62rem"
        />
        {article && <PageLanguages links={ARTICLE} />}
      </LanguageLinksProvider>
    </LocaleProvider>
  );
}

function englishHref(): string | null {
  return screen
    .getAllByRole('link', { name: 'Byt språk till English', hidden: true })[0]
    .getAttribute('href');
}

describe('PageLanguages', () => {
  it('replaces the language links of the header while the page shows', () => {
    const { rerender } = render(<Page article />);
    expect(englishHref()).toBe('/en/news/rate-falls');

    rerender(<Page article={false} />);
    expect(englishHref()).toBe('/en/news/ranta-sjunker');
  });

  it('keeps the links of the header without a PageLanguages', () => {
    render(<Page article={false} />);
    expect(englishHref()).toBe('/en/news/ranta-sjunker');
  });
});

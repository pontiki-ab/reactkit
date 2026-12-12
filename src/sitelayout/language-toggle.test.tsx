import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LocaleProvider } from '../locale/index.js';
import { LanguageToggle } from './language-toggle.js';

describe('LanguageToggle', () => {
  it('links each language with its hrefLang and marks the current one', () => {
    render(
      <LocaleProvider locale="en">
        <LanguageToggle
          languages={[
            { locale: 'sv', href: '/sv/sparkonton' },
            { locale: 'en', href: '/en/savings-accounts' },
          ]}
        />
      </LocaleProvider>,
    );
    const swedish = screen.getByRole('link', { name: 'Switch language to Svenska' });
    expect(swedish.getAttribute('href')).toBe('/sv/sparkonton');
    expect(swedish.getAttribute('hreflang')).toBe('sv');
    expect(swedish.getAttribute('aria-current')).toBeNull();
    expect(swedish.querySelector('svg')).toBeTruthy();
    expect(screen.getByText('Svenska').getAttribute('lang')).toBe('sv');
    const english = screen.getByRole('link', { name: 'Switch language to English' });
    expect(english.getAttribute('aria-current')).toBe('page');
  });

  it('hides the names below xl when compact', () => {
    render(<LanguageToggle languages={[{ locale: 'de', href: '/de' }]} compact />);
    expect(screen.getByText('Deutsch').className).toContain('max-xl:hidden');
  });
});

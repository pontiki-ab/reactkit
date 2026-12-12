import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LocaleProvider, useKitText, useLocale } from './index.js';

function CloseLabel() {
  return <span>{useKitText().close}</span>;
}

describe('useKitText', () => {
  it('returns the English table without a provider', () => {
    render(<CloseLabel />);
    expect(screen.getByText('Close')).toBeTruthy();
  });

  it.each([
    ['de', 'Schließen'],
    ['sv', 'Stäng'],
  ] as const)('returns the %s table inside a provider', (locale, close) => {
    render(
      <LocaleProvider locale={locale}>
        <CloseLabel />
      </LocaleProvider>,
    );
    expect(screen.getByText(close)).toBeTruthy();
  });
});

describe('useLocale', () => {
  function Code() {
    return <span>{useLocale()}</span>;
  }

  it('returns en without a provider and the locale of the provider inside one', () => {
    render(
      <>
        <Code />
        <LocaleProvider locale="sv">
          <Code />
        </LocaleProvider>
      </>,
    );
    expect(screen.getByText('en')).toBeTruthy();
    expect(screen.getByText('sv')).toBeTruthy();
  });
});

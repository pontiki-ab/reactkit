import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LocaleProvider, useKitText } from './index.js';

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

import { render, screen } from '@testing-library/react';
import { ScanSearch } from 'lucide-react';
import { describe, expect, it } from 'vitest';
import { ACTION_ICONS, ActionIconsProvider } from './action-icon.js';
import { SearchInput } from './search-input.js';

describe('SearchInput', () => {
  it('is a search field with the search icon and the width class on its wrapper', () => {
    const { container } = render(<SearchInput aria-label="Search banks" className="w-64" />);

    const field = screen.getByRole('searchbox', { name: 'Search banks' });
    expect(field.parentElement?.className).toContain('w-64');
    expect(container.querySelector('svg.lucide-search')).toBeTruthy();
  });

  it('takes the search icon of the app', () => {
    const { container } = render(
      <ActionIconsProvider icons={{ ...ACTION_ICONS, search: ScanSearch }}>
        <SearchInput aria-label="Search" />
      </ActionIconsProvider>,
    );

    expect(container.querySelector('svg.lucide-scan-search')).toBeTruthy();
  });
});

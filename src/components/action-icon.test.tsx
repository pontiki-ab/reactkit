import { render } from '@testing-library/react';
import { ChevronDown } from 'lucide-react';
import { describe, expect, it } from 'vitest';
import { ACTION_ICONS, ActionIcon, ActionIconsProvider, type ActionIcons } from './action-icon.js';

describe('ActionIcon', () => {
  it('shows the icon of a core action without a provider', () => {
    const { container } = render(<ActionIcon action="edit" />);

    expect(container.querySelector('svg.lucide-pencil')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('shows the icons of the map that the app passes', () => {
    const icons = { ...ACTION_ICONS, edit: ChevronDown } satisfies ActionIcons;
    const { container } = render(
      <ActionIconsProvider icons={icons}>
        <ActionIcon action="edit" />
      </ActionIconsProvider>,
    );

    expect(container.querySelector('svg.lucide-chevron-down')).toBeTruthy();
  });

  it.each([
    ['search', 'lucide-search'],
    ['copy', 'lucide-copy'],
    ['send', 'lucide-send'],
    ['reset', 'lucide-rotate-ccw'],
    ['filter', 'lucide-filter'],
    ['apply', 'lucide-check'],
  ] as const)('shows the icon of the admin apps for %s', (action, icon) => {
    const { container } = render(<ActionIcon action={action} />);

    expect(container.querySelector('svg')?.getAttribute('class')).toContain(icon);
  });
});

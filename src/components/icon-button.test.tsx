import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderAt } from '../testing/router.js';
import { IconButton } from './icon-button.js';

describe('IconButton', () => {
  it('names the button by its label', () => {
    renderAt(<IconButton action="delete" label="Delete SEB" />);

    expect(screen.getByRole('button', { name: 'Delete SEB' })).toBeTruthy();
  });

  it('links to a route of the app, or to another site in a new tab', () => {
    renderAt(
      <>
        <IconButton action="edit" label="Edit SEB" to="/providers/seb" />
        <IconButton action="open" label="Open the site" href="https://example.com" />
      </>,
    );

    expect(screen.getByRole('link', { name: 'Edit SEB' }).getAttribute('href')).toBe(
      '/providers/seb',
    );
    const external = screen.getByRole('link', { name: 'Open the site' });
    expect(external.getAttribute('target')).toBe('_blank');
    expect(external.getAttribute('rel')).toBe('noreferrer');
  });
});

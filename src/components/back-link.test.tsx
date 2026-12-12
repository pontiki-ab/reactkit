import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderAt } from '../testing/router.js';
import { BackLink } from './back-link.js';

describe('BackLink', () => {
  it('links back to a route of the app', () => {
    renderAt(<BackLink to="/providers">Providers</BackLink>);

    expect(screen.getByRole('link', { name: 'Providers' }).getAttribute('href')).toBe('/providers');
  });
});

import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderAt } from '../testing/router.js';
import { ExternalLink } from './external-link.js';

describe('ExternalLink', () => {
  it('opens the other site in a new tab and ends with the external-link icon', () => {
    renderAt(<ExternalLink href="https://example.com">example.com</ExternalLink>);

    const link = screen.getByRole('link', { name: 'example.com' });
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noreferrer');
    expect(link.lastElementChild?.getAttribute('class')).toContain('lucide-external-link');
  });
});

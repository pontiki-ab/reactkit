import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DetailList } from './detail-list.js';

describe('DetailList', () => {
  it('pairs each label with its value', () => {
    const { container } = render(
      <DetailList
        items={[
          { label: 'Slug', value: 'seb' },
          { label: 'Website', value: <a href="https://seb.se">seb.se</a> },
        ]}
      />,
    );

    const terms = [...container.querySelectorAll('dt')].map((dt) => dt.textContent);
    expect(terms).toEqual(['Slug', 'Website']);
    expect(screen.getByText('Slug').nextElementSibling?.textContent).toBe('seb');
    expect(screen.getByRole('link', { name: 'seb.se' })).toBeTruthy();
  });
});

import { fireEvent, screen } from '@testing-library/react';
import { Link, useParams } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { Address, renderAt, renderRoutes } from './router.js';

function Provider() {
  const { id } = useParams();
  return <p>Provider {id}</p>;
}

describe('renderAt', () => {
  it('opens the page at the path of its route pattern', () => {
    renderAt(<Provider />, { at: { pattern: '/providers/:id', path: '/providers/seb' } });

    expect(screen.getByText('Provider seb')).toBeTruthy();
  });
});

describe('renderRoutes and Address', () => {
  it('follows a link to another route and shows the new address', () => {
    renderRoutes('/providers', {
      '/providers': <Link to="/providers/seb?tab=offers">SEB</Link>,
      '/providers/:id': <Address />,
    });

    fireEvent.click(screen.getByRole('link', { name: 'SEB' }));

    expect(screen.getByTestId('address').textContent).toBe('/providers/seb?tab=offers');
  });
});

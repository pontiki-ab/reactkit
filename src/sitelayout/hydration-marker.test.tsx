import { render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { HydrationMarker } from './hydration-marker.js';

describe('HydrationMarker', () => {
  it('says false in the server HTML and true after the mount', () => {
    expect(renderToString(<HydrationMarker>page</HydrationMarker>)).toContain(
      'data-hydrated="false"',
    );
    render(
      <HydrationMarker>
        <p>page</p>
      </HydrationMarker>,
    );
    expect(screen.getByText('page').parentElement?.dataset.hydrated).toBe('true');
  });
});

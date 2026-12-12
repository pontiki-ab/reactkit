import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { usePageTitle } from './use-page-title.js';

describe('usePageTitle', () => {
  it('names the page and the app, and goes back to the app name on unmount', () => {
    const { unmount } = renderHook(() => usePageTitle('Resolved', 'Alerts'));

    expect(document.title).toBe('Resolved - Alerts');
    unmount();
    expect(document.title).toBe('Alerts');
  });

  it('writes the app name once on the home page', () => {
    renderHook(() => usePageTitle('Alerts', 'Alerts'));

    expect(document.title).toBe('Alerts');
  });
});

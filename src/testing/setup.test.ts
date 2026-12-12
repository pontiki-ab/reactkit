import { render } from '@testing-library/react';
import { ExternalLink } from 'lucide-react';
import { createElement } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { ACTION_ICONS, ActionIcon } from '../components/action-icon.js';
import { setupDom } from './setup.js';

// The setup file of the repo calls setupDom without options. This file adds them.
setupDom({ tokenKey: 'test.sessionToken', actionIcons: { ...ACTION_ICONS, open: ExternalLink } });

describe('setupDom', () => {
  it('starts each test signed in', () => {
    expect(localStorage.getItem('test.sessionToken')).toBe('test-token');
  });

  it('answers an unstubbed fetch with a 404 problem instead of calling the network', async () => {
    const answer = await fetch('https://api.example.test/api/v1/me');

    expect(answer.status).toBe(404);
    await expect(answer.json()).resolves.toMatchObject({ detail: 'No stub.' });
  });

  it('stubs the browser APIs that jsdom lacks', () => {
    expect(window.matchMedia('(max-width: 767px)').matches).toBe(false);
    expect(typeof ResizeObserver).toBe('function');
    expect(typeof Element.prototype.hasPointerCapture).toBe('function');
    expect(URL.createObjectURL(new Blob(['x']))).toMatch(/^blob:/);
  });

  it('does nothing without a window, as in a test file with the node environment', () => {
    vi.stubGlobal('window', undefined);
    try {
      // Inside a test, vitest refuses a new beforeEach. So this call proves that setupDom returns first.
      expect(() => setupDom({ tokenKey: 'test.sessionToken' })).not.toThrow();
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('gives ActionIcon the icons of the app without a provider', () => {
    const { container } = render(createElement(ActionIcon, { action: 'open' }));

    expect(container.querySelector('svg')?.getAttribute('class')).toContain('lucide-external-link');
  });
});

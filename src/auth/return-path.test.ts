import { afterEach, describe, expect, it } from 'vitest';
import { rememberReturnPath, takeReturnPath } from './return-path.js';

describe('returnPath', () => {
  afterEach(() => sessionStorage.clear());

  it('opens the remembered page once after sign-in', () => {
    rememberReturnPath('/b/shop/runs/run-1?tab=stats');

    expect(takeReturnPath()).toBe('/b/shop/runs/run-1?tab=stats');
    expect(takeReturnPath()).toBe('/');
  });

  it('never sends the person back to the sign-in page', () => {
    rememberReturnPath('/login');

    expect(takeReturnPath()).toBe('/');
  });
});

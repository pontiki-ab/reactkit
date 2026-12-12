import { act, render, screen } from '@testing-library/react';
import { toast } from 'sonner';
import { describe, expect, it } from 'vitest';
import { Toaster } from './sonner.js';

describe('Toaster', () => {
  it('shows a toast with the theme it gets', async () => {
    const { container } = render(<Toaster theme="dark" />);
    act(() => {
      toast.success('Saved');
    });
    expect(await screen.findByText('Saved')).toBeTruthy();
    const list = container.ownerDocument.querySelector('[data-sonner-toaster]');
    expect(list?.getAttribute('data-sonner-theme')).toBe('dark');
    expect(list?.getAttribute('data-x-position')).toBe('right');
  });
});

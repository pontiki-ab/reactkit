import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Drawer, DrawerContent, DrawerDescription, DrawerTitle } from './drawer.js';

describe('Drawer', () => {
  it('keeps the attributes that the bolan-fe e2e tests select', () => {
    render(
      <Drawer open>
        <DrawerContent>
          <DrawerTitle>Rate</DrawerTitle>
          <DrawerDescription>Details of one rate.</DrawerDescription>
        </DrawerContent>
      </Drawer>,
    );
    const drawer = screen.getByRole('dialog', { name: 'Rate' });
    expect(drawer.getAttribute('data-vaul-drawer')).toBe('');
    expect(screen.getByTestId('drawer-handle')).toBeTruthy();
  });
});

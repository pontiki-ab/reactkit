import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from './command.js';

describe('Command', () => {
  it('keeps the input at 16 px below md, so iOS does not zoom', () => {
    render(
      <Command>
        <CommandInput placeholder="Search" />
        <CommandList>
          <CommandEmpty>No result</CommandEmpty>
          <CommandGroup heading="Banks">
            <CommandItem>Nordea</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>,
    );
    const input = screen.getByPlaceholderText('Search');
    expect(input.className).toContain('text-base');
    expect(input.className).toContain('md:text-sm');
    expect(screen.getByRole('option', { name: 'Nordea' })).toBeTruthy();
  });
});

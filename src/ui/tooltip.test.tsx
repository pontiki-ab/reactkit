import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './tooltip.js';

describe('Tooltip', () => {
  it('caps its width', () => {
    render(
      <TooltipProvider>
        <Tooltip open>
          <TooltipTrigger>Info</TooltipTrigger>
          <TooltipContent>Updated 3 hours ago</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    );
    expect(screen.getByRole('tooltip').textContent).toBe('Updated 3 hours ago');
    const content = document.querySelector('[data-slot="tooltip-content"]');
    expect(content?.className).toContain('max-w-xs');
  });

  it('stacks two lines and keeps muted text readable', () => {
    render(
      <TooltipProvider>
        <Tooltip open>
          <TooltipTrigger>Info</TooltipTrigger>
          <TooltipContent>
            <p>List rate</p>
            <p className="text-muted-foreground">The rate before any discount.</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    );
    const content = document.querySelector('[data-slot="tooltip-content"]');
    expect(content?.className).toContain('block');
    expect(content?.className).not.toContain('flex');
    expect(content?.className).toContain('[--muted-foreground:');
  });
});

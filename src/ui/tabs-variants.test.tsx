import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Tabs, TabsList, TabsTrigger } from './tabs.js';
import { tabsClass, tabsListVariants, tabsTriggerClass } from './tabs-variants.js';

describe('tabs-variants', () => {
  it('holds the classes of Tabs, TabsList and TabsTrigger', () => {
    render(
      <Tabs defaultValue="rates" data-testid="tabs">
        <TabsList variant="line">
          <TabsTrigger value="rates">Rates</TabsTrigger>
        </TabsList>
      </Tabs>,
    );

    expect(screen.getByTestId('tabs').className).toBe(tabsClass);
    expect(screen.getByRole('tablist').className).toBe(tabsListVariants({ variant: 'line' }));
    expect(screen.getByRole('tab').className).toBe(tabsTriggerClass);
  });

  it('has no "use client", so a server component can import it', () => {
    const source = readFileSync(join(import.meta.dirname, 'tabs-variants.ts'), 'utf8');

    expect(source).not.toMatch(/^['"]use client['"]/m);
  });
});

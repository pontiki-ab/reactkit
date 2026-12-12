import { render } from '@testing-library/react';
import { Bar, BarChart } from 'recharts';
import { describe, expect, it } from 'vitest';
import { ChartContainer, type ChartConfig } from './chart.js';

describe('ChartContainer', () => {
  it('writes the series colours as CSS variables', () => {
    const config = { runs: { label: 'Runs', color: 'var(--primary)' } } satisfies ChartConfig;
    const { container } = render(
      <ChartContainer config={config}>
        <BarChart data={[{ day: 'Mon', runs: 3 }]}>
          <Bar dataKey="runs" fill="var(--color-runs)" />
        </BarChart>
      </ChartContainer>,
    );
    expect(container.querySelector('style')?.textContent).toContain(
      '--color-runs: var(--primary);',
    );
  });
});

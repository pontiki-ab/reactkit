import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './card.js';

describe('Card', () => {
  it('renders every part', () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Rates</CardTitle>
          <CardDescription>Today</CardDescription>
        </CardHeader>
        <CardContent>3.1 %</CardContent>
        <CardFooter>Source</CardFooter>
      </Card>,
    );
    for (const text of ['Rates', 'Today', '3.1 %', 'Source']) {
      expect(screen.getByText(text)).toBeTruthy();
    }
  });
});

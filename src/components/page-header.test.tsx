import { render, screen } from '@testing-library/react';
import { Bug } from 'lucide-react';
import { describe, expect, it } from 'vitest';
import { PageHeader, PageTitleProvider } from './page-header.js';

describe('PageHeader', () => {
  it('names the page and the app in the tab, and goes back to the app name on unmount', () => {
    const { unmount } = render(
      <PageTitleProvider appName="Admin">
        <PageHeader title="Providers" />
      </PageTitleProvider>,
    );

    expect(document.title).toBe('Providers - Admin');
    unmount();
    expect(document.title).toBe('Admin');
  });

  it('takes the tab title from tabTitle when the title is not text', () => {
    render(
      <PageTitleProvider appName="Admin">
        <PageHeader title={<span>SEB</span>} tabTitle="SEB" />
      </PageTitleProvider>,
    );

    expect(document.title).toBe('SEB - Admin');
  });

  it('leaves the tab title alone without a provider', () => {
    document.title = 'Before';
    render(<PageHeader title="Providers" />);

    expect(document.title).toBe('Before');
  });

  it('shows the icon, the description and the meta line', () => {
    const { container } = render(
      <PageHeader
        title="Crawler"
        icon={Bug}
        description="Each column is one run."
        meta={<span>Took 14 s</span>}
      />,
    );

    expect(screen.getByRole('heading', { name: 'Crawler' })).toBeTruthy();
    expect(screen.getByText('Each column is one run.')).toBeTruthy();
    expect(screen.getByText('Took 14 s')).toBeTruthy();
    expect(container.querySelector('svg.lucide-bug')).toBeTruthy();
  });
});

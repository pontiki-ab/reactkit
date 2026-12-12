import { render, screen } from '@testing-library/react';
import { Bug, Plus } from 'lucide-react';
import { describe, expect, it } from 'vitest';
import { Button } from '../ui/button.js';
import { ExternalLink } from './external-link.js';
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

  it('shrinks on a phone only an action that starts with its icon', () => {
    render(
      <PageHeader
        title="Alert"
        actions={
          <>
            <Button>
              <Plus />
              Create
            </Button>
            <ExternalLink href="https://grafana.example.test">Open in Grafana</ExternalLink>
          </>
        }
      />,
    );

    const actions = screen.getByRole('button', { name: 'Create' }).parentElement!;
    // The class names the selector, and jsdom runs it, as the phone rule does.
    expect(actions.className).toContain('[&>:has(>svg:first-child)]:text-[0px]');
    const shrunk = [...actions.querySelectorAll(':scope > :has(> svg:first-child)')];
    expect(shrunk.map((action) => action.textContent)).toEqual(['Create']);
  });
});

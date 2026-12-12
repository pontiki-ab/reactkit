import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MarkdownView } from './index.js';

describe('MarkdownView', () => {
  it('renders Markdown, opens web links in a new tab and drops raw HTML and other links', () => {
    const { container } = render(
      <MarkdownView
        source={
          '**Root cause** in [the PR](https://github.com/x/y/pull/1).\n\n<script>alert(1)</script>\n\n[bad](javascript:alert(1))'
        }
      />,
    );

    expect(screen.getByText('Root cause').tagName).toBe('STRONG');
    const link = screen.getByRole('link', { name: 'the PR' });
    expect(link.getAttribute('target')).toBe('_blank');
    expect(container.querySelector('script')).toBeNull();
    expect(screen.getByText('bad').getAttribute('href')).toBeFalsy();
  });

  it('renders a GitHub table', () => {
    const { container } = render(
      <MarkdownView source={'| Bank | Rate |\n|---|---|\n| SEB | 2 |'} />,
    );

    expect(container.querySelector('td')?.textContent).toBe('SEB');
  });
});

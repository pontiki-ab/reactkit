import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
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

  it('opens a link through onLinkClick in place of a new tab', () => {
    const onLinkClick = vi.fn();
    render(
      <MarkdownView
        source={'[the PR](https://github.com/x/y/pull/1) and [bad](javascript:alert(1))'}
        onLinkClick={onLinkClick}
      />,
    );

    const link = screen.getByRole('link', { name: 'the PR' });
    expect(link.getAttribute('target')).toBeNull();
    expect(link.getAttribute('href')).toBe('https://github.com/x/y/pull/1');
    expect(fireEvent.click(link)).toBe(false);
    fireEvent.click(screen.getByText('bad'));
    expect(onLinkClick.mock.calls).toEqual([['https://github.com/x/y/pull/1']]);
  });

  it('renders an image, and drops it with skipImages', () => {
    const source = 'Logo: ![SEB](https://example.com/seb.png)';
    const { container, rerender } = render(<MarkdownView source={source} />);
    expect(container.querySelector('img')?.getAttribute('src')).toBe('https://example.com/seb.png');

    rerender(<MarkdownView source={source} skipImages />);

    expect(container.querySelector('img')).toBeNull();
    expect(container.textContent).toBe('Logo: ');
  });
});

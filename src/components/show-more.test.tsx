import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useLoadMore, type Page } from '../hooks/use-load-more.js';
import { LocaleProvider } from '../locale/index.js';
import { stubIntersectionObserver } from '../testing/intersection.js';
import { ShowMore } from './show-more.js';

// A real IntersectionObserver reports an element that is already in view as soon as it starts. This
// one reports it inside observe, so a restarted observer asks for a page before the test checks.
function stubElementInView() {
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(private callback: IntersectionObserverCallback) {}
      observe() {
        const entries = [{ isIntersecting: true }] as IntersectionObserverEntry[];
        this.callback(entries, {} as IntersectionObserver);
      }
      disconnect() {}
    },
  );
}

function List({ load }: { load: (offset: number) => Promise<Page<string>> }) {
  const list = useLoadMore(
    (offset) => load(offset),
    [load],
    (s) => s,
  );
  return <ShowMore pages={list} />;
}

function pages(more = vi.fn()) {
  return { hasMore: true, loadingMore: false, moreFailed: false, more };
}

describe('ShowMore', () => {
  it('asks for the next page when the button is clicked', () => {
    const more = vi.fn();
    render(<ShowMore pages={pages(more)} />);
    fireEvent.click(screen.getByRole('button', { name: 'Show more' }));
    expect(more).toHaveBeenCalledTimes(1);
  });

  it('names the button in the language of the provider', () => {
    render(
      <LocaleProvider locale="de">
        <ShowMore pages={pages()} />
      </LocaleProvider>,
    );
    expect(screen.getByRole('button', { name: 'Mehr anzeigen' })).toBeTruthy();
  });

  it('asks for the next page when it scrolls into view', async () => {
    const view = stubIntersectionObserver();
    const more = vi.fn();
    render(<ShowMore pages={pages(more)} />);
    await view.scrollIntoView();
    expect(more).toHaveBeenCalledTimes(1);
  });

  it('is disabled and watches nothing while a page loads', () => {
    stubIntersectionObserver();
    const observe = vi.spyOn(IntersectionObserver.prototype, 'observe');
    render(<ShowMore pages={{ ...pages(), loadingMore: true }} />);
    expect(observe).not.toHaveBeenCalled();
    expect((screen.getByRole('button') as HTMLButtonElement).disabled).toBe(true);
  });

  it('shows and watches nothing without more pages', () => {
    stubIntersectionObserver();
    const observe = vi.spyOn(IntersectionObserver.prototype, 'observe');
    render(<ShowMore pages={{ ...pages(), hasMore: false }} />);
    expect(observe).not.toHaveBeenCalled();
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('sends no second request by itself after a failed next page, and a click tries again', async () => {
    stubElementInView();
    let failNextPage = () => {};
    const nextPage = new Promise<Page<string>>(
      (_, reject) => (failNextPage = () => reject(new Error('next page failed'))),
    );
    const load = vi.fn((offset: number) =>
      offset === 0 ? Promise.resolve({ items: ['a'], total: 2 }) : nextPage,
    );
    const nextPages = () => load.mock.calls.filter(([offset]) => offset > 0).length;
    render(<List load={load} />);
    await waitFor(() => expect(nextPages()).toBe(1));

    await act(async () => failNextPage());
    const button = screen.getByRole('button', { name: 'Show more' }) as HTMLButtonElement;
    await waitFor(() => expect(button.disabled).toBe(false));
    expect(nextPages()).toBe(1);

    fireEvent.click(button);
    expect(nextPages()).toBe(2);
  });
});

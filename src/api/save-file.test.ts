import { afterEach, describe, expect, it, vi } from 'vitest';
import { saveFile } from './save-file.js';

describe('saveFile', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('saves the blob under the name and frees the object URL a minute later', () => {
    vi.useFakeTimers();
    // jsdom has no object URLs, and a click on a link would try to navigate.
    URL.createObjectURL = () => 'blob:test/0';
    URL.revokeObjectURL = vi.fn();
    const clicked: { name: string; href: string | null }[] = [];
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (
      this: HTMLAnchorElement,
    ) {
      clicked.push({ name: this.download, href: this.getAttribute('href') });
    });

    saveFile(new Blob(['{}'], { type: 'application/json' }), 'export-u1.json');

    expect(clicked).toEqual([{ name: 'export-u1.json', href: 'blob:test/0' }]);
    vi.advanceTimersByTime(59_999);
    expect(URL.revokeObjectURL).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:test/0');
  });
});

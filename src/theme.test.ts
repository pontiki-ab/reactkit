import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const read = (path: string) => readFileSync(join(import.meta.dirname, path), 'utf8');

describe('theme.css', () => {
  it('draws the focus outline at full strength', () => {
    expect(read('theme.css')).toMatch(/@apply border-border outline-ring;/);
  });

  it('leaves the focus ring of every ui primitive at full strength', () => {
    const sources = readdirSync(join(import.meta.dirname, 'ui'))
      .filter((name) => name.endsWith('.tsx') && !name.includes('.test.'))
      .map((name) => read(join('ui', name)));
    for (const source of sources) {
      expect(source).not.toMatch(/(focus-visible|focus):ring-[a-z-]+\/\d+/);
      expect(source).not.toMatch(/outline-ring\/\d+/);
    }
  });
});

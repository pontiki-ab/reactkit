import { describe, expect, it } from 'vitest';
import { countText, fill } from './texts.js';

describe('fill', () => {
  it('puts each value into its slot and leaves an unknown slot alone', () => {
    expect(fill('{staff} replied to {to} {later}', { staff: 'Eva', to: 'Anna' })).toBe(
      'Eva replied to Anna {later}',
    );
  });
});

describe('countText', () => {
  it('picks the text for one or for several', () => {
    expect(countText(1, '{count} file', '{count} files')).toBe('1 file');
    expect(countText(2, '{count} file', '{count} files')).toBe('2 files');
  });
});

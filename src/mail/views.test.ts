import { describe, expect, it } from 'vitest';
import { emailListPath, kindLabel, normalAddress, readAddress, viewFilter } from './views.js';

describe('viewFilter', () => {
  it.each([
    ['received', { direction: 'received' }],
    ['unread', { unread: true }],
    ['replies', { kind: ['reply'] }],
    ['sent', { direction: 'sent' }],
    ['all', {}],
  ] as const)('filters %s', (view, filter) => {
    expect(viewFilter(view)).toEqual(filter);
  });
});

describe('normalAddress', () => {
  it('trims and lowercases an address', () => {
    expect(normalAddress(' Anna@Example.TEST ')).toBe('anna@example.test');
  });

  it.each(['anna', 'anna@', 'anna @example.test', 'Anna <anna@example.test>', ''])(
    'refuses %j',
    (value) => {
      expect(normalAddress(value)).toBeNull();
    },
  );
});

describe('readAddress', () => {
  it('keeps a valid address in lowercase', () => {
    expect(readAddress(new URLSearchParams({ address: ' Anna@Example.TEST ' }))).toBe(
      'anna@example.test',
    );
  });

  it('drops a text that is no address', () => {
    expect(readAddress(new URLSearchParams({ address: 'anna' }))).toBe('');
  });

  it('answers an empty text without the parameter', () => {
    expect(readAddress(new URLSearchParams())).toBe('');
  });
});

describe('emailListPath', () => {
  it('leaves out the default view and an empty address', () => {
    expect(emailListPath('received', '')).toBe('/mail');
  });

  it('writes the view without an address', () => {
    expect(emailListPath('all', '')).toBe('/mail?show=all');
  });

  it('writes the address of the default view', () => {
    expect(emailListPath('received', 'anna@example.test')).toBe(
      '/mail?address=anna%40example.test',
    );
  });

  it('writes the view and the address', () => {
    expect(emailListPath('all', 'anna@example.test')).toBe(
      '/mail?show=all&address=anna%40example.test',
    );
  });
});

describe('kindLabel', () => {
  it('takes the label of the app, else the kind', () => {
    expect(kindLabel({ reply: 'Reply' }, 'reply')).toBe('Reply');
    expect(kindLabel({ reply: 'Reply' }, 'sign_in')).toBe('sign_in');
  });
});

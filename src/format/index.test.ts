import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  formatClock,
  formatCount,
  formatCurrency,
  formatDate,
  formatDay,
  formatDuration,
  formatFileSize,
  formatNumber,
  formatPercent,
  formatRelative,
  formatShortDay,
  formatTime,
  regionName,
} from './index.js';

const NBSP = '\u00a0';

describe('formatRelative', () => {
  const now = Date.parse('2026-10-29T12:00:00Z');

  it('names the largest whole unit', () => {
    expect(formatRelative('en', '2026-10-29T11:57:00Z', now)).toBe('3 minutes ago');
    expect(formatRelative('en', '2026-10-27T12:00:00Z', now)).toBe('2 days ago');
    expect(formatRelative('en', '2026-10-26T12:00:00Z', now)).toBe('3 days ago');
    expect(formatRelative('en', '2026-10-29T14:00:00Z', now)).toBe('in 2 hours');
    expect(formatRelative('sv', '2026-10-29T10:00:00Z', now)).toBe('för 2 timmar sedan');
    expect(formatRelative('de', '2026-10-29T11:57:00Z', now)).toBe('vor 3 Minuten');
  });

  it('says just now for the last 45 seconds, in the words of the locale', () => {
    expect(formatRelative('en', '2026-10-29T11:59:30Z', now)).toBe('just now');
    expect(formatRelative('de', '2026-10-29T11:59:30Z', now)).toBe('gerade eben');
    expect(formatRelative('sv', '2026-10-29T11:59:30Z', now)).toBe('nyss');
  });
});

describe('formatTime', () => {
  it('shows the date and the time', () => {
    expect(formatTime('en', '2026-11-28T10:12:00')).toMatch(/^28 Nov 2026,? 10:12$/);
    expect(formatTime('de', '2026-11-28T10:12:00')).toMatch(/^28\.11\.2026,? 10:12$/);
  });
});

describe('formatTime with a time zone', () => {
  it('shows the time in the time zone it gets', () => {
    expect(formatTime('en', '2026-11-28T23:30:00Z', 'Europe/Stockholm')).toMatch(
      /^29 Nov 2026,? 00:30$/,
    );
  });

  it('writes a dash for no time', () => {
    expect(formatTime('en', null)).toBe('-');
    expect(formatTime('en', undefined)).toBe('-');
  });
});

describe('formatClock', () => {
  it('shows hours and minutes on a 24 hour clock', () => {
    expect(formatClock('en', '2026-12-11T07:07:00')).toBe('07:07');
    expect(formatClock('sv', '2026-12-11T19:45:00')).toBe('19:45');
  });

  it('shows the clock in the time zone it gets', () => {
    expect(formatClock('sv', '2026-12-11T19:45:00Z', 'Europe/Stockholm')).toBe('20:45');
  });
});

describe('formatDay', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('shows the day, a short month and the year', () => {
    expect(formatDay('en', '2026-11-28')).toBe('28 Nov 2026');
    expect(formatDay('sv', '2026-11-28')).toBe('28 nov. 2026');
  });

  it('shows the same day in a time zone west of UTC', () => {
    vi.stubEnv('TZ', 'America/New_York');
    expect(formatDay('en', '2026-03-01')).toBe('1 Mar 2026');
    expect(formatShortDay('en', '2026-03-01')).toBe('1 Mar');
  });
});

describe('formatDate', () => {
  it('shows the day of a timestamp in the time zone it gets', () => {
    expect(formatDate('sv', '2026-11-14T23:30:00Z', 'Europe/Stockholm')).toBe('15 november 2026');
    expect(formatDate('en', '2026-11-14T23:30:00Z', 'Europe/Stockholm')).toBe('15 November 2026');
  });

  it('keeps a bare day on that day', () => {
    expect(formatDate('en', '2026-12-09', 'America/New_York')).toBe('9 December 2026');
    expect(formatDate('de', '2026-12-09')).toBe('9. Dezember 2026');
  });
});

describe('formatNumber and formatCount', () => {
  it('groups thousands in the way of the locale', () => {
    expect(formatNumber('en', 1234)).toBe('1,234');
    expect(formatNumber('de', 1234)).toBe('1.234');
    expect(formatNumber('sv', 1234)).toBe(`1${NBSP}234`);
  });

  it('shows a dash for no count', () => {
    expect(formatCount('en', 1234)).toBe('1,234');
    expect(formatCount('en', undefined)).toBe('-');
    expect(formatCount('en', null)).toBe('-');
  });
});

describe('formatPercent', () => {
  it('glues the number to the sign with a no-break space', () => {
    expect(formatPercent('sv', 2.5)).toBe(`2,5${NBSP}%`);
    expect(formatPercent('en', 2.5)).toBe(`2.5${NBSP}%`);
  });

  it('takes the fraction digits of the caller', () => {
    const rate = { minimumFractionDigits: 2, maximumFractionDigits: 4 };
    expect(formatPercent('sv', 2.6, rate)).toBe(`2,60${NBSP}%`);
    expect(formatPercent('en', 2.6125, rate)).toBe(`2.6125${NBSP}%`);
  });
});

describe('formatCurrency', () => {
  it('glues the amount to the currency with a no-break space', () => {
    const whole = { maximumFractionDigits: 0 };
    expect(formatCurrency('sv', 1150000, 'SEK', whole)).toBe(`1${NBSP}150${NBSP}000${NBSP}kr`);
    expect(formatCurrency('en', 1150000, 'SEK', whole)).toBe(`kr${NBSP}1,150,000`);
    expect(formatCurrency('de', 1150.5, 'EUR')).toBe(`1.150,50${NBSP}€`);
    expect(formatCurrency('en', 0.54, 'USD')).toBe('$0.54');
  });

  it('puts the symbol after the number with symbolAfter', () => {
    const after = { maximumFractionDigits: 0, symbolAfter: true };
    expect(formatCurrency('en', 1150000, 'SEK', after)).toBe(`1,150,000${NBSP}kr`);
    expect(formatCurrency('sv', 1150000, 'SEK', after)).toBe(`1${NBSP}150${NBSP}000${NBSP}kr`);
    expect(formatCurrency('en', -500, 'SEK', after)).toBe(`-500${NBSP}kr`);
  });
});

describe('formatDuration', () => {
  it('picks seconds, minutes or hours and minutes', () => {
    expect(formatDuration('en', 14_600)).toBe(`15${NBSP}s`);
    expect(formatDuration('en', 4 * 60_000 + 10_000)).toBe(`4${NBSP}min`);
    expect(formatDuration('en', 65 * 60_000)).toBe(`1${NBSP}h 5${NBSP}min`);
    expect(formatDuration('en', 120 * 60_000)).toBe(`2${NBSP}h`);
  });
});

describe('formatFileSize', () => {
  it('shows kB below one megabyte and the decimal mark of the locale', () => {
    expect(formatFileSize('en', 2048)).toBe(`2${NBSP}kB`);
    expect(formatFileSize('en', 61_000_000)).toBe(`61.0${NBSP}MB`);
    expect(formatFileSize('de', 1_500_000)).toBe(`1,5${NBSP}MB`);
  });
});

describe('regionName', () => {
  it('names a country in the language of the locale', () => {
    expect(regionName('sv', 'NO')).toBe('Norge');
    expect(regionName('en', 'NO')).toBe('Norway');
  });
});

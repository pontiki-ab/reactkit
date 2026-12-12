import { texts, type Locale } from '../locale/texts.js';

// The ui rules ask for a no-break space between a number and its unit, so a rate never wraps.
const NBSP = '\u00a0';

const regions: Record<Locale, string> = { en: 'GB', de: 'DE', sv: 'SE' };

function languageTag(locale: Locale): string {
  return `${locale}-${regions[locale]}`;
}

export type FractionDigits = Pick<
  Intl.NumberFormatOptions,
  'minimumFractionDigits' | 'maximumFractionDigits'
>;

export function formatNumber(locale: Locale, value: number, digits?: FractionDigits): string {
  return new Intl.NumberFormat(languageTag(locale), digits).format(value);
}

// formatCount shows a dash for an absent number, such as a count the API leaves out.
export function formatCount(locale: Locale, value: number | null | undefined): string {
  return value == null ? '-' : formatNumber(locale, value);
}

// formatPercent takes a value in percent, so 2.5 shows as 2.5 % in English and 2,5 % in Swedish.
export function formatPercent(locale: Locale, value: number, digits?: FractionDigits): string {
  return `${formatNumber(locale, value, digits)}${NBSP}%`;
}

export interface CurrencyOptions extends FractionDigits {
  // symbolAfter puts the symbol after the number in every language, so 1150000 SEK shows as
  // 1,150,000 kr in English too.
  symbolAfter?: boolean;
}

// formatCurrency takes an ISO 4217 code such as SEK. Intl places the symbol and glues it with a
// no-break space, so 1150000 SEK shows as 1 150 000 kr in Swedish and kr 1,150,000 in English.
export function formatCurrency(
  locale: Locale,
  amount: number,
  currency: string,
  { symbolAfter = false, ...digits }: CurrencyOptions = {},
): string {
  const format = new Intl.NumberFormat(languageTag(locale), {
    style: 'currency',
    currency,
    currencyDisplay: 'narrowSymbol',
    ...digits,
  });
  if (!symbolAfter) return format.format(amount);
  const parts = format.formatToParts(amount);
  const symbol = parts.find((part) => part.type === 'currency')?.value ?? currency;
  const number = parts
    .filter((part) => part.type !== 'currency' && !(part.type === 'literal' && !part.value.trim()))
    .map((part) => part.value)
    .join('');
  return `${number}${NBSP}${symbol}`;
}

// formatFileSize picks kB below 1 MB, so a small file does not read 0.0 MB.
export function formatFileSize(locale: Locale, bytes: number): string {
  if (bytes < 1_000_000) return `${Math.max(1, Math.round(bytes / 1000))}${NBSP}kB`;
  const megabytes = formatNumber(locale, bytes / 1_000_000, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  return `${megabytes}${NBSP}MB`;
}

// formatDuration rounds to whole seconds below a minute and to whole minutes above.
export function formatDuration(locale: Locale, ms: number): string {
  const seconds = Math.round(ms / 1000);
  if (seconds < 60) return `${formatNumber(locale, seconds)}${NBSP}s`;
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${formatNumber(locale, minutes)}${NBSP}min`;
  const hours = `${formatNumber(locale, Math.floor(minutes / 60))}${NBSP}h`;
  const rest = minutes % 60;
  return rest === 0 ? hours : `${hours} ${rest}${NBSP}min`;
}

// formatTime shows the date and the time of a timestamp, or - for none. Without timeZone it uses the
// time zone of the browser. A server render runs in UTC, so it passes the time zone of its readers.
export function formatTime(
  locale: Locale,
  iso: string | null | undefined,
  timeZone?: string,
): string {
  if (iso == null) return '-';
  return new Date(iso).toLocaleString(languageTag(locale), {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone,
  });
}

// formatClock shows the hours and minutes of a timestamp. timeZone works as in formatTime.
export function formatClock(locale: Locale, iso: string, timeZone?: string): string {
  return new Date(iso).toLocaleTimeString(languageTag(locale), {
    hour: '2-digit',
    minute: '2-digit',
    timeZone,
  });
}

const BARE_DAY = /^\d{4}-\d{2}-\d{2}$/;

// The API sends a day as YYYY-MM-DD. Reading and printing it in UTC keeps the day in every time zone.
function utcDay(locale: Locale, day: string, options: Intl.DateTimeFormatOptions): string {
  return new Date(`${day}T00:00:00Z`).toLocaleDateString(languageTag(locale), {
    ...options,
    timeZone: 'UTC',
  });
}

export function formatDay(locale: Locale, day: string): string {
  return utcDay(locale, day, { day: 'numeric', month: 'short', year: 'numeric' });
}

export function formatShortDay(locale: Locale, day: string): string {
  return utcDay(locale, day, { day: 'numeric', month: 'short' });
}

// formatDate shows a day or a timestamp as a long date. A bare day such as 2026-12-09 stays that day
// in every time zone. A server runs in UTC, so a server render passes the time zone of its readers.
export function formatDate(locale: Locale, value: string, timeZone?: string): string {
  if (BARE_DAY.test(value)) return utcDay(locale, value, { dateStyle: 'long' });
  return new Date(value).toLocaleDateString(languageTag(locale), { dateStyle: 'long', timeZone });
}

const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ['year', 365 * 24 * 3600],
  ['month', 30 * 24 * 3600],
  ['week', 7 * 24 * 3600],
  ['day', 24 * 3600],
  ['hour', 3600],
  ['minute', 60],
];

// formatRelative names the largest whole unit between a timestamp and now, in the past or the future.
export function formatRelative(locale: Locale, iso: string, now = Date.now()): string {
  const seconds = Math.round((new Date(iso).getTime() - now) / 1000);
  const words = new Intl.RelativeTimeFormat(languageTag(locale), { numeric: 'auto' });
  for (const [unit, size] of UNITS) {
    if (Math.abs(seconds) >= size) return words.format(Math.trunc(seconds / size), unit);
  }
  return Math.abs(seconds) < 45 ? texts[locale].justNow : words.format(seconds, 'second');
}

// regionName names a country by its ISO 3166 code, such as Norge for NO in Swedish.
export function regionName(locale: Locale, code: string): string {
  return new Intl.DisplayNames(languageTag(locale), { type: 'region' }).of(code) ?? code;
}

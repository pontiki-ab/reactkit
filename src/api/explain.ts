import { texts, type Locale } from '../locale/texts.js';

// explain turns the status of a failed call into a sentence that says what to do. It never reads the
// problem detail, because gokit writes the detail for a log.
export function explain(status: number, locale: Locale = 'en'): string {
  const t = texts[locale];
  switch (status) {
    case 0:
      return t.apiUnreachable;
    case 401:
      return t.apiSessionEnded;
    case 403:
      return t.apiNoAccess;
    case 404:
      return t.apiNotFound;
    case 409:
      return t.apiConflict;
    case 413:
      return t.apiTooLarge;
    case 422:
      return t.apiRejected;
    case 429:
      return t.apiTooManyRequests;
    case 503:
      return t.apiUnavailable;
    default:
      return status >= 500 ? t.apiServerError : t.apiFailed;
  }
}

import { z } from 'zod';
import { withParam } from '../hooks/url-params.js';
import type { EmailFilter } from './types.js';

export const VIEWS = ['received', 'unread', 'replies', 'sent', 'all'] as const;

export type View = (typeof VIEWS)[number];

export const VIEW_PARAM = 'show';
export const ADDRESS_PARAM = 'address';
export const TESTS_PARAM = 'tests';

// The address rule of both app APIs: an email address of up to 254 characters, without a display name.
const emailAddress = z
  .email()
  .max(254)
  .regex(/^[^\s<>",;@]+@[^\s<>",;@]+$/);

export function viewFilter(view: View): EmailFilter {
  switch (view) {
    case 'received':
      return { direction: 'received' };
    case 'unread':
      return { unread: true };
    case 'replies':
      return { kind: ['reply'] };
    case 'sent':
      return { direction: 'sent' };
    case 'all':
      return {};
  }
}

// normalAddress trims and lowercases the text. It returns null when the API would refuse the result.
export function normalAddress(text: string): string | null {
  const value = text.trim().toLowerCase();
  return emailAddress.safeParse(value).success ? value : null;
}

// readAddress keeps only an address that the API accepts, so a hand-edited link cannot cause a 400.
export function readAddress(params: URLSearchParams): string {
  return normalAddress(params.get(ADDRESS_PARAM) ?? '') ?? '';
}

export function emailListPath(view: View, address: string): string {
  let params = new URLSearchParams();
  params = withParam(params, VIEW_PARAM, view === 'received' ? '' : view);
  params = withParam(params, ADDRESS_PARAM, address);
  const query = params.toString();
  return query ? `/mail?${query}` : '/mail';
}

// kindLabel names a kind of email by the labels of the app, else by the kind itself.
export function kindLabel(labels: Record<string, string>, kind: string): string {
  return labels[kind] ?? kind;
}

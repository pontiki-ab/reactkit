'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { texts, type KitText, type Locale } from './texts.js';

export type { KitText, Locale };

const LocaleContext = createContext<Locale>('en');

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

// useLocale returns the locale of the provider, for a call to format or explain.
export function useLocale(): Locale {
  return useContext(LocaleContext);
}

export function useKitText(): KitText {
  return texts[useLocale()];
}

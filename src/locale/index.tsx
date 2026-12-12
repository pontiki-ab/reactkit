'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { texts, type KitText, type Locale } from './texts.js';

export type { KitText, Locale };

const LocaleContext = createContext<KitText>(texts.en);

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={texts[locale]}>{children}</LocaleContext.Provider>;
}

export function useKitText(): KitText {
  return useContext(LocaleContext);
}

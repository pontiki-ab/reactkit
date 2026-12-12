'use client';

import { createContext, useContext, type ReactNode } from 'react';

export type Locale = 'en' | 'de' | 'sv';

export interface KitText {
  close: string;
  more: string;
  sidebar: string;
  sidebarDescription: string;
  sidebarToggle: string;
}

const tables: Record<Locale, KitText> = {
  en: {
    close: 'Close',
    more: 'More',
    sidebar: 'Sidebar',
    sidebarDescription: 'Shows the sidebar on a phone.',
    sidebarToggle: 'Show or hide the sidebar',
  },
  de: {
    close: 'Schließen',
    more: 'Mehr',
    sidebar: 'Seitenleiste',
    sidebarDescription: 'Zeigt die Seitenleiste auf dem Handy.',
    sidebarToggle: 'Seitenleiste ein- oder ausblenden',
  },
  sv: {
    close: 'Stäng',
    more: 'Mer',
    sidebar: 'Sidomeny',
    sidebarDescription: 'Visar sidomenyn på mobilen.',
    sidebarToggle: 'Visa eller dölj sidomenyn',
  },
};

const LocaleContext = createContext<KitText>(tables.en);

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={tables[locale]}>{children}</LocaleContext.Provider>;
}

export function useKitText(): KitText {
  return useContext(LocaleContext);
}

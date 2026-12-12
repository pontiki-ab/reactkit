'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { SiteLanguage } from './language-toggle.js';

interface LanguageLinksState {
  links: SiteLanguage[] | null;
  setLinks: (links: SiteLanguage[] | null) => void;
}

const LanguageLinksContext = createContext<LanguageLinksState>({
  links: null,
  setLinks: () => {},
});

// LanguageLinksProvider holds the language links that a page sets with PageLanguages. SiteHeader
// shows them in place of its languages.
export function LanguageLinksProvider({ children }: { children: ReactNode }) {
  const [links, setLinks] = useState<SiteLanguage[] | null>(null);
  return (
    <LanguageLinksContext.Provider value={{ links, setLinks }}>
      {children}
    </LanguageLinksContext.Provider>
  );
}

// usePageLanguages returns the language links of the current page, or null when it sets none.
export function usePageLanguages(): SiteLanguage[] | null {
  return useContext(LanguageLinksContext).links;
}

// PageLanguages sets the language links of a page whose slug differs per language, such as a news
// article. The header otherwise keeps the slug of the current language. It takes effect after
// hydration, so the page must also answer the slug of the other language. The JSON key keeps a new
// array with the same links from setting them again.
export function PageLanguages({ links }: { links: SiteLanguage[] }) {
  const { setLinks } = useContext(LanguageLinksContext);
  const key = JSON.stringify(links);
  useEffect(() => {
    setLinks(JSON.parse(key) as SiteLanguage[]);
    return () => setLinks(null);
  }, [key, setLinks]);
  return null;
}

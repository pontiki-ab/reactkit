'use client';

import { useKitText, useLocale } from '../locale/index.js';
import type { Locale } from '../locale/texts.js';
import { buttonVariants } from '../ui/button.js';
import { cn } from '../ui/cn.js';
import { LocaleFlag } from './locale-flag.js';

// Each language shows under its own name, so a reader finds it in any locale of the page.
const LANGUAGE_NAMES: Record<Locale, string> = {
  en: 'English',
  de: 'Deutsch',
  sv: 'Svenska',
};

// SiteLanguage is one language of the site and the path of the current page in it, such as
// { locale: 'en', href: '/en/savings-accounts' }.
export interface SiteLanguage {
  locale: Locale;
  href: string;
}

// LanguageToggle links to the current page in each language. It is a plain link, so the switch loads
// the whole page in the other language. compact hides the names below the xl breakpoint, so the header
// fits on a phone. The link label still names the language.
export function LanguageToggle({
  languages,
  compact = false,
}: {
  languages: SiteLanguage[];
  compact?: boolean;
}) {
  const current = useLocale();
  const text = useKitText();
  return (
    <div className="flex gap-1">
      {languages.map(({ locale, href }) => {
        const isActive = locale === current;
        return (
          <a
            key={locale}
            href={href}
            hrefLang={locale}
            className={buttonVariants({ variant: isActive ? 'secondary' : 'ghost', size: 'sm' })}
            aria-current={isActive ? 'page' : undefined}
            aria-label={text.switchLanguage.replace('{language}', LANGUAGE_NAMES[locale])}
          >
            <LocaleFlag locale={locale} />
            <span lang={locale} className={cn(compact && 'max-xl:hidden')}>
              {LANGUAGE_NAMES[locale]}
            </span>
          </a>
        );
      })}
    </div>
  );
}

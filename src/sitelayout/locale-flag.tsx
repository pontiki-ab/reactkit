import { useId } from 'react';
import type { Locale } from '../locale/texts.js';

// The flag colours are the official ones. They stay the same in the dark theme, so they are no tokens.

function SwedishFlag({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 16 10" className={className} aria-hidden="true" focusable="false">
      <rect width="16" height="10" fill="#006aa7" />
      <rect x="5" width="2" height="10" fill="#fecc00" />
      <rect y="4" width="16" height="2" fill="#fecc00" />
    </svg>
  );
}

function GermanFlag({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 5 3" className={className} aria-hidden="true" focusable="false">
      <rect width="5" height="3" fill="#000000" />
      <rect y="1" width="5" height="1" fill="#dd0000" />
      <rect y="2" width="5" height="1" fill="#ffce00" />
    </svg>
  );
}

// The red diagonals of the Union Jack sit off-centre against the white ones, so a clip path cuts them.
function BritishFlag({ className }: { className: string }) {
  const clipId = useId();
  return (
    <svg viewBox="0 0 60 30" className={className} aria-hidden="true" focusable="false">
      <clipPath id={clipId}>
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#ffffff" strokeWidth="6" />
      <path
        d="M0,0 L60,30 M60,0 L0,30"
        clipPath={`url(#${clipId})`}
        stroke="#c8102e"
        strokeWidth="4"
      />
      <path d="M30,0 v30 M0,15 h60" stroke="#ffffff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#c8102e" strokeWidth="6" />
    </svg>
  );
}

// A size- class keeps Button from forcing its square icon size on the flag.
const FLAG_CLASS = 'size-auto h-3.5 rounded-xs border border-border';

// LocaleFlag is the flag of a locale's language, as decoration next to the language name.
export function LocaleFlag({ locale }: { locale: Locale }) {
  switch (locale) {
    case 'sv':
      return <SwedishFlag className={FLAG_CLASS} />;
    case 'de':
      return <GermanFlag className={FLAG_CLASS} />;
    case 'en':
      return <BritishFlag className={FLAG_CLASS} />;
  }
}

// TURNSTILE_ORIGIN serves the Turnstile script and the widget iframe.
export const TURNSTILE_ORIGIN = 'https://challenges.cloudflare.com';

export interface CspOrigins {
  // apiOrigins are the API hosts the browser calls, such as https://api.example.com.
  apiOrigins: string[];
  // umamiOrigin is the host of the Umami script. Leave it out when the site loads no Umami.
  umamiOrigin?: string;
  // turnstileOrigin is TURNSTILE_ORIGIN on a site with a Turnstile field.
  turnstileOrigin?: string;
  // imgSources are the image sources beyond 'self', such as data: or the API origin.
  imgSources?: string[];
}

function directive(name: string, sources: (string | undefined)[]): string {
  return [name, ...sources.filter(Boolean)].join(' ');
}

// contentSecurityPolicy is the CSP of a Next.js site.
// script-src needs 'unsafe-inline' for the inline self.__next_f.push scripts of every App Router page.
// A nonce needs dynamic rendering, which turns ISR off. next dev needs 'unsafe-eval' for the debug
// stacks of React. Production never evals. style-src needs 'unsafe-inline' for the style attributes
// of React and the <style> tags of experimental.inlineCss.
export function contentSecurityPolicy({
  apiOrigins,
  umamiOrigin,
  turnstileOrigin,
  imgSources = [],
}: CspOrigins): string {
  const dev = process.env.NODE_ENV === 'development';
  return [
    "default-src 'self'",
    directive('script-src', [
      "'self'",
      "'unsafe-inline'",
      dev ? "'unsafe-eval'" : undefined,
      umamiOrigin,
      turnstileOrigin,
    ]),
    "style-src 'self' 'unsafe-inline'",
    directive('img-src', ["'self'", ...imgSources]),
    "font-src 'self'",
    directive('connect-src', ["'self'", umamiOrigin, ...apiOrigins]),
    ...(turnstileOrigin ? [`frame-src ${turnstileOrigin}`] : []),
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join('; ');
}

export interface Header {
  key: string;
  value: string;
}

// securityHeaders are the headers of every answer, for headers() in next.config.ts.
export function securityHeaders(origins: CspOrigins): Header[] {
  return [
    { key: 'Content-Security-Policy', value: contentSecurityPolicy(origins) },
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  ];
}

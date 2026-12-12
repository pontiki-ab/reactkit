import { afterEach, describe, expect, it, vi } from 'vitest';
import { TURNSTILE_ORIGIN, contentSecurityPolicy, securityHeaders } from './index.js';

const API = 'https://api.example.test';
const UMAMI = 'https://analytics.example.test';

function directives(csp: string): Record<string, string> {
  return Object.fromEntries(
    csp.split('; ').map((part) => {
      const [name, ...sources] = part.split(' ');
      return [name, sources.join(' ')];
    }),
  );
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('contentSecurityPolicy', () => {
  it('allows the API, Umami and Turnstile where each loads', () => {
    const csp = directives(
      contentSecurityPolicy({
        apiOrigins: [API],
        umamiOrigin: UMAMI,
        turnstileOrigin: TURNSTILE_ORIGIN,
        imgSources: ['data:', API],
      }),
    );
    expect(csp).toEqual({
      'default-src': "'self'",
      'script-src': `'self' 'unsafe-inline' ${UMAMI} ${TURNSTILE_ORIGIN}`,
      'style-src': "'self' 'unsafe-inline'",
      'img-src': `'self' data: ${API}`,
      'font-src': "'self'",
      'connect-src': `'self' ${UMAMI} ${API}`,
      'frame-src': TURNSTILE_ORIGIN,
      'object-src': "'none'",
      'base-uri': "'self'",
      'form-action': "'self'",
      'frame-ancestors': "'none'",
    });
  });

  it('leaves out what the site does not load', () => {
    const csp = directives(contentSecurityPolicy({ apiOrigins: [API] }));
    expect(csp['script-src']).toBe("'self' 'unsafe-inline'");
    expect(csp['connect-src']).toBe(`'self' ${API}`);
    expect(csp['img-src']).toBe("'self'");
    expect(csp).not.toHaveProperty('frame-src');
  });

  it('allows eval only under next dev', () => {
    expect(contentSecurityPolicy({ apiOrigins: [] })).not.toContain('unsafe-eval');
    vi.stubEnv('NODE_ENV', 'development');
    expect(directives(contentSecurityPolicy({ apiOrigins: [] }))['script-src']).toBe(
      "'self' 'unsafe-inline' 'unsafe-eval'",
    );
  });
});

describe('securityHeaders', () => {
  it('sends the CSP with the other security headers', () => {
    const headers = securityHeaders({ apiOrigins: [API] });
    expect(headers.map((header) => header.key)).toEqual([
      'Content-Security-Policy',
      'X-Frame-Options',
      'X-Content-Type-Options',
      'Referrer-Policy',
      'Strict-Transport-Security',
      'Permissions-Policy',
    ]);
    expect(headers[0].value).toBe(contentSecurityPolicy({ apiOrigins: [API] }));
  });
});

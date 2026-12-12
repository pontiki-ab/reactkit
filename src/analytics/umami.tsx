'use client';

import { usePathname } from 'next/navigation.js';

export interface UmamiProps {
  // websiteId comes from the build env. Without it the site loads no tracker.
  websiteId: string | undefined;
  // src is the URL of the tracker script, such as https://analytics.example.com/script.js.
  src: string;
  // skipPaths are the pages that load no tracker, such as a sign-in page with a code in its address.
  skipPaths?: string[];
  // beforeSend names a global function that Umami calls with each event before it sends it.
  beforeSend?: string;
}

function withTrailingSlash(path: string): string {
  return path.endsWith('/') ? path : `${path}/`;
}

// Umami loads the tracker. React 19 hoists an async script into the head and loads it once, also after
// a client-side navigation. next/script is a CommonJS module, whose default export differs between
// Node and the Next.js bundler. data-exclude-hash keeps the part after # out of every page view,
// because a link can carry a token there.
export function Umami({ websiteId, src, skipPaths = [], beforeSend }: UmamiProps) {
  const pathname = withTrailingSlash(usePathname() ?? '/');
  if (!websiteId || skipPaths.some((path) => withTrailingSlash(path) === pathname)) {
    return null;
  }
  return (
    <script
      async
      src={src}
      data-website-id={websiteId}
      data-exclude-hash="true"
      data-before-send={beforeSend}
    />
  );
}

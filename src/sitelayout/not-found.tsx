'use client';

import { ArrowLeft, Home } from 'lucide-react';
import { useKitText } from '../locale/index.js';
import { Button } from '../ui/button.js';
import { Card, CardContent } from '../ui/card.js';
import type { LinkItem, SiteLink } from './link.js';
import { PageShell } from './page-shell.js';

// SiteNotFound is the 404 page: a link home, a back button and the links, such as the most visited pages.
export function SiteNotFound<H>({
  Link,
  links = [],
}: {
  Link: SiteLink<H | '/'>;
  links?: LinkItem<H>[];
}) {
  const text = useKitText();
  return (
    <PageShell>
      <Card className="overflow-hidden">
        <CardContent className="py-12">
          <div className="flex flex-col items-center text-center">
            <p className="mb-4 text-8xl font-bold text-muted-foreground select-none">404</p>
            <h1 className="mt-2 mb-4 text-3xl font-bold">{text.notFoundTitle}</h1>
            <p className="mb-8 max-w-md text-muted-foreground">{text.pageNotFoundBody}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild>
                <Link href="/">
                  <Home />
                  {text.notFoundHome}
                </Link>
              </Button>
              <Button variant="outline" onClick={() => window.history.back()}>
                <ArrowLeft />
                {text.goBack}
              </Button>
            </div>
            {links.length > 0 && (
              <nav
                aria-label={text.popularPages}
                className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2"
              >
                {links.map((link) => (
                  <Link key={link.label} href={link.href} className="text-primary hover:underline">
                    {link.label}
                  </Link>
                ))}
              </nav>
            )}
          </div>
        </CardContent>
      </Card>
    </PageShell>
  );
}

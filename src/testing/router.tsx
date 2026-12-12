'use client';

import { render } from '@testing-library/react';
import type { ReactNode } from 'react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { TooltipProvider } from '../ui/tooltip.js';

// renderAt renders a page inside a router and a tooltip provider. With at, the page sits on the
// route pattern and opens at the path.
export function renderAt(ui: ReactNode, { at }: { at?: { pattern: string; path: string } } = {}) {
  return render(
    <TooltipProvider>
      <MemoryRouter initialEntries={at ? [at.path] : undefined}>
        {at ? (
          <Routes>
            <Route path={at.pattern} element={ui} />
          </Routes>
        ) : (
          ui
        )}
      </MemoryRouter>
    </TooltipProvider>,
  );
}

// renderRoutes renders several routes inside a router and opens the path. A key of routes is a
// route pattern.
export function renderRoutes(path: string, routes: Record<string, ReactNode>) {
  return render(
    <TooltipProvider>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          {Object.entries(routes).map(([pattern, element]) => (
            <Route key={pattern} path={pattern} element={element} />
          ))}
        </Routes>
      </MemoryRouter>
    </TooltipProvider>,
  );
}

// Address shows the path and query of the router, so a test can check where a click led.
export function Address() {
  const { pathname, search } = useLocation();
  return <output data-testid="address">{pathname + search}</output>;
}

# reactkit

React code that the yama6a frontends share. Today it holds the ESLint, Prettier and TypeScript configs, the Tailwind theme, the text tables, the shadcn primitives, the house components, the formatting functions, the shared hooks, the API clients, the Google sign-in, the app shell of a single-page app, the Markdown renderers and the test and mock helpers. The SEO helpers follow.

## Install

```bash
npm install @yama6a/reactkit
```

- ESM only. Each module has its own import path, such as `@yama6a/reactkit/config/eslint`. The package has no root import.
- React 19 and Tailwind 4. The theme and the `ui` modules need both.

| Import                                       | What it holds                                                                                                       |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `@yama6a/reactkit/config/eslint`             | `base` for a Vite app, `next()` for a Next.js app, `featureBoundaries` for the import rules between feature folders |
| `@yama6a/reactkit/config/prettier`           | the Prettier config of every yama6a frontend                                                                        |
| `@yama6a/reactkit/config/tsconfig/vite.json` | the compiler options of a Vite app                                                                                  |
| `@yama6a/reactkit/config/tsconfig/next.json` | the compiler options of a Next.js app                                                                               |
| `@yama6a/reactkit/theme.css`                 | the Tailwind theme: token mapping, status tones, hover tokens, `.dark` variant, base layer                          |
| `@yama6a/reactkit/locale`                    | `LocaleProvider` and `useKitText()`, the English, German and Swedish texts of the reactkit components               |
| `@yama6a/reactkit/ui/<name>`                 | one shadcn primitive per file, such as `ui/button` or `ui/dialog`                                                   |
| `@yama6a/reactkit/ui/cn`                     | `cn()`, which joins class names with clsx and resolves Tailwind conflicts with tailwind-merge                       |
| `@yama6a/reactkit/components/<name>`         | one house component per file, such as `components/page-header` or `components/data-table`                           |
| `@yama6a/reactkit/format`                    | numbers, percent, currency, file sizes, durations, dates and relative time in the language of a locale              |
| `@yama6a/reactkit/hooks`                     | `useLoad`, `useLoadMore`, `useAction`, `usePolling`, `usePageTitle` and the media query hooks                       |
| `@yama6a/reactkit/hooks/url-params`          | `useUrlParam` and `useChoiceParam`, which keep a filter in the address with react-router                            |
| `@yama6a/reactkit/api`                       | `createClient`, the browser client of an app API, plus `ApiError`, `apiPath`, `withQuery` and `saveFile`            |
| `@yama6a/reactkit/api/server`                | `createServerClient`, the client of a Next.js server render, plus `ApiError`, `apiPath` and `withQuery`             |
| `@yama6a/reactkit/api/mock`                  | `isMockMode` and `findFixture` for the mock mode of a data site                                                     |
| `@yama6a/reactkit/auth`                      | `LoginPage`, `RequireToken`, `useSignOut`, `createSession` and the return path of the Google sign-in                |
| `@yama6a/reactkit/shell`                     | `AppShell`, `SidebarNav`, `TopBar`, `UserMenu`, `ThemeMenu`, `NotFoundPage`, `ErrorBoundary`                        |
| `@yama6a/reactkit/markdown`                  | `MarkdownView`, a React component for Markdown that a person or a model wrote                                       |
| `@yama6a/reactkit/markdown/server`           | `renderMarkdown`, which turns an article body into sanitized HTML on the server                                     |
| `@yama6a/reactkit/testing`                   | `setupDom` for the vitest setup file, the fetch, XHR, IntersectionObserver and download stubs                       |
| `@yama6a/reactkit/testing/router`            | `renderAt`, `renderRoutes` and `Address`, which render a page inside a router                                       |
| `@yama6a/reactkit/mocks`                     | the msw responders and `startMocks`, for the mock mode of a single-page app                                         |

## config

### ESLint

A Vite app:

```js
// eslint.config.js
import { defineConfig } from 'eslint/config';
import { base, featureBoundaries } from '@yama6a/reactkit/config/eslint';

const FEATURES = ['admin', 'brand', 'networks', 'runs'];

export default defineConfig(base, featureBoundaries(FEATURES));
```

A Next.js app:

```js
// eslint.config.mjs
import { defineConfig } from 'eslint/config';
import { next } from '@yama6a/reactkit/config/eslint';

export default defineConfig(next());
```

- reactkit brings `@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` and `eslint-config-prettier`. Drop them from the app's own `devDependencies`.
- The app installs `eslint` 10. A Next.js app also installs `eslint-config-next`. `next` is a function, so a Vite app never loads `eslint-config-next`.
- `base` lints `**/*.{ts,tsx}` with the JS, typescript-eslint and react-hooks recommended rules. It ignores `dist` and `src/generated`. An unused name that starts with `_` is allowed.
- `next()` holds the Next.js core-web-vitals and TypeScript rules. It ignores `.next`, `out`, `build`, `next-env.d.ts` and the Playwright output.
- Both end with `eslint-config-prettier`. An app config after them must not turn a formatting rule back on.
- `featureBoundaries(features, { root, appImports, allow })` gives each folder `<root>/<feature>/` a `no-restricted-imports` rule. A feature then imports no other feature, no `mocks/` file, and from `app/` only the modules in `appImports`. `root` defaults to `src`, `appImports` to `['session']`.
- `allow` names the features that a feature may import. With `{ home: ['rates', 'finder'] }`, `src/home/` may import `src/rates/` and `src/finder/`. Every other feature still may not.
- A test file, `*.test.ts` or `*.test.tsx`, may import from `mocks/`, such as a fixture. The other rules hold for it.
- Feature folders under `src/pages/`, where a page may import `app/api` and `app/config`:

  ```js
  featureBoundaries(PAGES, { root: 'src/pages', appImports: ['api', 'config'] });
  ```

- A later config that sets `no-restricted-imports` for the same files replaces the feature rule. ESLint does not merge two settings of one rule.

### Prettier

```json
"@yama6a/reactkit/config/prettier"
```

That one string is the whole `.prettierrc.json`. Prettier cannot extend a shared config. An app that needs another option imports the JSON in a `prettier.config.js` and spreads it.

### TypeScript

```json
{
  "extends": "@yama6a/reactkit/config/tsconfig/vite.json",
  "compilerOptions": {
    "paths": { "@/*": ["./src/*"] }
  },
  "include": ["src", "vite.config.ts", "openapi-ts.config.ts", "eslint.config.js"]
}
```

- `paths`, `include` and `exclude` stay in the app. TypeScript resolves them relative to the file that sets them.
- `vite.json` sets `types` to `node` and `vitest/globals`. `next.json` sets it to `vitest/globals`. An app without one of these packages sets its own `types`.
- `next.json` holds the `next` plugin and `incremental`. `next build` accepts the extended config and leaves the app's `tsconfig.json` unchanged.

## theme.css

The app's main CSS file imports Tailwind, then the theme, then sets its brand tokens:

```css
@import 'tailwindcss';
@import '@yama6a/reactkit/theme.css';

:root {
  --radius: 0.5rem;
  --background: oklch(0.985 0.002 250);
  --primary: oklch(0.5 0.17 258);
  /* every token of the first table below */
}

.dark {
  --background: oklch(0.16 0.012 260);
  --primary: oklch(0.7 0.14 258);
  /* the same tokens for the dark theme */
}
```

- `theme.css` imports `tw-animate-css` and holds the variants and the `no-scrollbar` utility of `shadcn/tailwind.css`. Drop both imports from the app CSS. The app needs no `shadcn` package at run time.
- Dark mode is the class `dark` on `<html>`. The tokens with a default resolve on the element, so they follow `.dark`.
- `theme.css` carries `@source './**/*.js'`. Tailwind resolves it relative to `theme.css`, so it scans the reactkit files in `node_modules`. The app adds no `@source` line for reactkit. `npm run build` proves this on the playground: it builds the playground against the packed package in `playground/node_modules` and fails when the CSS lacks a class that only reactkit uses.
- The theme sets no font. Set `--font-sans` in the app's own `@theme` block. `--font-heading` defaults to `--font-sans`.

Tokens the app sets in `:root` and in `.dark`:

| Token                                                                                                                        | Used for                                                            |
| ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `--radius`                                                                                                                   | the base corner radius. `rounded-sm` to `rounded-2xl` scale from it |
| `--background`, `--foreground`                                                                                               | the page                                                            |
| `--card`, `--card-foreground`                                                                                                | cards                                                               |
| `--popover`, `--popover-foreground`                                                                                          | dialogs, sheets, menus, popovers, toasts                            |
| `--primary`, `--primary-foreground`                                                                                          | the default button, selected states, focus                          |
| `--secondary`, `--secondary-foreground`                                                                                      | the secondary button                                                |
| `--muted`, `--muted-foreground`                                                                                              | quiet backgrounds and secondary text                                |
| `--accent`, `--accent-foreground`                                                                                            | the focused item of a menu or a select                              |
| `--destructive`                                                                                                              | the destructive button and errors                                   |
| `--border`, `--input`, `--ring`                                                                                              | borders, field borders, focus rings                                 |
| `--sidebar`, `--sidebar-foreground`, `--sidebar-accent`, `--sidebar-accent-foreground`, `--sidebar-border`, `--sidebar-ring` | the sidebar                                                         |

Tokens with a default. Set one only to change it:

| Token                                                                                                        | Default                                           |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------- |
| `--primary-hover`, `--secondary-hover`, `--destructive-hover`                                                | the base token at 90 % opacity                    |
| `--destructive-foreground`                                                                                   | `--primary-foreground`                            |
| `--overlay`                                                                                                  | black at 10 %, behind dialogs, sheets and drawers |
| `--<tone>-soft`, `--<tone>-strong` for the tones `neutral`, `info`, `success`, `warning`, `danger`, `violet` | a light and a dark pair in `theme.css`            |

- A component hovers through `hover:bg-primary-hover`, never through an opacity modifier such as `bg-primary/90`.
- A status shows as `bg-<tone>-soft text-<tone>-strong`. `Badge` has a variant per tone.
- Chart colours stay in the app, such as `--chart-1`. A `ChartConfig` names them.

## locale

Each string that a reactkit component shows comes from a table in English, German or Swedish. Without a provider the components show English. Wrap the app once:

```tsx
import { LocaleProvider } from '@yama6a/reactkit/locale';

<LocaleProvider locale="sv">
  <App />
</LocaleProvider>;
```

- `locale` is `'en'`, `'de'` or `'sv'`.
- `useKitText()` returns the table of the current locale, for an app component that needs the same words.
- `useLocale()` returns the locale itself, for a call to `format` or `explain` inside a component.
- `LocaleProvider` is a client component. A Next.js layout renders it around its children.
- `format` and the error texts of `api` take the locale as an argument, because they run outside React.

## ui

```tsx
import { Button } from '@yama6a/reactkit/ui/button';
import { cn } from '@yama6a/reactkit/ui/cn';
```

| Module                                                                                                        | Holds                                                                       |
| ------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `alert-dialog`, `dialog`, `sheet`, `drawer`                                                                   | modal surfaces. The close label of `dialog` and `sheet` comes from `locale` |
| `popover`, `tooltip`, `dropdown-menu`, `select`, `command`                                                    | floating surfaces. `PopoverAnchor` takes a `virtualRef`                     |
| `button`, `badge`, `card`, `breadcrumb`, `tabs`, `collapsible`, `separator`, `skeleton`, `progress`, `avatar` | layout and display                                                          |
| `input`, `textarea`, `label`, `checkbox`, `switch`                                                            | form fields                                                                 |
| `sidebar`                                                                                                     | the app sidebar. It turns into a sheet below 768 px                         |
| `sonner`                                                                                                      | `Toaster`                                                                   |
| `chart`                                                                                                       | `ChartContainer` and the tooltip and legend for recharts                    |

- Install the peers the app imports: `radix-ui` and `lucide-react` for most modules, `sonner` for `ui/sonner`, `recharts` for `ui/chart`.
- `Button` takes `loading`. It disables the button and shows a spinner. With `asChild` it only sets `aria-disabled`, because a slot takes one child.
- `Badge` takes the tone variants `neutral`, `info`, `success`, `warning`, `danger` and `violet`.
- An SVG inside `Button`, a menu item, a select item, a command item or a tab gets the icon size, unless its class sets `size-`, `w-` or `h-`. So a flag with `h-3.5 w-auto` keeps its own shape. The rule ignores the `width` and `height` attributes, because lucide sets both on every icon.
- `Textarea` grows with its text. With `rows` it keeps the height of those rows.
- A vertical `Separator` stretches to the height of its row. With an `h-` class, such as `h-5`, the `align-items` of the row places it.
- `Toaster` sits top center below 768 px and bottom right above. Its close button has a 44 px touch target. Pass the app's colour theme as `theme`.
- Tooltips need one `TooltipProvider` around the app, as in Radix. `TooltipContent` stacks its children as lines of text. Inside it, `text-muted-foreground` is the tooltip text colour at 70 %.
- `DrawerContent` keeps `data-vaul-drawer` and a handle with `data-testid="drawer-handle"`. bolan-fe e2e tests select them.
- `button`, `badge`, `card`, `input`, `textarea` and `skeleton` have no `"use client"`, so a server component renders them as server code. Every other module starts with `"use client"`.

## components

```tsx
import { PageHeader } from '@yama6a/reactkit/components/page-header';
import { DataTable } from '@yama6a/reactkit/components/data-table';
```

| Module                                                                      | Holds                                                                                                  |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `page-header`                                                               | `PageHeader` with title, icon, description, meta line and actions. `PageTitleProvider` names the app   |
| `empty-state`, `notice`, `load-failed`, `page-skeleton`                     | the empty list, a notice in a tone, the failed load, the loading skeleton                              |
| `data-table`                                                                | `DataTable`, a table that turns into a list on a phone, or scrolls with `mobile="scroll"`              |
| `filter-buttons`                                                            | `FilterButtons`, a segmented filter with an optional icon and count per option                         |
| `field`, `form-actions`, `form-rules`                                       | a labelled input, the submit row that sticks to the bottom on a phone, and the zod rule `requiredText` |
| `confirm-dialog`                                                            | `ConfirmDialog`, the one confirm of an app                                                             |
| `action-icon`, `icon-button`                                                | `ACTION_ICONS`, `ActionIcon`, `ActionIconsProvider` and `IconButton`                                   |
| `status`                                                                    | `TONES`, `status()`, `StatusBadge` and `StatusIcon`                                                    |
| `relative-time`, `back-link`, `external-link`, `section-title`, `show-more` | small page parts                                                                                       |
| `class-names`                                                               | `inputClass`, `cardClass`, `rowClass`, `cellClass`, `linkClass`, `linkButtonClass`                     |

- Install the peers the app imports: `radix-ui` and `lucide-react` for most modules, `react-router-dom` for `back-link` and `icon-button`, `zod` for `form-rules`.
- `IconButton`, `StatusBadge` with a `hint` and `StatusIcon` show a tooltip. They need one `TooltipProvider` around the app.
- Status lists stay in the app. Build each entry with `status(label, tone, icon?, spin?)`. Without an icon the entry takes the icon of its tone.
- `PageHeader` sets the tab title to `<title> - <app name>`. Wrap the app once in `<PageTitleProvider appName="Admin">`. Without it the tab title stays as it is.
- `LoadFailed` and `PageSkeleton` say what to do in the language of `locale`. The API client shows the reason in a toast already.
- `ExternalLink` opens a new tab and ends with the external-link icon.

### DataTable on a phone

Below 768 px each row becomes 2 lines:

| Line | Cells                                                                                      |
| ---- | ------------------------------------------------------------------------------------------ |
| 1    | the first cell, the cell with `data-status`, and the last cell when it has no `data-label` |
| 2    | every other cell in small text. A cell with `data-label="Kind"` shows `Kind: value`        |

```tsx
<tr className={rowClass}>
  <td className={cellClass}>SEB Sparkonto</td>
  <td data-label="Kind" className={cellClass}>
    Savings
  </td>
  <td data-status className={cellClass}>
    <StatusBadge status={OFFER_STATUSES.active} />
  </td>
  <td className={cellClass}>
    <IconButton action="edit" label="Edit SEB Sparkonto" />
  </td>
</tr>
```

- Hide an ID or a slug on a phone with `max-md:hidden!` on its cell, because the name is on line 1.
- Use `mobile="scroll"` only where a reader compares 4 or more numbers down a column, such as rate history. The first column then stays in view.

### Action icons

`ACTION_ICONS` maps `create`, `edit`, `delete`, `save`, `cancel`, `refresh`, `download`, `upload`, `open` and `back` to a lucide icon. An app adds its own actions in one file:

```tsx
// src/shared/actionIcons.ts
import { ChevronDown, LogOut, type LucideIcon } from 'lucide-react';
import { ACTION_ICONS } from '@yama6a/reactkit/components/action-icon';

export const APP_ACTION_ICONS = { ...ACTION_ICONS, showMore: ChevronDown, signOut: LogOut };

declare module '@yama6a/reactkit/components/action-icon' {
  interface ActionIcons {
    showMore: LucideIcon;
    signOut: LucideIcon;
  }
}
```

- Render `<ActionIconsProvider icons={APP_ACTION_ICONS}>` once around the app. The type check then accepts `action="signOut"` in `ActionIcon`, `IconButton` and the `confirmAction` of `ConfirmDialog`.
- An app with only the core actions needs neither the provider nor the `declare module` block.

## format

```ts
import { formatCurrency, formatPercent } from '@yama6a/reactkit/format';

formatPercent('sv', 2.6, { minimumFractionDigits: 2, maximumFractionDigits: 4 }); // 2,60 %
formatCurrency('sv', 1150000, 'SEK', { maximumFractionDigits: 0 }); // 1 150 000 kr
```

- Every function takes the locale first: `'en'`, `'de'` or `'sv'`. They map to `en-GB`, `de-DE` and `sv-SE`.
- Each function joins a number and its unit with a no-break space, so `2,5 %` never wraps on a phone. A test writes the no-break space as the escape `\u00a0`.
- `formatPercent` takes a value in percent: 2.5 shows as 2.5 %, not 250 %.
- `formatCurrency` takes an ISO 4217 code. Intl places the symbol, so SEK shows as `1 150 000 kr` in Swedish and `kr 1,150,000` in English.
- `formatDay` and `formatShortDay` take a bare day such as `2026-12-09` and keep that day in every time zone.
- `formatTime` and `formatClock` use the time zone of the browser. `formatDate` takes a time zone, because a server render runs in UTC: pass `Europe/Stockholm` for Swedish readers.
- `formatRelative(locale, iso, now)` names the largest whole unit, such as "3 hours ago". Under 45 seconds it says "just now" from the `locale` table.
- No module has `"use client"`, so a server component calls them.
- Domain formats stay in the app, such as a rate range or an interest rate with 2 to 4 decimals.

## hooks

```ts
import { useLoad, usePolling } from '@yama6a/reactkit/hooks';

const loaded = useLoad(() => api.getRun(id), [id]);
usePolling(() => void loaded.reload(), 3000, loaded.data?.running ?? false);
```

| Hook                                     | What it does                                                                                                   |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `useLoad(load, deps)`                    | runs `load` on mount and on each change of `deps`. It drops an answer that a newer load replaced               |
| `useLoadMore(load, deps, keyOf)`         | `useLoad` for a list of pages of `{ items, total }`. `more()` appends the next page and drops repeated rows    |
| `useAction()`                            | `run(work, onDone)` with a `busy` flag. It drops a failure of `work`, because the API client already showed it |
| `usePolling(poll, intervalMs, active)`   | calls `poll` every `intervalMs` while `active` and the tab is visible. Returns the time of the latest tick     |
| `usePageTitle(page, appName)`            | sets the tab title to `page - appName`, and back to `appName` on unmount. `null` leaves the title alone        |
| `useIsMobile()`                          | true below 768 px, where the sidebar turns into a sheet                                                        |
| `useBelowWidth(px)`, `useIsTouch()`      | true below a width, true for a coarse pointer such as a finger. Both are false in a server render              |
| `useUrlParam(key)`                       | a free text in the address, such as a search field. From `hooks/url-params`                                    |
| `useChoiceParam(key, allowed, fallback)` | one value of a list in the address. A value outside the list reads as `fallback`. From `hooks/url-params`      |

- `useLoad` and `useLoadMore` take a deps list. Set `'react-hooks/exhaustive-deps': ['warn', { additionalHooks: '^useLoad(More)?$' }]` in the app's ESLint config, so the lint rule checks each call site.
- `hooks/url-params` imports `react-router-dom`, so a Next.js app never loads it. `auth` and `shell` need it too, and only single-page apps import them.

## api

```ts
// src/app/api.ts
import { createClient } from '@yama6a/reactkit/api';

export const client = createClient({
  baseUrl: `${import.meta.env.VITE_API_BASE_URL}/api`,
  auth: 'bearer',
  tokenKey: 'shop.sessionToken',
  locale: 'de',
  onUnauthorized: () => window.dispatchEvent(new Event('shop:unauthorized')),
  explain: (_, problem) =>
    problem?.code === 'exports_busy' ? 'Gerade laufen zu viele Exporte.' : undefined,
});
```

- `auth: 'bearer'` sends `Authorization: Bearer` with the token in `localStorage` under `tokenKey`. A 401 clears the token, then calls `onUnauthorized`.
- A bearer client is also the token store, a `TokenStore`: `getToken`, `setToken`, `clearToken` and `subscribe`. `auth` takes it as `tokens`.
- `auth: 'cookie'` sends `credentials: 'include'`. The SSO gate refreshes the cookie on a page request, so a 401 reloads the page once per tab session. A second 401 calls `onUnauthorized`.
- Every failure rejects with an `ApiError` that carries `status` and the RFC 9457 `problem`. Status 0 means no answer arrived.
- A failure shows a sonner toast with the error text, unless the call passes `quiet: true`. The app renders one `Toaster` from `ui/sonner`.
- The error text comes from the app's `explain` first, for its problem codes. Without a match it comes from the status, in the language of `locale`. No text ever shows the problem `detail`, because gokit writes it for a log.
- `request` sends a JSON body, or a `FormData` body as it is. `text: true` returns a text/plain answer. `headers` adds headers, such as an `Idempotency-Key`.
- `download` returns a Blob, and `saveFile(blob, name)` saves it. A link cannot carry the bearer header, so a file download goes this way.
- `upload` sends a `FormData` with XMLHttpRequest and reports progress through `onProgress`.
- `authHeaders()` signs a fetch outside the client, such as a media request.
- `apiPath<GetUserData>('/v1/users/{id}', { id })` fills the path marks. The generated `*Data` type of the operation makes a wrong path fail the typecheck.
- `./api` imports `sonner`. Install it in an app that imports `./api`.

### Server client

```ts
// src/api/client.ts of a Next.js data site
import { createServerClient } from '@yama6a/reactkit/api/server';
import { FIXTURES } from '@/mocks/fixtures';

export const api = createServerClient({ baseUrl: apiUrl, fixtures: FIXTURES });
```

- `get`, `getOrNull` and `getFile` send a GET without cookies. Each gives up after 10 s and never retries.
- React `cache` shares one `get` per path inside a render. The timeout signal turns off the fetch memoization of Next.js.
- `baseUrl` is a function, because the API host differs between `next build`, the server and mock mode.
- `revalidate` sets `next.revalidate` on each fetch. Without it the page's own `revalidate` decides. A lower value on a fetch lowers the interval of the whole route.
- `./api/server` imports neither `sonner` nor `next`.

### Mock mode

- `isMockMode()` is true when `NEXT_PUBLIC_USE_MOCK_DATA` is `true`. The CI build and Playwright set it.
- In mock mode the server client answers each `get` from `fixtures`, keyed by a path of the spec such as `/api/v1/news/{slug}`. A fixture is a value, or a function of `{ params, query }`. No match, or a function that returns `undefined`, answers 404. `getFile` answers `null`.
- `findFixture(fixtures, path)` is the same lookup, for a mock answer outside the server client.

## auth

The Google sign-in of an admin app or a web app. The API checks the Google ID token and answers with a session token.

```tsx
// src/App.tsx
import { LoginPage, RequireToken } from '@yama6a/reactkit/auth';
import { client } from './app/api';

<Routes>
  <Route
    path="/login"
    element={
      <LoginPage
        clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}
        tokens={client}
        signIn={(idToken) => api.signIn(idToken).then((session) => session.token)}
        appName="Shop"
        title="Shop admin"
        refusalText={(e) =>
          e instanceof ApiError && e.status === 403 ? 'Not on the team list.' : undefined
        }
      />
    }
  />
  <Route element={<RequireToken tokens={client} />}>
    <Route element={<Layout />}>{/* the pages */}</Route>
  </Route>
</Routes>;
```

| Export                                           | What it does                                                                                                                                |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `LoginPage`                                      | the Google button in the language of the `LocaleProvider`. It stores the token that `signIn` returns, then opens the remembered page or `/` |
| `RequireToken`                                   | renders its children or the route `Outlet` while a token is stored. Otherwise it remembers the page and opens `/login`                      |
| `useSignOut(tokens, endSession)`                 | returns a function that calls `endSession`, clears the token, stops the Google auto sign-in and opens `/login`                              |
| `createSession<T>()`                             | `{ SessionProvider, useSession }` for the app's own session type. `useSession` throws outside the provider                                  |
| `rememberReturnPath(path)`, `takeReturnPath()`   | the page to open after sign-in, in sessionStorage. `/login` is never remembered                                                             |
| `loadGoogle({ clientId, locale, onCredential })` | loads the Google Identity Services script once per page and sets up the popup sign-in. `LoginPage` calls it                                 |

- The client clears the token on a 401 and tells its subscribers. So `RequireToken` opens `/login` on the next render, with no event of the app's own.
- The routes `/login` and `/` are fixed. Every app has them.
- `RequireToken` sits outside the layout that loads the session, so the app asks for `/me` only with a token.
- The CSP needs `https://accounts.google.com/gsi/client` in `script-src`, `https://accounts.google.com/gsi/style` in `style-src`, and `https://accounts.google.com/gsi/` in `frame-src` and `connect-src`.

## shell

The frame of a signed-in page in a single-page app: sidebar, top bar and page.

```tsx
// src/app/Layout.tsx
import { AppShell, SidebarNav, ThemeMenuItems, TopBar, UserMenu } from '@yama6a/reactkit/shell';
import { Sidebar, SidebarFooter, SidebarHeader, SidebarRail } from '@yama6a/reactkit/ui/sidebar';

export function Layout() {
  const { me, signOut } = useSession();
  return (
    <AppShell
      topBar={<TopBar title="Shop" />}
      sidebar={
        <Sidebar collapsible="icon">
          <SidebarHeader>{/* logo and name */}</SidebarHeader>
          <SidebarNav groups={NAV} />
          <SidebarFooter>
            <UserMenu name={me.name} email={me.email} onSignOut={signOut}>
              <ThemeMenuItems storageKey="shop.theme" />
            </UserMenu>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>
      }
    />
  );
}
```

| Export                                   | What it does                                                                                                                                   |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `AppShell`                               | the skip link, `sidebar`, `topBar` and the page in one `main#main`. The page is `children` or the route `Outlet`. A lazy page shows a skeleton |
| `SidebarNav`                             | the main menu from `groups` of `NavGroup { label?, items }`. A `NavItem` is `{ path, label, icon, badge? }`                                    |
| `TopBar`                                 | the sidebar button, the `title`, and `actions` at the right end                                                                                |
| `UserMenu`                               | the person in the sidebar footer. `children` are menu items above Sign out. `detail` adds a line, such as the role                             |
| `ThemeMenu`, `ThemeMenuItems`            | the choice light, dark or system. `ThemeMenu` is a sidebar row of its own. `ThemeMenuItems` goes inside a `UserMenu`                           |
| `useTheme(key)`, `setTheme(key, choice)` | the theme store under a localStorage key. It sets the class `dark` on `<html>`                                                                 |
| `NotFoundPage`                           | the page of the route `*`, with a link to `/`. `appName` names the app in the tab                                                              |
| `ErrorBoundary`                          | an error page with the message, Try again and Reload, in place of a render that threw                                                          |
| `reloadOnPreloadError(key)`              | reloads the tab once when a page file of an older deploy is gone. A second failure within 10 s reaches the `ErrorBoundary`                     |

- The item with the longest path that holds the page is active, so `/news/tags/7` marks News tags and not News. `/` is active only on `/`.
- `AppShell` holds the `TooltipProvider` and the `SidebarProvider`.
- `auth` and `shell` need the peers `react-router-dom`, `radix-ui` and `lucide-react`.
- Call `reloadOnPreloadError('shop.reloadedOnPreloadError')` once in `main.tsx`, and put `ErrorBoundary` inside the `LocaleProvider` at the root.
- The theme store needs a pre-paint script, so a dark page never flashes white. The CSP allows `script-src 'self'` only, so it is a file of the app, `public/theme.js`, loaded by `<script src="/theme.js"></script>` in the `<head>` of `index.html`. Use the storage key of `ThemeMenu`:

  ```js
  // Sets the dark class before the first paint, so a dark page never flashes white.
  (function () {
    var choice = localStorage.getItem('shop.theme');
    var dark =
      choice === 'dark' ||
      (choice !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', dark);
  })();
  ```

## markdown

| Import            | Runs in            | Use it for                                                              |
| ----------------- | ------------------ | ----------------------------------------------------------------------- |
| `markdown`        | browser and server | `<MarkdownView source={report} />`, text that a person or a model wrote |
| `markdown/server` | server only        | `renderMarkdown(source, options)`, an article body of a public site     |

- `MarkdownView` drops raw HTML. Only http and https links work, and each opens in a new tab. It renders GitHub tables and task lists.
- `renderMarkdown` returns HTML for `dangerouslySetInnerHTML`. It shows raw HTML as text, and keeps only the tags of an article. A link keeps only an http, https, mailto or site-relative target. A `#` heading becomes an h2, because the page title is the h1.
- `siteUrl` names the own site. A link to another host gets `rel="noopener noreferrer"`. The host with and without `www.` counts as the same.
- No image renders unless `imageResolver(src, alt)` returns `{ src, width, height, className }` for it. bolan-fe resolves `![SEB](bank:seb)` to a bank logo this way.
- `markdown/server` pulls `marked` and `sanitize-html`. A Vite app imports only `markdown`, so its bundle holds neither.

## testing

```ts
// src/test/setup.ts, the setupFiles entry of vitest
import { setupDom } from '@yama6a/reactkit/testing';

setupDom({ tokenKey: 'shop.sessionToken' });
```

`setupDom` does this for every test file:

| When        | What                                                                                                        |
| ----------- | ----------------------------------------------------------------------------------------------------------- |
| once        | brings `localStorage` and `sessionStorage` onto `globalThis`, which vitest 5 leaves undefined under jsdom   |
| once        | stubs `matchMedia`, `ResizeObserver`, `scrollIntoView` and the pointer capture methods, which jsdom lacks   |
| before each | stores `test-token` under `tokenKey`, when given                                                            |
| before each | answers every `fetch` with a 404 problem, so no test calls the network. A test that stubs fetch replaces it |
| after each  | unmounts the testing-library render, resets `FakeXhr`, clears both storages and turns off fake timers       |

| Helper                                                          | What it does                                                                                  |
| --------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `mockFetch(...responses)`                                       | answers the next fetch calls in order                                                         |
| `mockRoutes({ 'GET /v1/users': body })`                         | answers each route with its body or its `Response`, and anything else with a 404 problem      |
| `later(body)`                                                   | an answer for `mockRoutes` that waits until `release()`, to test a slow load                  |
| `sentRequest(fetchMock, call)`, `sentRequests`, `requestsTo`    | what a call sent: URL, method, credentials, headers and the parsed JSON body                  |
| `jsonResponse`, `problemResponse`, `brokenResponse`             | a JSON answer, an RFC 9457 problem, and a body that breaks off half way                       |
| `FakeXhr`                                                       | stands in for `XMLHttpRequest` in an upload test: `vi.stubGlobal('XMLHttpRequest', FakeXhr)`  |
| `stubIntersectionObserver()`                                    | returns `scrollIntoView()`, which reports the observed element as visible                     |
| `stubDownloads()`                                               | returns the list of files that `saveFile` saved                                               |
| `renderAt(ui, { at })`, `renderRoutes(path, routes)`, `Address` | from `testing/router`: a page inside a router and a tooltip provider, and the current address |

- A route key of `mockRoutes` and the path of `requestsTo` leave out a leading `/api`, so they read as the paths in the spec: `GET /v1/users` matches `https://api.example.com/api/v1/users`.
- A request without a method reports `GET`, as fetch sends it.
- Install `vitest` and `@testing-library/react`. `testing/router` also needs `react-router-dom`.

## mocks

The msw responders for the handlers of a mock API, and the start of the mock mode:

```ts
// src/main.tsx
if (import.meta.env.VITE_MOCK === '1') {
  const { network } = await import('virtual:msw');
  const { startMocks } = await import('@yama6a/reactkit/mocks');
  const { handlers } = await import('./mocks/handlers');
  const { client } = await import('./app/api');
  await startMocks({ network, handlers, tokens: client, keepPaths: ['/login'] });
}
```

- The app passes `network` from `virtual:msw`, because only the `msw/vite` plugin in the app resolves that module.
- `startMocks` stores `mock-token` in `tokens`, the bearer client of the app, when no token is stored. So a mock run skips the sign-in. On a path in `keepPaths` it stores none. A cookie app passes no `tokens`.
- `problem(status, detail, code?)` answers an RFC 9457 problem with the title of the status. `notFound()` and `conflict(detail, code?)` are short forms.
- `page(items, url)` answers the page that `offset` and `limit` ask for, with `total`. `limit` defaults to 50. `listAll(items)` answers every item in the same shape.
- `createdJson(body)` answers 201, `noContent()` answers 204. `params(p)` reads the path parameters as strings.
- Install `msw` 3.

## Releases

Every PR carries exactly one of the labels `major`, `minor`, `patch` and `skip-release`. The `release label` check fails a PR without one. On each merge to `main`, `release.yaml` publishes the next version to npm and tags it `vX.Y.Z`. The strongest label of all PRs merged since the last tag picks the bump. When they all carry `skip-release`, it publishes nothing.

| Change                                                                                                                                                                 | Label          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| Removed or renamed export, a raised peer range floor, or a change an app sees only at run time or in its lint result, such as a new lint rule that fails existing code | `major`        |
| New module, component, export or option                                                                                                                                | `minor`        |
| Fix that keeps the API and the documented behaviour                                                                                                                    | `patch`        |
| Docs, tests, playground or CI only                                                                                                                                     | `skip-release` |

- The first release is a `major`, so it is `1.0.0`. Below 1.0.0, npm reads each minor as breaking, and `^0.1.0` never installs `0.2.0`.
- Renovate merges minor and patch bumps of reactkit in every app once CI passes, without review. That is why a change that only shows at run time is a major.
- `release.yaml` calls gha `npm-release.yaml`, which publishes through npm trusted publishing. No npm token exists. The gha README lists the settings on npmjs.com.

A breaking change ships like this:

- One major release holds a whole batch of breaking changes, so each app changes its imports once per batch.
- Prepare one PR per app before the major merges. Each app then moves as soon as the version is on npm. This search lists the apps:

  ```bash
  gh search code --owner yama6a '"@yama6a/reactkit"' --filename package.json
  ```

- Close any reactkit major PR that Renovate opens in an app, and merge the prepared PR instead.

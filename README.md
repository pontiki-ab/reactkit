# reactkit

React code that the pontiki frontends share. Today it holds the ESLint, Prettier and TypeScript configs, the Tailwind theme, the text tables, the shadcn primitives, the house components, the formatting functions, the shared hooks, the API clients, the Google sign-in, the app shell and the email inbox of a single-page app, the Markdown renderers, the parts and the page frame of a public Next.js site, and the test and mock helpers.

## Install

```bash
npm install @yama6a/reactkit
```

- ESM only. Each module has its own import path, such as `@yama6a/reactkit/config/eslint`. The package has no root import.
- React 19 and Tailwind 4. The theme and the `ui` modules need both.

| Import                                       | What it holds                                                                                                                |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `@yama6a/reactkit/config/eslint`             | `base` for a Vite app, `next()` for a Next.js app, `featureBoundaries` for the import rules between feature folders          |
| `@yama6a/reactkit/config/prettier`           | the Prettier config of every pontiki-ab frontend                                                                             |
| `@yama6a/reactkit/config/tsconfig/vite.json` | the compiler options of a Vite app                                                                                           |
| `@yama6a/reactkit/config/tsconfig/next.json` | the compiler options of a Next.js app                                                                                        |
| `@yama6a/reactkit/theme.css`                 | the Tailwind theme: token mapping, status tones, hover tokens, `.dark` variant, base layer                                   |
| `@yama6a/reactkit/locale`                    | `LocaleProvider` and `useKitText()`, the English, German and Swedish texts of the reactkit components                        |
| `@yama6a/reactkit/ui/<name>`                 | one shadcn primitive per file, such as `ui/button` or `ui/dialog`                                                            |
| `@yama6a/reactkit/ui/cn`                     | `cn()`, which joins class names with clsx and resolves Tailwind conflicts with tailwind-merge                                |
| `@yama6a/reactkit/components/<name>`         | one house component per file, such as `components/page-header` or `components/data-table`                                    |
| `@yama6a/reactkit/format`                    | numbers, percent, currency, file sizes, durations, dates and relative time in the language of a locale                       |
| `@yama6a/reactkit/hooks`                     | `useLoad`, `useLoadMore`, `useAction`, `usePolling`, `usePageTitle` and the media query hooks                                |
| `@yama6a/reactkit/hooks/url-params`          | `useChoiceParam`, `readChoice` and `withParam`, which keep a filter in the address with react-router                         |
| `@yama6a/reactkit/api`                       | `ApiError`, `Problem`, `explain`, `apiPath`, `withQuery`, `saveFile` and `createTokenStore`, for the browser and the server  |
| `@yama6a/reactkit/api/client`                | `createClient`, the browser client of an app API. It shows a sonner toast on each failure                                    |
| `@yama6a/reactkit/api/server`                | `createServerClient`, the client of a Next.js server render                                                                  |
| `@yama6a/reactkit/api/mock`                  | `isMockMode` and `findFixture` for the mock mode of a data site                                                              |
| `@yama6a/reactkit/auth`                      | `LoginPage`, `RequireToken`, `useSignOut` and `createSession` of the Google sign-in                                          |
| `@yama6a/reactkit/shell`                     | `AppShell`, `SidebarNav`, `TopBar`, `UserMenu`, `SignOutRow`, `ThemeMenu`, `NotFoundPage`, `ErrorBoundary`                   |
| `@yama6a/reactkit/mail`                      | `EmailsPage`, `EmailPage`, `MailEditor` and `useUnreadMailCount`, the email inbox of an admin app with its reply form        |
| `@yama6a/reactkit/markdown`                  | `MarkdownView` for Markdown that a person or a model wrote, and `articleBodyClass` for an article body                       |
| `@yama6a/reactkit/markdown/server`           | `renderMarkdown`, which turns an article body into sanitized HTML on the server                                              |
| `@yama6a/reactkit/seo`                       | `createSeo` for the page metadata and sitemap, `robots`, the JSON-LD builders, `JsonLd` and `rssFeed`                        |
| `@yama6a/reactkit/csp`                       | `securityHeaders` and `contentSecurityPolicy`, for `headers()` in `next.config.ts`                                           |
| `@yama6a/reactkit/analytics`                 | `Umami`, which loads the Umami tracker, and `trackEvent`                                                                     |
| `@yama6a/reactkit/turnstile`                 | `TurnstileField`, `useTurnstileToken` and `formFailure`, the Cloudflare Turnstile check of a form                            |
| `@yama6a/reactkit/legal`                     | `LegalPage`, `legalMetadata`, `ObfuscatedEmail` and `PostalAddress`                                                          |
| `@yama6a/reactkit/sitelayout`                | `SiteHeader`, `SiteFooter`, `PageBreadcrumb`, `PageShell`, `SiteNotFound`, `SiteError` and the language links of a data site |
| `@yama6a/reactkit/testing`                   | `setupDom` for the vitest setup file, the fetch, XHR, IntersectionObserver and download stubs                                |
| `@yama6a/reactkit/testing/router`            | `renderAt`, `renderRoutes` and `Address`, which render a page inside a router                                                |
| `@yama6a/reactkit/testing/playwright`        | the Playwright `test` of a site, `jsonLd`, `jsonLdTypes` and `fakeTurnstile`                                                 |
| `@yama6a/reactkit/mocks`                     | the msw responders and `startMocks`, for the mock mode of a single-page app                                                  |

## Start a new app

Every app takes these, in this order. Each step links to the section with the code.

1. [config](#config): `eslint.config.js` or `eslint.config.mjs`, `.prettierrc.json` and `tsconfig.json`.
2. [theme.css](#themecss): the import in the main CSS file, then the brand tokens.
3. [locale](#locale): one `LocaleProvider` around the app, unless the app is in English.
4. [testing](#testing): `setupDom` in the vitest setup file.

Then the modules of its kind:

| Kind                                   | Modules                                                                                                                  |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Admin app or web app, Vite             | `ui`, `components`, `format`, `hooks`, `api`, `api/client`, `auth`, `shell`, `markdown`, `testing/router`, `mocks`       |
| Data site, Next.js with a Node server  | `ui`, `format`, `api`, `api/server`, `api/mock`, `markdown/server`, `seo`, `csp`, `sitelayout`, `analytics`, `turnstile` |
| Static site, Next.js static export     | `ui`, `seo`, `legal`, `analytics`, `turnstile`                                                                           |
| UI inside a desktop app, such as Wails | `markdown`, with the app's own components                                                                                |

- An admin app with an email inbox also takes [mail](#mail).
- A site that serves German readers also takes [legal](#legal) for its Impressum and Datenschutz pages.
- A site with Playwright tests takes [testing/playwright](#playwright) and the [bin](#bin) `reactkit-check-browsers`.
- Before an app writes a hook, a component or a helper of its own, it checks the import table above. When a second app needs the same code, the code moves into reactkit, and the first app imports it too.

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
- `restrict` takes more `paths` and `patterns` of `no-restricted-imports`, and adds them to every rule that `featureBoundaries` returns. So a feature file keeps an app rule such as this one of a Wails app:

  ```js
  featureBoundaries(PAGES, {
    restrict: {
      paths: [{ name: '@wailsio/runtime', message: 'Only backend/ imports the Wails runtime.' }],
      patterns: [{ regex: '(^|/)bindings/', message: 'Only backend/ imports the bindings.' }],
    },
  });
  ```

- A pattern in `restrict` is an object with `group` or `regex`. ESLint refuses a mix of string and object patterns, and the feature rule is an object.
- `shared: true` adds the rule for `src/shared/`: it imports no feature, no `mocks/` file outside a test, and no `app/` file. `restrict` goes into it too. An app whose shared code reads its API client in `app/` names those modules:

  ```js
  featureBoundaries(PAGES, {
    root: 'src/pages',
    appImports: ['api', 'config'],
    shared: { appImports: ['api', 'config'] },
  });
  ```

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
- `ui/tabs-variants` holds `tabsClass`, `tabsListVariants` and `tabsTriggerClass`, the classes of `ui/tabs`. It has no `"use client"`, so a server component styles a row of tab links with them. The row sits in an element with `tabsClass` and `data-orientation="horizontal"`. The open tab carries `data-active`.
- `SheetContent` on the left or right is 3/4 of the screen wide, and at most `max-w-sm` from 640 px. A width class of the caller, such as `w-72` or `sm:max-w-md`, replaces that default.
- `Textarea` grows with its text. With `rows` it keeps the height of those rows.
- A vertical `Separator` stretches to the height of its row. With an `h-` class, such as `h-5`, the `align-items` of the row places it.
- `Toaster` sits top center below 768 px and bottom right above. Its close button has a 44 px touch target. Pass the app's colour theme as `theme`.
- Tooltips need one `TooltipProvider` around the app, as in Radix. `TooltipContent` stacks its children as lines of text. Inside it, `text-muted-foreground` is the tooltip text colour at 70 %.
- `DrawerContent` keeps `data-vaul-drawer` and a handle with `data-testid="drawer-handle"`. bolan-fe e2e tests select them.
- `button`, `badge`, `card`, `input`, `textarea`, `skeleton` and `tabs-variants` have no `"use client"`, so a server component renders them as server code. Every other module starts with `"use client"`.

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
| `responsive-dialog`                                                         | `ResponsiveDialog`, a drawer on a phone and a dialog on a desktop                                      |
| `action-icon`, `icon-button`                                                | `ACTION_ICONS`, `ActionIcon`, `ActionIconsProvider` and `IconButton`                                   |
| `status`                                                                    | `TONES`, `status()`, `StatusBadge` and `StatusIcon`                                                    |
| `relative-time`, `back-link`, `external-link`, `section-title`, `show-more` | small page parts                                                                                       |
| `search-input`, `native-select`                                             | `SearchInput`, a search field with the search icon, and `NativeSelect`, the select of the browser      |
| `detail-list`                                                               | `DetailList`, label and value pairs, side by side from 640 px                                          |
| `delete-button`                                                             | `DeleteButton`, which asks, deletes and shows the success toast                                        |
| `route-id`                                                                  | `RouteId`, which keys a page by the `:id` of its route                                                 |
| `class-names`                                                               | `inputClass`, `cardClass`, `rowClass`, `cellClass`, `linkClass`, `linkButtonClass`                     |

- Install the peers the app imports: `radix-ui` and `lucide-react` for most modules, `react-router-dom` for `back-link`, `icon-button`, `delete-button` and `route-id`, `sonner` for `delete-button`, `zod` for `form-rules`.
- `IconButton`, `StatusBadge` with a `hint` and `StatusIcon` show a tooltip. They need one `TooltipProvider` around the app.
- Status lists stay in the app. Build each entry with `status(label, tone, icon?, spin?)`. Without an icon the entry takes the icon of its tone.
- `PageHeader` sets the tab title to `<title> - <app name>`. Wrap the app once in `<PageTitleProvider appName="Admin">`. Without it the tab title stays as it is.
- `LoadFailed` and `PageSkeleton` say what to do in the language of `locale`. The API client shows the reason in a toast already.
- `ExternalLink` opens a new tab and ends with the external-link icon.
- Below 768 px, `PageHeader` shows an action whose first element is an svg as its icon alone, with up to 2 actions. A link with a trailing icon, such as `ExternalLink`, keeps its text.
- `DeleteButton` takes `what` in the language of the page, such as `rate window`. Its labels read "Delete rate window" and "Delete this rate window?", and the toast "Rate window deleted.". The words around `what` come from the `locale` table.
- `RouteId` wraps a page with a form: `<RouteId>{(id) => <UserPage id={id} />}</RouteId>`. Opening another ID then starts the page with no data, so a form never saves into the old record.
- `NativeSelect` takes `options` of `{ value, label }`, or the `option` elements as children.
- `ResponsiveDialog` opens a bottom drawer below 768 px and a dialog above. It has no trigger: the caller sets `open`, and `onClose` runs on Escape, the close button, an outside click or a swipe down. `size` sets the dialog width, `sm` 24rem, `md` 32rem by default, `lg` 48rem. `tall` makes the drawer 95 % of the screen height. `data-testid` goes on the drawer or dialog content.

### DataTable on a phone

Below 768 px each row becomes 2 lines:

| Line | Cells                                                                                      |
| ---- | ------------------------------------------------------------------------------------------ |
| 1    | the first cell, the cell with `data-status`, and the last cell when it has no `data-label` |
| 2    | every other cell in small text. A cell with `data-label="Kind"` shows `Kind: value`        |

- The first cell wraps at any character, so a long name or email address shows whole.
- On line 2, a border separates each cell from the cell before it. So "Anna Schmidt" and "anna@example.de" never read as one string.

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

`ACTION_ICONS` maps `create`, `edit`, `delete`, `save`, `cancel`, `refresh`, `download`, `upload`, `open`, `back`, `search`, `copy`, `send`, `reset`, `filter` and `apply` to a lucide icon. An app adds its own actions in one file:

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
- A test renders a page without the provider. Pass the same map to `setupDom({ actionIcons: APP_ACTION_ICONS })`, so the app's own actions show there too.
- An app with only the core actions needs neither the provider nor the `declare module` block.

## format

```ts
import { formatCurrency, formatPercent } from '@yama6a/reactkit/format';

formatPercent('sv', 2.6, { minimumFractionDigits: 2, maximumFractionDigits: 4 }); // 2,60 %
formatCurrency('sv', 1150000, 'SEK', { maximumFractionDigits: 0 }); // 1 150 000 kr
formatCurrency('en', 1150000, 'SEK', { maximumFractionDigits: 0, symbolAfter: true }); // 1,150,000 kr
```

- Every function takes the locale first: `'en'`, `'de'` or `'sv'`. They map to `en-GB`, `de-DE` and `sv-SE`.
- Each function joins a number and its unit with a no-break space, so `2,5 %` never wraps on a phone. A test that compares the string writes the no-break space as the escape `\u00a0`.
- A Testing Library query such as `getByText` turns every run of whitespace into one plain space, the no-break space too. So a test writes `getByText('2 kB')` with a plain space.
- `formatPercent` takes a value in percent: 2.5 shows as 2.5 %, not 250 %.
- `formatCurrency` takes an ISO 4217 code. Intl places the symbol, so SEK shows as `1 150 000 kr` in Swedish and `kr 1,150,000` in English. `symbolAfter: true` puts the symbol after the number in every language.
- `formatDay` and `formatShortDay` take a bare day such as `2026-12-09` and keep that day in every time zone.
- `formatTime`, `formatClock` and `formatDate` take a time zone last. Without it they use the time zone of the browser. A server render runs in UTC, so pass `Europe/Stockholm` for Swedish readers.
- `formatTime` writes `-` for `null` or `undefined`, such as a sign-in that never happened.
- `formatRelative(locale, iso, now)` names the largest whole unit, such as "3 hours ago". Under 45 seconds it says "just now" from the `locale` table.
- No module has `"use client"`, so a server component calls them.
- Domain formats stay in the app, such as a rate range or an interest rate with 2 to 4 decimals.

## hooks

```ts
import { useLoad, usePolling } from '@yama6a/reactkit/hooks';

const loaded = useLoad(() => api.getRun(id), [id]);
usePolling(() => void loaded.refresh(), 3000, loaded.data?.running ?? false);
```

| Hook                                     | What it does                                                                                                   |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `useLoad(load, deps)`                    | runs `load` on mount and on each change of `deps`. It drops an answer that a newer load replaced               |
| `refresh()` of `useLoad`                 | loads again in the background. A failure keeps the last data, so one failed poll does not blank the page       |
| `useLoadMore(load, deps, keyOf)`         | `useLoad` for a list of pages of `{ items, total }`. `more()` appends the next page and drops repeated rows    |
| `useAction()`                            | `run(work, onDone)` with a `busy` flag. It drops a failure of `work`, because the API client already showed it |
| `usePolling(poll, intervalMs, active)`   | calls `poll` every `intervalMs` while `active` and the tab is visible. Returns the time of the latest tick     |
| `usePageTitle(page, appName)`            | sets the tab title to `page - appName`, and back to `appName` on unmount. `null` leaves the title alone        |
| `useIsMobile()`                          | true below 768 px, where the sidebar turns into a sheet                                                        |
| `useIsTouch()`                           | true for a coarse pointer such as a finger. False in a server render                                           |
| `useChoiceParam(key, allowed, fallback)` | one value of a list in the address. A value outside the list reads as `fallback`. From `hooks/url-params`      |
| `readChoice(params, key, allowed)`       | the value of `key` when the list allows it, else `undefined`. From `hooks/url-params`                          |
| `withParam(params, key, value)`          | a copy of `params` with `key` set, or removed for an empty value. From `hooks/url-params`                      |

- `reload()` sets `loading` and drops the data on a failure. Call it after a change of the user. Call `refresh()` from `usePolling`.
- `useLoad` and `useLoadMore` take a deps list. Set `'react-hooks/exhaustive-deps': ['warn', { additionalHooks: '^useLoad(More)?$' }]` in the app's ESLint config, so the lint rule checks each call site.
- `hooks/url-params` imports `react-router-dom`, so a Next.js app never loads it. `auth` and `shell` need it too, and only single-page apps import them.

## api

```ts
// src/app/api.ts
import { createClient } from '@yama6a/reactkit/api/client';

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
- `createTokenStore(key)` of `./api` is the token store alone, for an app whose generated client sends the calls.
- `auth: 'cookie'` sends `credentials: 'include'`. The SSO gate refreshes the cookie on a page request, so a 401 reloads the page once per tab session. A second 401 calls `onUnauthorized`.
- Every failure rejects with an `ApiError` that carries `status` and the RFC 9457 `problem`. Status 0 means no answer arrived.
- A failure shows a sonner toast with the error text, unless the call passes `quiet: true`. The app renders one `Toaster` from `ui/sonner`.
- The error text comes from the app's `explain` first, for its problem codes. Without a match it comes from the status, in the language of `locale`. No text ever shows the problem `detail`, because gokit writes it for a log.
- `request` sends a JSON body, or a `FormData` body as it is. `text: true` returns a text/plain answer. `headers` adds headers, such as an `Idempotency-Key`.
- `download` returns a Blob, and `saveFile(blob, name)` saves it. A link cannot carry the bearer header, so a file download goes this way.
- `upload` sends a `FormData` with XMLHttpRequest and reports progress through `onProgress`.
- `authHeaders()` signs a fetch outside the client, such as a media request.
- `apiPath<GetUserData>('/v1/users/{id}', { id })` fills the path marks. The generated `*Data` type of the operation makes a wrong path fail the typecheck.
- `./api/client` imports `sonner`. Install it in an app that imports `./api/client`. `./api` imports neither `sonner` nor React, so a server component and a data site import `ApiError` and `apiPath` from it.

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
- `./api/server` imports neither `sonner` nor `next`. `ApiError`, `apiPath` and `withQuery` come from `./api`.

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

| Export                           | What it does                                                                                                                                |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `LoginPage`                      | the Google button in the language of the `LocaleProvider`. It stores the token that `signIn` returns, then opens the remembered page or `/` |
| `RequireToken`                   | renders its children or the route `Outlet` while a token is stored. Otherwise it remembers the page and opens `/login`                      |
| `useSignOut(tokens, endSession)` | returns a function that calls `endSession`, clears the token, stops the Google auto sign-in and opens `/login`                              |
| `createSession<T>()`             | `{ SessionProvider, useSession }` for the app's own session type. `useSession` throws outside the provider                                  |

- The client clears the token on a 401 and tells its subscribers. So `RequireToken` opens `/login` on the next render, with no event of the app's own.
- The routes `/login` and `/` are fixed. Every app has them.
- `RequireToken` keeps the page it left in sessionStorage, and `LoginPage` opens it after the sign-in. It never keeps `/login`.
- `LoginPage` loads the Google Identity Services script once per page. A test that fakes `window.google` shares one fake across its tests.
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
| `SignOutRow`                             | a sidebar footer row with Sign out alone, for an app whose API names no signed-in person. It takes `onSignOut`                                 |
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

## mail

The email inbox of an admin app: the list on `/mail`, one email on `/mail/:id` with its files, its replies, the reply form and the history with the same address. The app gives the calls of its API and the names of its kinds of email:

```tsx
// src/mail/mail.ts
import type { MailSetup } from '@yama6a/reactkit/mail';
import { api } from '../api';
import { KIND_LABELS } from './emailLabels';

export const mail: MailSetup = { api, kindLabels: KIND_LABELS };

// src/app/routes.tsx
<Route path="/mail" element={<EmailsPage mail={mail} actions={<NewEmailLink />} />} />
<Route path="/mail/:id" element={<EmailPage mail={mail} />} />
```

| Export                    | What it does                                                                                                                 |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `EmailsPage`              | the list with the views Received, Unread, Replies, Sent and All, the address filter and Refresh. `actions` go before Refresh |
| `EmailPage`               | one email. It marks an unread received email as read and offers a reply to a received email                                  |
| `useUnreadMailCount(api)` | the number of unread emails for the sidebar badge. It counts once a minute and after each read or Refresh                    |
| `MailEditor`              | the Tiptap editor with bold, italic, link and the two lists. `onChange` gets `''` while the text is empty                    |
| `replyExtensions`         | the Tiptap extensions of a reply, for a `MailEditor` of the app such as a form for a new email                               |
| `EmailFrame`              | HTML of an email in a sandboxed frame without scripts, `tall` or `short`                                                     |
| `htmlText`                | the text of an HTML string, such as the value of an editor                                                                   |
| `MailApi`, `MailSetup`    | what the pages need from the app                                                                                             |

- `MailApi` holds `listEmails`, `countUnreadEmails`, `getEmail`, `markEmailRead`, `downloadEmailAttachment` and `createReply`. Each takes and returns the fields of the mail endpoints. An app passes the functions of its API client, renamed where a name differs.
- `fetchEmails` of `MailApi` is optional. With it, `EmailsPage` shows the stored emails at once, makes the API fetch new ones, then loads the list again. Refresh does the same.
- `kindLabels` names each kind of email of the app, such as `contact_form`. A kind without a label shows as itself.
- `testEmails: true` adds the switch Show tests, which asks for `includeTest`. Only an API with test emails sets it. A test email shows a Test badge either way.
- Define the `MailSetup` once at module level. `EmailPage` marks an unread email as read again when its `api` changes.
- The pages link to `/mail` and `/mail/:id`, so the app mounts them there.
- A reply holds the text and a quote of the email. A retry after a failure sends the same `id`, so the API sends the reply once. The page shows the message of the error, so the client's `explain` names a failed send.
- The texts come in English, German and Swedish from the `LocaleProvider`. They sit in `mail/texts.ts`, so an app without the inbox does not load them.
- `mail` needs the peers `@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/pm`, `zod`, `react-router-dom`, `radix-ui`, `lucide-react` and `sonner`.

## markdown

| Import            | Runs in            | Use it for                                                              |
| ----------------- | ------------------ | ----------------------------------------------------------------------- |
| `markdown`        | browser and server | `<MarkdownView source={report} />`, text that a person or a model wrote |
| `markdown/server` | server only        | `renderMarkdown(source, options)`, an article body of a public site     |

```tsx
import { articleBodyClass } from '@yama6a/reactkit/markdown';
import { renderMarkdown } from '@yama6a/reactkit/markdown/server';

<div
  className={articleBodyClass}
  dangerouslySetInnerHTML={{ __html: renderMarkdown(article.body, { siteUrl }) }}
/>;
```

- `MarkdownView` drops raw HTML. Only http and https links work, and each opens in a new tab. It renders GitHub tables and task lists.
- `onLinkClick(href)` opens a link in place of the new tab. The link then has no `target="_blank"`. A Wails window cannot open a new tab, so a desktop app passes a function that opens the system browser. Only a client component can pass it.
- `skipImages` drops each image with its alt text. Use it where the CSP blocks the image hosts, so no image shows broken.
- `renderMarkdown` returns HTML for `dangerouslySetInnerHTML`. It shows raw HTML as text, and keeps only the tags of an article. A link keeps only an http, https, mailto or site-relative target. A `#` heading becomes an h2, because the page title is the h1.
- `siteUrl` names the own site. A link to another host gets `rel="noopener noreferrer"`. The host with and without `www.` counts as the same.
- No image renders unless `imageResolver(src, alt)` returns `{ src, width, height, className }` for it. bolan-fe resolves `![SEB](bank:seb)` to a bank logo this way.
- `articleBodyClass` styles the headings, lists, quotes, tables and code that `renderMarkdown` writes. A table scrolls inside the article on a phone.
- `markdown/server` pulls `marked` and `sanitize-html`. A Vite app imports only `markdown`, so its bundle holds neither.

## seo

The metadata of every page of a Next.js site comes from one `createSeo` call:

```ts
// src/seo.ts of a next-intl site
import { createSeo } from '@yama6a/reactkit/seo';
import { getPathname } from '@/i18n/navigation';

export const seo = createSeo({
  siteUrl: SITE_URL,
  locales: ['sv', 'en'],
  defaultLocale: 'sv',
  languageTags: { sv: 'sv-SE', en: 'en-GB' },
  getPathname,
  brandName: 'Sparfyren',
  indexable: ALLOW_INDEXING,
  ogImage: (locale) => ({ url: `${SITE_URL}/${locale}/opengraph-image`, width: 1200, height: 630 }),
});

// src/app/[locale]/om-oss/page.tsx
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return seo.pageMetadata({
    locale,
    href: '/om-oss',
    title: 'Om oss',
    description: 'Vilka vi är.',
  });
}
```

| Function of `createSeo`                                                           | Returns                                                                   |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `pageMetadata({ locale, href, title, description, indexable?, type?, ogImage? })` | title, description, canonical URL, hreflang, Open Graph and Twitter       |
| `sitemapEntries(href, { priority, changeFrequency, lastModified? })`              | one sitemap row per locale, each with the hreflang URLs of every locale   |
| `pageUrl(locale, href)`, `alternateUrls(href)`                                    | the absolute URL of a page, and the URL per locale plus `x-default`       |
| `brandedTitle(title)`                                                             | `<title> \| <brandName>` while that fits in 60 characters, else the title |

- `getPathname` takes `{ locale, href }` and returns the path. next-intl's `getPathname` fits as it is. A site with a route table passes `({ locale, href }) => PATHS[locale][href]`.
- `href` is a page, or a function of the locale for a page whose slug differs per language.
- `x-default` points at `defaultLocale`.
- `indexable: false` in the config puts noindex on every page, until the go-live turns it on. `indexable: false` in `pageMetadata` does it for one page.
- `ogImage` in the config is the share card of every page. `ogImage` in `pageMetadata` replaces it for one page. Without both, the page has no card from the helper.
- `robots({ indexable, sitemapUrl })` is the answer of `app/robots.ts`. While the site is not indexable it disallows every path.
- `sitemapIndex(urls)` writes the sitemap index, because Next.js writes the section sitemaps but not their index. `rssFeed(channel, items)` writes an RSS 2.0 feed. Both return a string. The route handler answers it with `application/xml` or `application/rss+xml`, with `charset=utf-8`.

### JSON-LD

```tsx
import { JsonLd, newsArticle, organizationRef } from '@yama6a/reactkit/seo';

<JsonLd
  data={newsArticle({
    url,
    headline: article.title,
    description: article.summary,
    image: null,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    keywords: ['Räntor'],
    inLanguage: 'sv-SE',
    publisher: organizationRef(SITE_URL),
  })}
/>;
```

| Builder                                           | Schema.org type                                             |
| ------------------------------------------------- | ----------------------------------------------------------- |
| `organization`, `webSite`                         | `Organization`, `WebSite` with an optional search           |
| `webPage`                                         | `WebPage`, part of the `WebSite` and published by the brand |
| `breadcrumbList`                                  | `BreadcrumbList`, numbered from 1                           |
| `newsArticle`, `qaPage`, `faqPage`                | `NewsArticle`, `QAPage`, `FAQPage`                          |
| `definedTermSet`, `course`, `learningResource`    | `DefinedTermSet`, `Course`, `LearningResource`              |
| `organizationRef(siteUrl)`, `webSiteRef(siteUrl)` | the `@id` `<siteUrl>/#organization` or `<siteUrl>/#website` |

- `JsonLd` adds `@context` and writes each `<` as `\u003c`. So a title that holds `</script>` cannot end the block and break the page.
- Render `organization` and `webSite` once in the layout. The other builders point at them with `organizationRef` as publisher or provider.
- Each builder takes `inLanguage`, a BCP 47 tag such as `sv-SE`.
- A field the builder does not know goes onto its result: `{ ...organization(input), areaServed: { '@type': 'Country', name: 'SE' } }`.
- Domain types, such as `DepositAccount`, stay in the app. `JsonLd` renders any object.
- `webPage` takes `siteUrl`, so its `@id` is `<url>#webpage` and it points at the `WebSite` and the `Organization`. `about` names its subject, such as `{ '@type': 'FinancialProduct', name: 'Bolån' }`. `mainEntity` points at a block with an `@id`.
- `webSite` takes `searchUrl` with `{search_term_string}` where the query goes, such as `https://www.example.se/sv/ordlista?q={search_term_string}`.

## csp

```ts
// next.config.ts
import { TURNSTILE_ORIGIN, securityHeaders } from '@yama6a/reactkit/csp';

const headers = securityHeaders({
  apiOrigins: [apiOrigin],
  umamiOrigin: 'https://analytics.example.se',
  turnstileOrigin: TURNSTILE_ORIGIN,
  imgSources: ['data:', apiOrigin],
});
```

- The headers are the CSP, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, HSTS for 1 year with subdomains, and a `Permissions-Policy` that blocks camera, microphone and geolocation.
- `script-src` holds `'unsafe-inline'`, because every App Router page has inline scripts. A nonce needs dynamic rendering, which turns ISR off.
- Under `next dev`, `NODE_ENV` is `development`, and `script-src` adds `'unsafe-eval'` for the debug stacks of React.
- Umami goes into `script-src` and `connect-src`. Turnstile goes into `script-src` and `frame-src`. Without `turnstileOrigin` the CSP has no `frame-src`, so no frame loads.
- `img-src` is `'self'` plus `imgSources`.

## analytics

```tsx
// src/app/[locale]/layout.tsx
import { Umami } from '@yama6a/reactkit/analytics';

<Umami
  websiteId={process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID}
  src="https://analytics.example.se/script.js"
  skipPaths={['/de/einloggen/']}
/>;
```

- `Umami` loads nothing while `websiteId` is unset or empty. So a local build and a preview send no visits.
- A path in `skipPaths` loads no tracker, with or without the trailing slash. Use it for a page whose address carries a secret.
- The tracker leaves out the part after `#`, because a link can carry a token there.
- `beforeSend` names a global function, which Umami calls with each event before it sends it.
- React 19 hoists the async script into the head and loads it once.
- `trackEvent(name, data)` sends a custom event. It does nothing while the tracker is not loaded.
- `Umami` reads the path with `usePathname` from `next/navigation`, so only a Next.js app imports `analytics`.

## turnstile

```tsx
'use client';

import { useKitText } from '@yama6a/reactkit/locale';
import { TurnstileField, formFailure, useTurnstileToken } from '@yama6a/reactkit/turnstile';

const turnstile = useTurnstileToken();
const text = useKitText();

async function submit() {
  try {
    await sendContact({ ...values, turnstileToken: turnstile.token });
  } catch (error) {
    setFailure(formFailure(error));
  } finally {
    turnstile.spend();
  }
}

<TurnstileField
  siteKey={TURNSTILE_SITE_KEY}
  action="contact"
  turnstileRef={turnstile.ref}
  onSuccess={turnstile.onSuccess}
  onExpire={turnstile.onExpire}
  onError={turnstile.onError}
/>;
{
  failure && <p role="alert">{text[failure]}</p>;
}
```

- The widget speaks the language of the `LocaleProvider`.
- `token` is empty until the widget solves, and again after it expires or fails.
- `spend()` empties the token and resets the widget. The API spends a token on every check, so call it after each submit.
- `formFailure(error)` returns the key of a text in the `locale` table. It reads the `ApiError` of `@yama6a/reactkit/api`:

  | Error                                | Text key                   |
  | ------------------------------------ | -------------------------- |
  | problem code `mail_not_sent`         | `formNotSent`              |
  | problem code `turnstile_failed`      | `formTurnstile`            |
  | problem code `turnstile_unavailable` | `formTurnstileUnavailable` |
  | status 400 or 422                    | `formInvalid`              |
  | anything else                        | `formFailed`               |

- `appearance`, `theme`, `size`, `onBeforeInteractive` and `onAfterInteractive` go to the widget. With `appearance="interaction-only"` the widget shows only when Cloudflare asks for a click, and `onBeforeInteractive` runs first.
- `onError` defaults to `onExpire`.
- The Cloudflare test key `1x00000000000000000000AA` always passes. Use it for local builds and e2e tests.

## legal

```tsx
import { LegalPage } from '@yama6a/reactkit/legal';

<LegalPage document={privacy[locale]} locale={locale} brandName="Sparfyren" email={email} />;
```

- A `LegalDocument` holds `title`, `description`, `updated` as an ISO date, `sections` of `{ heading, paragraphs, items? }`, and an optional `contact` section.
- Each text writes `{brand}` where `brandName` goes. The `contact` text writes `{email}` where the address link goes. Without `email` the page leaves the contact section out.
- `LegalPage` is a server component. It has no `LocaleProvider`, so it takes `locale` for the line "Last updated 9 December 2026".
- `legalMetadata(document, brandName)` returns the title and the description for `pageMetadata`.
- `ObfuscatedEmail` joins `user` and `domain` in the browser after hydration. The HTML that a scraper reads holds no address. Before hydration it shows nothing.
- `PostalAddress` puts each of its `lines` on a line of its own, such as in an Impressum.

## sitelayout

The frame of every page of a public Next.js data site: header, footer, breadcrumb, language toggle, 404 page and error page.

The header is a client component, and its props hold components and functions. A server layout cannot pass those to a client component, so the site wraps it in a `'use client'` file of its own:

```tsx
// src/shared/layout/header.tsx of a next-intl site
'use client';

import { SiteHeader, type SiteNavEntry } from '@yama6a/reactkit/sitelayout';
import { PiggyBank, Search } from 'lucide-react';
import { useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Link, getPathname, usePathname } from '@/i18n/navigation';
import { locales } from '@/i18n/config';
import type { StaticPathname } from '@/i18n/routing';

export function Header() {
  const t = useTranslations('pages');
  const pathname = usePathname();
  const params = useParams();
  const nav: SiteNavEntry<StaticPathname>[] = [
    { id: 'savings', href: '/sparkonton', label: t('savingsAccounts'), icon: PiggyBank },
    { id: 'finder', href: '/hitta-sparkonto', label: t('finder'), icon: Search },
  ];
  return (
    <SiteHeader
      nav={nav}
      pathname={pathname}
      Link={Link}
      brandMark={<BrandMark className="size-9" />}
      brandName="Sparfyren"
      languages={locales.map((locale) => ({
        locale,
        href: getPathname({ locale, href: { pathname, params } }),
      }))}
      menuBreakpoint="62rem"
    />
  );
}

// src/app/[locale]/layout.tsx
<LocaleProvider locale={locale}>
  <HydrationMarker>
    <Header />
    <main className="flex-1">{children}</main>
    <SiteFooter
      locale={locale}
      Link={Link}
      brandMark={<BrandMark className="size-12" />}
      brandName="Sparfyren"
      tagline={t('tagline')}
      columns={[
        { title: t('legal'), links: [{ href: '/integritetspolicy', label: t('privacy') }] },
      ]}
    />
  </HydrationMarker>
</LocaleProvider>;
```

| Export                                                                                             | What it does                                                                                                                                       |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SiteHeader({ nav, pathname, Link, brandMark, brandName, languages, menuBreakpoint })`             | the brand link to `/`, the menu, the language toggle, and below `menuBreakpoint` the menu button that opens a drawer from the right                |
| `SiteFooter({ locale, Link, brandMark, brandName, tagline, columns, children? })`                  | the brand link, the tagline, `children` below it, 1 to 4 link `columns` of `{ title, links }`, and the line "Copyright 2026 Sparfyren"             |
| `PageBreadcrumb({ locale, crumbs, Link, pageUrl })`                                                | the breadcrumb from the home page over each `{ name, href }` of `crumbs`, and the same trail as `BreadcrumbList` JSON-LD                           |
| `PageShell({ breadcrumb?, children })`                                                             | the width and padding of a page below the header, with the breadcrumb on top                                                                       |
| `HydrationMarker`                                                                                  | a `display: contents` wrapper that sets `data-hydrated="true"` once React has hydrated. The Playwright `test` of `testing/playwright` waits for it |
| `SiteNotFound({ Link, links? })`                                                                   | the 404 page: a link home, a back button, and `links` of `{ href, label }` such as the most visited pages                                          |
| `SiteError({ error, reset })`                                                                      | the error page of a route segment. It logs the error, and Try again renders the server part and the client part again                              |
| `SiteNavEntry`, `SiteNavLink`, `SiteNavGroup`                                                      | a menu entry: a link `{ id, href, label, icon, activeUnder? }`, or a group `{ id, label, icon, links }` that opens a list of links                 |
| `SiteLink`, `SiteLinkProps`, `LinkItem`, `Crumb`, `FooterColumn`, `SiteLanguage`, `MenuBreakpoint` | the prop types                                                                                                                                     |

- `Link` is the Link of the site's navigation, such as the one that next-intl's `createNavigation` returns. Each `href` of a nav entry, a column or a crumb type-checks against it.
- `pathname` is the path without the locale prefix, as next-intl's `usePathname` returns it. The link whose path covers the page with the most characters is active, and so is its group. `/` covers only the home page. `activeUnder: ['/data-api']` makes `/data-api` and its subpages mark the link too.
- `menuBreakpoint` is `'45rem'` or `'62rem'`. From there up to the lg breakpoint, 1024 px, the menu takes a row of its own below the brand. From lg on it sits between the brand and the toggle. The language names show from the xl breakpoint, 1280 px, and in the drawer.
- A group of the menu is a disclosure button. Its links stay in the HTML while it is closed, so a crawler sees every page of the menu. Escape, a click outside and a focus outside close it.
- The drawer shows each group as a headed list, and closes when the window grows past `menuBreakpoint`.
- The test IDs are `header-nav`, `nav-item-<id>`, `nav-dropdown-<id>` and `mobile-nav-<id>`.
- `languages` lists the current page in each language, as `{ locale, href }`. Each is a plain link with `hrefLang`, so a switch loads the whole page in the other language. A page whose slug differs per language, such as a news article, passes its own links from a page at the same path in an `@header` parallel route slot. The server renders them, so the HTML holds the links of the other slug.
- `SiteFooter`, `PageBreadcrumb` and `PageShell` have no `"use client"`, so a server component renders them. That is why `SiteFooter` and `PageBreadcrumb` take `locale`.
- `PageBreadcrumb` takes `pageUrl` of `createSeo` from `seo` as it is. A site that types its hrefs from next-intl's `getPathname` passes crumbs of that type.
- `error.tsx` is two lines: `'use client';` and `export { SiteError as default } from '@yama6a/reactkit/sitelayout';`. The error text uses `text-destructive-foreground`, because `text-destructive` is a fill with 1.9:1 contrast on white. Set `--destructive-foreground` to a dark red, such as `#7f1d1d`, when `--destructive` is a light red.
- `not-found.tsx` is a `'use client'` file that renders `<SiteNotFound Link={Link} links={...} />`.
- Every text comes from the `locale` table. The language names stay in their own language: English, Deutsch, Svenska.
- Install `next` and `lucide-react`. `SiteError` reads the router of `next/navigation`.

## testing

```ts
// src/test/setup.ts, the setupFiles entry of vitest
import { setupDom } from '@yama6a/reactkit/testing';
import { APP_ACTION_ICONS } from '../shared/actionIcons';

setupDom({ tokenKey: 'shop.sessionToken', actionIcons: APP_ACTION_ICONS });
```

`setupDom` does this for every test file:

| When        | What                                                                                                               |
| ----------- | ------------------------------------------------------------------------------------------------------------------ |
| once        | brings `localStorage` and `sessionStorage` onto `globalThis`, which vitest 5 leaves undefined under jsdom          |
| once        | stubs `matchMedia`, `ResizeObserver`, `scrollIntoView`, the pointer capture methods and object URLs, where missing |
| before all  | adds `actionIcons` to `ACTION_ICONS`, when given. `ActionIcon` outside a provider then shows them                  |
| before each | stores `test-token` under `tokenKey`, when given                                                                   |
| before each | answers every `fetch` with a 404 problem, so no test calls the network. A test that stubs fetch replaces it        |
| after each  | unmounts the testing-library render, resets `FakeXhr`, clears both storages and turns off fake timers              |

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

- `setupDom` does nothing in a test file with `@vitest-environment node`, which has no window.
- A route key of `mockRoutes` and the path of `requestsTo` leave out a leading `/api`, so they read as the paths in the spec: `GET /v1/users` matches `https://api.example.com/api/v1/users`.
- A request without a method reports `GET`, as fetch sends it.
- The helpers also read a `Request`, which a generated client passes to fetch. Its header names are then in lower case. Its body shows when `mockFetch` or `mockRoutes` answered the call.
- A relative URL resolves against `location.origin`, as in the browser.
- A test that mocks `sonner`, such as `vi.mock('sonner')`, needs `server.deps.inline: ['@yama6a/reactkit']` under `test` in the vitest config. vitest loads a package in `node_modules` with Node and does not mock its imports. Inlined, the reactkit client and `DeleteButton` get the mock.
- `sentRequest`, `sentRequests` and `requestsTo` take the type of the body, such as `sentRequest<{ id: string }>(fetchMock).body.id`. They do not check it.
- Install `vitest` and `@testing-library/react`. `testing/router` also needs `react-router-dom`.

## mocks

The msw responders for the handlers of a mock API, and the start of the mock mode:

```ts
// src/mocks/start.ts
import { startMocks } from '@yama6a/reactkit/mocks';
import { network } from 'virtual:msw';
import { client } from '../app/api';
import { handlers } from './handlers';

export function startMockApi(): Promise<void> {
  return startMocks({ network, handlers, tokens: client, keepPaths: ['/login'] });
}

// src/main.tsx
if (import.meta.env.VITE_MOCK === '1') {
  const { startMockApi } = await import('./mocks/start');
  await startMockApi();
}
```

- The app passes `network` from `virtual:msw`, because only the `msw/vite` plugin in the app resolves that module.
- Only `src/mocks/start.ts` imports `virtual:msw`. Vite resolves every import of `main.tsx`, a dynamic one too. A plain `npm run dev` has no msw plugin, so an import of `virtual:msw` in `main.tsx` fails it.
- `startMocks` stores `mock-token` in `tokens`, the bearer client of the app, when no token is stored. So a mock run skips the sign-in. On a path in `keepPaths` it stores none. A cookie app passes no `tokens`.
- `problem(status, detail, code?)` answers an RFC 9457 problem with the title of the status. `notFound()` and `conflict(detail, code?)` are short forms.
- `page(items, url)` answers the page that `offset` and `limit` ask for, with `total`. `limit` defaults to 50. `listAll(items)` answers every item in the same shape.
- `createdJson(body)` answers 201, `noContent()` answers 204. `params(p)` reads the path parameters as strings.
- Install `msw` 3.

### Playwright

```ts
// e2e/contact.spec.ts
import { expect, fakeTurnstile, jsonLdTypes, test } from '@yama6a/reactkit/testing/playwright';

test('sends the contact form', async ({ page }) => {
  await fakeTurnstile(page);
  await page.goto('/sv/kontakta-oss');
  expect(await jsonLdTypes(page)).toContain('BreadcrumbList');
});
```

- `page.goto` waits for the load event, then for an element with `data-hydrated="true"`, then two frames and 50 ms. `HydrationMarker` of `sitelayout` sets the marker once React has hydrated, so a test never clicks a dead button.
- The `test` aborts every request to a host that holds `analytics.`, so a test run counts no visit in Umami.
- `jsonLd(page)` parses every JSON-LD block of the page. `jsonLdTypes(page)` returns their `@type`.
- `fakeTurnstile(page)` answers the Cloudflare script with a fake that solves at once. The tokens are `test-token-1`, `test-token-2` and so on.
- A site adds its own routes with one more `extend`:

  ```ts
  import { test as base } from '@yama6a/reactkit/testing/playwright';

  export const test = base.extend({
    page: async ({ page }, use) => {
      await page.route('**/bank-logos/**', (route) => route.fulfill({ path: LOGO }));
      await use(page);
    },
  });
  ```

- Install `@playwright/test`.

## bin

```json
"scripts": {
  "lint:translations": "reactkit-check-translations",
  "test:e2e": "PLAYWRIGHT_BROWSERS_PATH=\"$(reactkit-check-browsers)\" playwright test"
}
```

- `reactkit-check-translations` runs in the root of a next-intl site. It reads every `messages/*.json`, and fails on a key that a locale lacks or that no code in `src/` reads.
- A key counts as read when a string in `src/` matches it, or a trailing part of it, so a key read after `useTranslations('namespace')` counts. A template string such as `` `steps.${id}.title` `` matches any value for `${id}`. Test files do not count.
- `reactkit-check-browsers` prints a browsers directory that holds the Chromium build of the app's `@playwright/test`, and installs it when it is missing. When a container image points `PLAYWRIGHT_BROWSERS_PATH` at a directory that root owns, it falls back to the cache of the user. It needs bash.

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
  gh search code --owner pontiki-ab '"@yama6a/reactkit"' --filename package.json
  ```

- Close any reactkit major PR that Renovate opens in an app, and merge the prepared PR instead.

### 2.0.0

Each removed or moved export, and what replaces it:

| 1.x                                                                 | 2.0.0                                                                   |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `createClient` and its types from `@yama6a/reactkit/api`            | the same names from `@yama6a/reactkit/api/client`                       |
| `ApiError`, `Problem`, `apiPath`, `withQuery` from `.../api/server` | the same names from `@yama6a/reactkit/api`                              |
| `TokenStore` from `@yama6a/reactkit/auth`                           | `TokenStore` from `@yama6a/reactkit/api`                                |
| `useUrlParam` from `@yama6a/reactkit/hooks/url-params`              | none. No app called it. `useSearchParams` of react-router does the same |
| `useBelowWidth` from `@yama6a/reactkit/hooks`                       | none. `useIsMobile` covers the width of a phone                         |
| `loadGoogle`, `GoogleIdentity`, `GoogleOptions` from `.../auth`     | none. `LoginPage` loads Google itself                                   |
| `rememberReturnPath`, `takeReturnPath` from `@yama6a/reactkit/auth` | none. `RequireToken` and `LoginPage` keep the return path themselves    |

Changes an app sees only at run time:

- `PageHeader` shrinks an action to its icon on a phone only when its first element is an svg. An app that wrapped an `ExternalLink` in a `span` to keep its text drops the `span`.
- `ExternalLink` wraps its text in a `span`. A test that reads the `href` from `getByText` reads it from `getByRole('link')`.
- `DataTable` on a phone wraps the first cell in place of cutting it off, and separates the cells of line 2 with a border.
- `featureBoundaries` writes "no app/ file" in its message when `appImports` is `[]`.

### 3.0.0

Each removed export, and what replaces it:

| 2.x                                                        | 3.0.0                                                                                               |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `LanguageLinksProvider` from `@yama6a/reactkit/sitelayout` | none. Pass the links to the header as props from an `@header` parallel route slot                   |
| `PageLanguages` from `@yama6a/reactkit/sitelayout`         | none. A page at the same path in the `@header` slot passes its links in `languages` of `SiteHeader` |

`SiteHeader` now shows `languages` as it gets them. It no longer reads links that a page sets after hydration.

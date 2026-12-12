# reactkit

React code that the yama6a frontends share. Today it holds the ESLint, Prettier and TypeScript configs, the Tailwind theme, the text tables and the shadcn primitives. The API client, auth, the app shell and the SEO helpers follow.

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
- `LocaleProvider` is a client component. A Next.js layout renders it around its children.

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
- `Toaster` sits top center below 768 px and bottom right above. Its close button has a 44 px touch target. Pass the app's colour theme as `theme`.
- Tooltips need one `TooltipProvider` around the app, as in Radix.
- `DrawerContent` keeps `data-vaul-drawer` and a handle with `data-testid="drawer-handle"`. bolan-fe e2e tests select them.
- `button`, `badge`, `card`, `input`, `textarea` and `skeleton` have no `"use client"`, so a server component renders them as server code. Every other module starts with `"use client"`.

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

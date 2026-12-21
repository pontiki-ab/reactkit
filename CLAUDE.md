# reactkit

React code that the pontiki-ab frontends share, published as the public npm package `@yama6a/reactkit`. TypeScript 6, built with `tsc` to ESM in `dist/`. Read [README.md](README.md) first. It holds the rules a caller of each module must know, and the release policy.

## Layout

A module is one folder under `src/`, or one file such as `src/theme.css`, with one subpath export. The Exports section names when a folder gets a second entry. A module that does not exist yet is planned.

| Module       | Holds                                                                                                                   | Exists |
| ------------ | ----------------------------------------------------------------------------------------------------------------------- | ------ |
| `config/`    | Tool configs that apps extend: eslint (`base`, `next`, `featureBoundaries`), prettier, tsconfig for Vite and Next       | yes    |
| `theme.css`  | Token contract, `@theme inline` mapping, status tones, hover tokens, `.dark` variant, base layer                        | yes    |
| `locale`     | `LocaleProvider`, `useLocale`, and in `texts.ts` the `en`, `de`, `sv` tables for every string reactkit shows but mail   | yes    |
| `ui`         | shadcn primitives used by 2 or more apps. `nav-path.ts` holds the active link rule of `shell` and `sitelayout`          | yes    |
| `components` | House components built from `ui`, one file per component                                                                | yes    |
| `format`     | Dates, numbers, relative time, percent and currency                                                                     | yes    |
| `hooks`      | Shared React hooks. `url-params.ts` is its own entry, because it needs `react-router-dom`                               | yes    |
| `api`        | RFC 9457 problems, `ApiError`, paths, token store, downloads. `client.ts`, `server.ts`, `mock.ts` are own entries       | yes    |
| `auth`       | Google sign-in: login page, token gate, sign-out, return path, session context                                          | yes    |
| `shell`      | App shell, sidebar nav, top bar, user and theme menus, sign-out row, theme store, error pages                           | yes    |
| `mail`       | Email inbox of an admin app: list and email pages, reply form, Tiptap editor, unread count, and its texts in `texts.ts` | yes    |
| `markdown`   | `MarkdownView`, the article body class, and server-side `renderMarkdown` in `server.ts`, its own entry                  | yes    |
| `seo`        | Metadata helper, robots, sitemap, JSON-LD, RSS                                                                          | yes    |
| `csp`        | Security headers and CSP builder for `next.config.ts`                                                                   | yes    |
| `analytics`  | Umami loader and `trackEvent`                                                                                           | yes    |
| `turnstile`  | Cloudflare Turnstile field, token hook and the failure text of a form                                                   | yes    |
| `legal`      | Impressum and Datenschutz building blocks                                                                               | yes    |
| `sitelayout` | Page frame of a data site: header with menu and drawer, footer, breadcrumb, language toggle, 404 and error pages        | yes    |
| `testing`    | vitest setup and stubs. `router.tsx` and `playwright.ts` are entries of their own, because both need an optional peer   | yes    |
| `mocks`      | msw responders and `startMocks`                                                                                         | yes    |
| `bin/`       | `reactkit-check-browsers`, `reactkit-check-translations`. Sits at the repo root, not in `src/`                          | yes    |

Other folders:

| Path          | Holds                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `playground/` | Vite app that renders every `ui` and `components` export and `MarkdownView` on one page. `app-demo.tsx` is a single-page app with `LoginPage`, `AppShell` and the inbox of `mail`, which `?page=login`, `?page=shell` and `?page=mail` open. `mail-demo.ts` holds its emails. `site-demo.tsx` is a data site page in the `sitelayout` frame, which `?page=site` and `?page=site-404` open. It imports reactkit from the packed package in its own `node_modules`, the way an app does. Not published |
| `scripts/`    | build helpers. `copy-assets.mjs` copies the CSS and JSON files of `src/` to `dist/`. `install-playground.mjs` puts the packed package into `playground/node_modules`. `check-playground-css.mjs` fails the build when the playground CSS lacks the reactkit classes                                                                                                                                                                                                                                  |

## Exports

`package.json` `exports` lists one entry per module. Add the entry in the same PR that adds the module.

| Module kind         | Source                        | Export                                               | App import                         |
| ------------------- | ----------------------------- | ---------------------------------------------------- | ---------------------------------- |
| `ui`, `components`  | `src/ui/button.tsx`           | `"./ui/*": "./dist/ui/*.js"`                         | `@yama6a/reactkit/ui/button`       |
| any other folder    | `src/api/index.ts`            | `"./api": "./dist/api/index.js"`                     | `@yama6a/reactkit/api`             |
| second folder entry | `src/api/server.ts`           | `"./api/server": "./dist/api/server.js"`             | `@yama6a/reactkit/api/server`      |
| CSS file            | `src/theme.css`               | `"./theme.css": "./dist/theme.css"`                  | `@yama6a/reactkit/theme.css`       |
| JSON config         | `src/config/prettier.json`    | `"./config/prettier": "./dist/config/prettier.json"` | `@yama6a/reactkit/config/prettier` |
| command             | `bin/reactkit-check-browsers` | `"bin"` field                                        | `npx reactkit-check-browsers`      |

- `tsc` writes each `.d.ts` next to its `.js`, so an export needs no `types` condition.
- `sideEffects` is `["**/*.css"]`. A module with a side effect on import breaks tree shaking in every app. Do not write one.
- `files` is `dist` and `bin`, without the tests in `bin`. Nothing else ships.
- A `ui` file that apps must not import gets a `null` entry in `exports`, so the `./ui/*` pattern does not publish it. `ui/nav-path` is one.
- `./api` imports no optional peer. `./api/client` holds the browser client, because it imports `sonner`.
- Code that only a server runs, or that imports an optional peer, gets a second entry of its folder. So a Vite app never loads `sanitize-html`, and a Next.js app never loads `react-router-dom`. `auth`, `shell` and `mail` import `react-router-dom` in their main entry, because only single-page apps import them. `mail` imports Tiptap in its main entry, because only an app with an inbox imports it. `sitelayout` imports `next/navigation.js` in its main entry, because only Next.js sites import it.
- `"use client"` stays in `dist`. Every hook file starts with it, and so does every component file that uses state, effects, context or handlers. `format`, `api`, `markdown`, `seo`, `csp`, `LegalPage`, `SiteFooter`, `PageBreadcrumb` and `PageShell` have none, so a server component can call them.

## Workflow

- Run the local gate before every push. It runs the steps of gha `node-ci.yaml`:

  ```bash
  nvm use && npm ci && npm run generate && git diff --exit-code && npm run lint && npm run format:check \
    && npm run typecheck && npm test && npm run build
  ```

- `npm run build` runs `tsc`, copies the assets, then checks the package with `publint` and `attw --pack --profile esm-only`. Last it typechecks and builds `playground/` against `dist/`.
- Give each PR the release label that README.md "Releases" names for the change.
- Before you change an export, a default or a behaviour, check how each app uses it. README.md "Releases" holds the search that lists the apps.
- A new module gets its export, a row in the README import table, and a README section when a caller must know a rule that its types do not show. Mark it as existing in the layout table above.
- A new `ui` or `components` file gets a demo in `playground/`.

## Conventions

- Relative imports only, with the `.js` extension: `import { cn } from '../ui/cn.js'`. `tsc` does not rewrite an `@/` path, and Node needs the extension.
- Tests sit next to the file they test, as `<name>.test.ts`. The build leaves them out of `dist/`, and `files` leaves them out of `bin/`.
- Test data and fakes that several tests of a module share sit in `<name>.fake.ts` next to the contract they fake, such as `mail/mail.fake.ts`. The build leaves them out of `dist/`.
- A runtime dependency that every app also installs, such as `react`, is a peer. A tool that only reactkit's code calls is a dependency.
- An optional peer is never imported at the top of a module that other callers load. `next()` in `src/config/eslint.ts` loads `eslint-config-next` on call for this reason.
- `eslint.config.js` uses `base` from `src/config/eslint.ts`. Node strips the types, so that file holds only erasable TypeScript.
- Node version: `.nvmrc`. Run `nvm use` first.

## Commands

```sh
npm run dev           # the playground on http://localhost:5173, after npm run build
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
```

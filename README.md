# reactkit

React code that the yama6a frontends share. Today it holds the ESLint, Prettier and TypeScript configs. The shadcn primitives, the theme, the API client, auth, the app shell and the SEO helpers follow.

## Install

```bash
npm install @yama6a/reactkit
```

- ESM only. Each module has its own import path, such as `@yama6a/reactkit/config/eslint`. The package has no root import.
- Tailwind 4 does not scan `node_modules`. An app that renders reactkit components adds an `@source` line to its main CSS file, with a path relative to that file. This section names the final form once `theme.css` exists, because `theme.css` may carry the line itself.

  ```css
  @import 'tailwindcss';
  @source "../node_modules/@yama6a/reactkit/dist";
  ```

| Import                                       | What it holds                                                                                                       |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `@yama6a/reactkit/config/eslint`             | `base` for a Vite app, `next()` for a Next.js app, `featureBoundaries` for the import rules between feature folders |
| `@yama6a/reactkit/config/prettier`           | the Prettier config of every yama6a frontend                                                                        |
| `@yama6a/reactkit/config/tsconfig/vite.json` | the compiler options of a Vite app                                                                                  |
| `@yama6a/reactkit/config/tsconfig/next.json` | the compiler options of a Next.js app                                                                               |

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
- `featureBoundaries(features, { root, appImports })` gives each folder `<root>/<feature>/` one `no-restricted-imports` rule. A feature then imports no other feature, no `mocks/` file, and from `app/` only the modules in `appImports`. `root` defaults to `src`, `appImports` to `['session']`.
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

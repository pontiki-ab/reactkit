import { createRequire } from 'node:module';
import js from '@eslint/js';
import type { Linter } from 'eslint';
import { defineConfig, globalIgnores } from 'eslint/config';
import prettier from 'eslint-config-prettier';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';

const unusedVars = {
  argsIgnorePattern: '^_',
  varsIgnorePattern: '^_',
  caughtErrorsIgnorePattern: '^_',
};

export const base: Linter.Config[] = defineConfig(
  globalIgnores(['dist', 'src/generated']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
    ],
    plugins: { 'react-refresh': reactRefresh },
    rules: {
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      '@typescript-eslint/no-unused-vars': ['error', unusedVars],
    },
  },
  prettier,
);

// A function, so a Vite app that imports base never loads eslint-config-next, an optional peer.
export function next(): Linter.Config[] {
  const require = createRequire(import.meta.url);
  return defineConfig(
    require('eslint-config-next/core-web-vitals') as Linter.Config[],
    require('eslint-config-next/typescript') as Linter.Config[],
    globalIgnores([
      '.next/**',
      'out/**',
      'build/**',
      'next-env.d.ts',
      'playwright-report/**',
      'test-results/**',
    ]),
    { rules: { '@typescript-eslint/no-unused-vars': ['warn', unusedVars] } },
    prettier,
  );
}

// RestrictedImports holds more entries of no-restricted-imports, such as the Wails bindings that only
// one folder may import. A pattern is an object, because ESLint refuses a mix of string and object
// patterns.
export interface RestrictedImports {
  paths?: (string | { name: string; message?: string; importNames?: string[] })[];
  patterns?: { group?: string[]; regex?: string; message?: string; importNames?: string[] }[];
}

export interface FeatureBoundaryOptions {
  root?: string;
  appImports?: string[];
  allow?: Record<string, string[]>;
  // restrict goes into every rule, because ESLint keeps only one setting of a rule per file.
  restrict?: RestrictedImports;
}

const TEST_FILES = ['**/*.test.ts', '**/*.test.tsx'];

function importRule(
  forbidden: string[],
  appImports: string[],
  restrict: RestrictedImports,
): Linter.RulesRecord {
  const folders = forbidden.length > 0 ? [`(^|/)(${forbidden.join('|')})/`] : [];
  const app = `(^|/)app/(?!(${appImports.join('|')})(/|$))`;
  return {
    'no-restricted-imports': [
      'error',
      {
        ...(restrict.paths && { paths: restrict.paths }),
        patterns: [
          {
            regex: [...folders, app].join('|'),
            message: `A feature imports only the features it may use, no mocks/ file outside a test, and from app/ only ${appImports.join(', ')}.`,
          },
          ...(restrict.patterns ?? []),
        ],
      },
    ],
  };
}

export function featureBoundaries(
  features: string[],
  {
    root = 'src',
    appImports = ['session'],
    allow = {},
    restrict = {},
  }: FeatureBoundaryOptions = {},
): Linter.Config[] {
  return features.flatMap((feature) => {
    const dir = `${root}/${feature}`;
    const others = features.filter((f) => f !== feature && !allow[feature]?.includes(f));
    return [
      {
        files: [`${dir}/**`],
        ignores: TEST_FILES,
        rules: importRule(['mocks', ...others], appImports, restrict),
      },
      // A test may read the fixtures in mocks/.
      {
        files: TEST_FILES.map((test) => `${dir}/${test}`),
        rules: importRule(others, appImports, restrict),
      },
    ];
  });
}

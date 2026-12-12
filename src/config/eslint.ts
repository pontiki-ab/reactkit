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

export interface FeatureBoundaryOptions {
  root?: string;
  appImports?: string[];
}

export function featureBoundaries(
  features: string[],
  { root = 'src', appImports = ['session'] }: FeatureBoundaryOptions = {},
): Linter.Config[] {
  return features.map((feature) => {
    const forbidden = ['mocks', ...features.filter((f) => f !== feature)];
    return {
      files: [`${root}/${feature}/**`],
      rules: {
        'no-restricted-imports': [
          'error',
          {
            patterns: [
              {
                regex: `(^|/)(${forbidden.join('|')})/|(^|/)app/(?!(${appImports.join('|')})(/|$))`,
                message: `A feature imports no other feature, no mocks/ file, and from app/ only ${appImports.join(', ')}.`,
              },
            ],
          },
        ],
      },
    };
  });
}

import { Linter } from 'eslint';
import { describe, expect, it } from 'vitest';
import { featureBoundaries, type FeatureBoundaryOptions } from './eslint.js';

function blocked(
  features: string[],
  options: FeatureBoundaryOptions | undefined,
  file: string,
  source: string,
): boolean {
  const linter = new Linter({ cwd: '/app' });
  // A files pattern that ends in /** never selects a file for linting by itself. base does that in an app.
  const configs = [{ files: ['**/*.{ts,tsx}'] }, ...featureBoundaries(features, options)];
  const messages = linter.verify(
    `import x from '${source}';\nexport default x;\n`,
    configs,
    `/app/${file}`,
  );
  return messages.some((m) => m.ruleId === 'no-restricted-imports');
}

describe('featureBoundaries', () => {
  const smm = ['admin', 'brand', 'networks', 'runs'];

  it.each([
    ['src/runs/RunsPage.tsx', '@/brand/api', true],
    ['src/runs/RunsPage.tsx', '../networks/list', true],
    ['src/runs/RunsPage.tsx', '@/mocks/seed', true],
    ['src/runs/RunsPage.tsx', '@/app/router', true],
    ['src/runs/RunsPage.tsx', '@/app/session', false],
    ['src/runs/RunsPage.tsx', '@/runs/table', false],
    ['src/runs/RunsPage.tsx', '@/shared/ui', false],
    ['src/runs/RunsPage.tsx', '@/brandkit/x', false],
    ['src/runs/RunsPage.tsx', 'react', false],
    ['src/shared/Notice.tsx', '@/runs/table', false],
    ['src/runs/RunsPage.test.tsx', '@/mocks/seed', false],
    ['src/runs/RunsPage.test.tsx', '@/brand/api', true],
    ['src/runs/RunsPage.test.tsx', '@/app/router', true],
  ])('feature folders under src/: %s imports %s, blocked %s', (file, source, want) => {
    expect(blocked(smm, undefined, file, source)).toBe(want);
  });

  const sparfyren = ['catalog', 'news', 'users'];
  const pages = { root: 'src/pages', appImports: ['api', 'config'] };

  it.each([
    ['src/pages/news/NewsPage.tsx', '@/pages/catalog/list', true],
    ['src/pages/news/NewsPage.tsx', '../users/form', true],
    ['src/pages/news/NewsPage.tsx', '@/app/router', true],
    ['src/pages/news/NewsPage.tsx', '@/app/api/client', false],
    ['src/pages/news/NewsPage.tsx', '@/app/config', false],
    ['src/pages/news/NewsPage.tsx', '@/shared/ui', false],
    ['src/news/NewsPage.tsx', '@/pages/catalog/list', false],
  ])('feature folders under src/pages/: %s imports %s, blocked %s', (file, source, want) => {
    expect(blocked(sparfyren, pages, file, source)).toBe(want);
  });

  const site = ['rates', 'finder', 'home', 'news'];
  const allowed = {
    appImports: [],
    allow: { finder: ['rates'], home: ['rates', 'finder'], news: ['rates', 'finder', 'home'] },
  };

  it.each([
    ['src/finder/form.tsx', '@/rates/table', false],
    ['src/finder/form.tsx', '@/home/hero', true],
    ['src/home/hero.tsx', '@/finder/query', false],
    ['src/home/hero.tsx', '@/news/list', true],
    ['src/rates/table.tsx', '@/finder/query', true],
    ['src/rates/table.tsx', '@/app/layout', true],
    ['src/news/list.tsx', '@/mocks/news', true],
    ['src/news/list.test.ts', '@/mocks/news', false],
    ['src/rates/table.test.ts', '@/finder/query', true],
  ])('with allow: %s imports %s, blocked %s', (file, source, want) => {
    expect(blocked(site, allowed, file, source)).toBe(want);
  });

  const desktop = ['signin', 'settings'];
  const wails = {
    restrict: {
      paths: [{ name: '@wailsio/runtime', message: 'Only backend/ imports the Wails runtime.' }],
      patterns: [{ regex: '(^|/)bindings/', message: 'Only backend/ imports the bindings.' }],
    },
  };

  it.each([
    ['src/signin/SignIn.tsx', '@wailsio/runtime', true],
    ['src/signin/SignIn.tsx', '../../bindings/app', true],
    ['src/signin/SignIn.tsx', '@/settings/form', true],
    ['src/signin/SignIn.tsx', '@/mocks/user', true],
    ['src/signin/SignIn.tsx', '@/shared/ui', false],
    ['src/signin/SignIn.test.tsx', '@wailsio/runtime', true],
    ['src/signin/SignIn.test.tsx', '@/mocks/user', false],
  ])('with restrict: %s imports %s, blocked %s', (file, source, want) => {
    expect(blocked(desktop, wails, file, source)).toBe(want);
  });

  it.each([
    ['src/shared/Notice.tsx', '@/runs/table', true],
    ['src/shared/Notice.tsx', '../../brand/api', true],
    ['src/shared/Notice.tsx', '@/app/session', true],
    ['src/shared/Notice.tsx', '@/mocks/seed', true],
    ['src/shared/Notice.tsx', '@/shared/ui', false],
    ['src/shared/Notice.tsx', '@/generated/api', false],
    ['src/shared/Notice.test.tsx', '@/mocks/seed', false],
    ['src/shared/Notice.test.tsx', '@/runs/table', true],
  ])('with shared: %s imports %s, blocked %s', (file, source, want) => {
    expect(blocked(smm, { shared: true }, file, source)).toBe(want);
  });

  it.each([
    ['src/shared/Select.tsx', '@/pages/catalog/list', true],
    ['src/shared/Select.tsx', '../app/api/client', false],
    ['src/shared/Select.tsx', '../app/router', true],
  ])('with shared and its app imports: %s imports %s, blocked %s', (file, source, want) => {
    const options = { ...pages, shared: { appImports: ['api', 'config'] } };
    expect(blocked(sparfyren, options, file, source)).toBe(want);
  });

  it('keeps the restrict entries in the shared rule', () => {
    expect(
      blocked(desktop, { ...wails, shared: true }, 'src/shared/x.ts', '@wailsio/runtime'),
    ).toBe(true);
  });

  it('names no empty list of app/ imports in its message', () => {
    const [rule] = featureBoundaries(['news'], { appImports: [] });
    const options = rule.rules?.['no-restricted-imports'] as [
      string,
      { patterns: { message: string }[] },
    ];
    expect(options[1].patterns[0].message).toBe(
      'A feature imports only the features it may use, no mocks/ file outside a test, and no app/ file.',
    );
  });
});

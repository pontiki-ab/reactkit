import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';

const SCRIPT = path.resolve('bin/reactkit-check-translations');

let site: string;

function siteWith(messages: Record<string, object>, sources: Record<string, string>) {
  site = mkdtempSync(path.join(tmpdir(), 'check-translations-'));
  mkdirSync(path.join(site, 'messages'));
  mkdirSync(path.join(site, 'src'));
  for (const [locale, table] of Object.entries(messages)) {
    writeFileSync(path.join(site, 'messages', `${locale}.json`), JSON.stringify(table));
  }
  for (const [file, source] of Object.entries(sources)) {
    writeFileSync(path.join(site, 'src', file), source);
  }
}

function check() {
  const run = spawnSync(process.execPath, [SCRIPT], { cwd: site, encoding: 'utf8' });
  return { status: run.status, output: run.stdout + run.stderr };
}

afterEach(() => {
  rmSync(site, { recursive: true, force: true });
});

const PAGE = `
  const t = useTranslations('contact');
  t('form.name');
  t(\`steps.\${id}.title\`);
`;

describe('reactkit-check-translations', () => {
  it('passes when every key is in every locale and read', () => {
    const table = { contact: { form: { name: 'Name' } }, steps: { one: { title: 'One' } } };
    siteWith({ sv: table, en: table }, { 'page.tsx': PAGE });
    expect(check()).toMatchObject({ status: 0 });
  });

  it('names a key that a locale lacks', () => {
    siteWith(
      { sv: { contact: { form: { name: 'Namn' } } }, en: {} },
      { 'page.tsx': "t('form.name');" },
    );
    const { status, output } = check();
    expect(status).toBe(1);
    expect(output).toContain('Missing in en.json (present in sv.json):\n  - contact.form.name');
  });

  it('names a key that only a test reads', () => {
    const table = { contact: { form: { name: 'Name', email: 'Email' } } };
    siteWith(
      { sv: table, en: table },
      { 'page.tsx': "t('form.name');", 'page.test.tsx': "t('form.email');" },
    );
    const { status, output } = check();
    expect(status).toBe(1);
    expect(output).toContain('Keys that no code in src/ reads:\n  - contact.form.email');
  });
});

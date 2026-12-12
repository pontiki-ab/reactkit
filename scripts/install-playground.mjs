import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

// The playground gets the packed tarball in its node_modules, the way an app gets it from npm. So the
// build checks the files that ship, and that theme.css makes Tailwind scan a package in node_modules.
const target = 'playground/node_modules/@yama6a/reactkit';
const packDir = mkdtempSync(join(tmpdir(), 'reactkit-pack-'));
try {
  const [{ filename }] = JSON.parse(
    execFileSync('npm', ['pack', '--json', '--pack-destination', packDir], { encoding: 'utf8' }),
  );
  rmSync(target, { recursive: true, force: true });
  mkdirSync(target, { recursive: true });
  execFileSync('tar', ['-xzf', join(packDir, filename), '-C', target, '--strip-components=1']);
} finally {
  rmSync(packDir, { recursive: true, force: true });
}

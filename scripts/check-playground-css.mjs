import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Only reactkit's drawer uses this class. When it is missing, the @source line of theme.css does not
// reach the package in node_modules, and every app loses the reactkit classes without an error.
const marker = 'vaul-drawer-direction';
const dir = 'playground/dist/assets';
const css = readdirSync(dir)
  .filter((name) => name.endsWith('.css'))
  .map((name) => readFileSync(join(dir, name), 'utf8'))
  .join('\n');

if (!css.includes(marker)) {
  console.error(
    `playground CSS lacks the reactkit class ${marker}. Tailwind did not scan reactkit.`,
  );
  process.exit(1);
}
console.log('playground CSS holds the classes of reactkit');

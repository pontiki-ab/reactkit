import { cpSync, statSync } from 'node:fs';

// tsc emits only JavaScript and declarations, so the CSS and JSON files of src/ reach dist/ here.
cpSync('src', 'dist', {
  recursive: true,
  filter: (path) => statSync(path).isDirectory() || /\.(css|json)$/.test(path),
});

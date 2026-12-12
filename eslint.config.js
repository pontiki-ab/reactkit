import { defineConfig, globalIgnores } from 'eslint/config';
import { base } from './src/config/eslint.ts';

export default defineConfig(base, globalIgnores(['playground/dist']), {
  // Apps load reactkit from node_modules, where Vite does not fast-refresh. So a ui file may export
  // a hook or a cva helper next to its components.
  rules: { 'react-refresh/only-export-components': 'off' },
});

import { defineConfig, globalIgnores } from 'eslint/config';
import { base } from './src/config/eslint.ts';

export default defineConfig(base, globalIgnores(['playground/dist']));

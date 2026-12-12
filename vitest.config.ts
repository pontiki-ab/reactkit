import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    // next-intl imports next/navigation without the .js extension, which Node ESM cannot resolve. Vite
    // resolves it when it bundles next-intl into the test.
    server: { deps: { inline: ['next-intl'] } },
  },
});

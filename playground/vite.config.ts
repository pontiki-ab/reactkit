import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // The page loads every ui module at once. It is a demo, not an app, so its bundle size does not matter.
  build: { chunkSizeWarningLimit: 2000 },
});

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

// index.html is the static GitHub Pages guide and must stay untouched, so the
// React app is built from its own entry (app.html) and served as index.html on
// hosts that build it (e.g. Vercel via `npm run build:app`).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: resolve(__dirname, 'app.html'),
    },
  },
});

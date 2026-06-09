import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 3000,
    open: true,
  },
  build: {
    outDir: 'dist',
    minify: 'oxc',
  },
  // SPA fallback — all routes serve index.html
  appType: 'spa',
});


import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages project-site address:
  // https://veyzereth.github.io/GYLPH-Nine-Realms/
  base: '/GYLPH-Nine-Realms/',

  server: {
    host: '0.0.0.0'
  },

  preview: {
    host: '0.0.0.0'
  },

  build: {
    target: 'es2022',
    outDir: 'dist',
    emptyOutDir: true
  }
});

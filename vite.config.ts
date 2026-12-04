import { defineConfig } from 'vite';

export default defineConfig({
  // Use relative asset URLs so the same build works under a GitHub Pages repository path.
  base: './',
  publicDir: 'public',
  build: { outDir: 'dist', emptyOutDir: true }
});

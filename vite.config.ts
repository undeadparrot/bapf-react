import path from 'path';
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer';

// https://vite.dev/config/
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        dir: path.resolve('./dist'),
        entryFileNames: 'bundle.js',
        format: 'iife',
      }
    }
  },
  plugins: [react(),
    ViteImageOptimizer({
      exclude: /poster/,
      cache: true,
      cacheLocation: '.imagecache',
    }),],
})

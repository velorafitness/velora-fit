import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// 'base' ustawiamy tylko dla build (GitHub Pages).
// W dev aplikacja działa pod '/' żeby开发owo było wygodniej.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/velora-fit/' : '/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    port: 5173,
    open: true
  }
}));

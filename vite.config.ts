import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig(({ command }) => ({
  // GitHub Pages: aplikacja żyje pod /velora-fit/
  // Local dev: pod /
  base: command === 'build' ? '/velora-fit/' : '/',

  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'VELORA FIT',
        short_name: 'VELORA',
        description: 'Twój rozwój zaczyna się dzisiaj.',
        theme_color: '#8B5CF6',
        background_color: '#111019',
        display: 'standalone',
        orientation: 'portrait',
        lang: 'pl',
        start_url: '.',
        scope: '.',
        categories: ['fitness', 'health', 'lifestyle'],
        icons: [
          {
            src: 'icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: 'icons/icon-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2,woff}'],
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true
      }
    })
  ],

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

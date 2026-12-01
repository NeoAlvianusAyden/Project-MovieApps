/// <reference types="vitest" />

import legacy from '@vitejs/plugin-legacy'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    legacy()
  ],
  server: {
    // Proxy dev: browser memanggil /api di origin sendiri, Vite meneruskan ke server API.
    // Menghindari CORS karena server hanya mengizinkan origin http://localhost:3000.
    proxy: {
      '/api': {
        target: 'https://apimovie.de.deplexo.com',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts',
  }
})

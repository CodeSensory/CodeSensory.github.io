import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const SITE_BASE = '/'

export default defineConfig({
  base: SITE_BASE,
  server: {
    host: '127.0.0.1',
  },
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test-setup.ts',
    exclude: ['**/node_modules/**', '**/dist/**', 'portfolio/**', 'temp/**'],
  },
})

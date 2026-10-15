import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@contracts': fileURLToPath(new URL('../backend/shared', import.meta.url)),
    },
  },
  server: {
    port: 5501,
    open: true,
    fs: { allow: ['..'] },
    proxy: { '/api': 'http://localhost:4000' },
  },
})

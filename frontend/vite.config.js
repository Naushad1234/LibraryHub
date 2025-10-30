// lms-mern-app/frontend/vite.config.js (REVERTED)

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
      // Proxy for ImageKit authentication endpoint
      '/images': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
})
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Forwards any /api/* request to Flask — no CORS config needed
      '/api': 'http://localhost:5000',
    },
  },
})

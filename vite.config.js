import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/2026-h1-report/',
  plugins: [
    react(),
    tailwindcss(),
  ],
})

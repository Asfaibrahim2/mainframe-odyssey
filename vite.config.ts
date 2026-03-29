import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // R3F + Three chunk legitimately exceeds default 500 kB warning
    chunkSizeWarningLimit: 1200,
    // Stable, predictable asset URLs for hosting/CDN
    assetsDir: 'assets',
  },
  preview: {
    host: true,
    port: 4173,
    strictPort: false,
  },
  server: {
    host: true,
    port: 5173,
    strictPort: false,
  },
})

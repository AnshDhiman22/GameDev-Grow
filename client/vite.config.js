import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { viteRealtimeTrackerPlugin } from './tracker-server.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Generates 404.html fallback for hosts like GitHub Pages
function spaFallbackPlugin() {
  return {
    name: 'spa-fallback-generator',
    closeBundle() {
      try {
        const distDir = path.resolve(__dirname, 'dist')
        const indexPath = path.join(distDir, 'index.html')
        const notFoundPath = path.join(distDir, '404.html')
        if (fs.existsSync(indexPath)) {
          fs.copyFileSync(indexPath, notFoundPath)
        }
      } catch (err) {
        console.warn('[SPA Plugin] Could not copy 404.html fallback:', err.message)
      }
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  assetsInclude: ['**/*.zip'],
  plugins: [
    tailwindcss(),
    react(),
    viteRealtimeTrackerPlugin(),
    spaFallbackPlugin()
  ],
  server: {
    port: 5173
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) {
            return 'vendor-three';
          }
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom') || id.includes('node_modules/react-router-dom')) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/lucide-react') || id.includes('node_modules/framer-motion')) {
            return 'vendor-ui';
          }
        }
      }
    }
  }
})

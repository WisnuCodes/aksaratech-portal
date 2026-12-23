import seoPlugin from './seoPlugin.js'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seoPlugin()],
  build: {
    target: 'es2020',
    // Older targets add :-webkit-any(), which outranks :is() and breaks the cascade in production.
    cssTarget: ['chrome88', 'edge88', 'firefox78', 'safari14'],
    cssCodeSplit: true,
    chunkSizeWarningLimit: 600
  }
})

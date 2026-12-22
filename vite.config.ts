import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  // three.js is one large chunk that loads after the page text
  build: { chunkSizeWarningLimit: 600 },
})

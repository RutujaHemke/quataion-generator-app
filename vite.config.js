import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/quataion-generator-app/', 
  build: {
    chunkSizeWarningLimit: 1000, // This solves the warning from the previous step
  },
})

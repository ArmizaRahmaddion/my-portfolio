import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Path relatif supaya hasil build juga jalan di subfolder, misalnya GitHub Pages
  base: './',
  plugins: [react(), tailwindcss()],
})

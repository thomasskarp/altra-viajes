import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'esnext',
  },
  server: {
    allowedHosts: ['altraviajes.dev.ar', 'altra.dev.ar', 'www.altra.dev.ar', 'localhost', '127.0.0.1'],
  },
  preview: {
    allowedHosts: ['altraviajes.dev.ar', 'altra.dev.ar', 'www.altra.dev.ar', 'localhost', '127.0.0.1'],
  },
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: (typeof import.meta !== 'undefined' && import.meta.env?.VITE_BASE_PATH) || '/',
})

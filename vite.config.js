import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// `base` comes from BASE_PATH so the same code works on Vercel/Netlify ("/")
// and on GitHub Pages ("/<repo-name>/"). The deploy workflow sets it for you.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
})

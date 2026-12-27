import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served from a GitHub Pages project subpath (username.github.io/<repo>/).
// Override at build time with: BASE=/my-repo/ npm run build
const base = process.env.BASE || '/'

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    allowedHosts: 'all',
  },
  css: {
    preprocessorOptions: {
      scss: { quietDeps: true },
    },
  },
  ssr: {
    noExternal: ['react-helmet-async'],
  },
})

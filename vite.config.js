import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { dispatchTelegramHttp } from './server/telegram-server.mjs'

// Served from a GitHub Pages project subpath (username.github.io/<repo>/).
// Override at build time with: BASE=/my-repo/ npm run build
const base = process.env.BASE || '/'

function devTelegramMiddleware() {
  return {
    name: 'twb-dev-telegram-api',
    configureServer(server) {
      server.middlewares.use('/api/telegram', (req, res) => {
        dispatchTelegramHttp(req, res)
      })
    },
  }
}

export default defineConfig({
  base,
  plugins: [react(), devTelegramMiddleware()],
  build: {
    manifest: true,
  },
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

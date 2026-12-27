import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { dispatchTelegramHttp } from '../server/telegram-server.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DIST = path.resolve(__dirname, '..', 'dist')
const PORT = Number(process.env.PORT || 4173)

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
}

const server = http.createServer(async (req, res) => {
  const cleanUrl = (req.url || '/').split('?')[0].split('#')[0]

  if (cleanUrl === '/api/telegram') {
    await dispatchTelegramHttp(req, res)
    return
  }

  let target = path.join(DIST, cleanUrl)

  if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
    target = path.join(target, 'index.html')
  } else if (!fs.existsSync(target) && !path.extname(cleanUrl)) {
    const subIndex = path.join(DIST, cleanUrl, 'index.html')
    target = fs.existsSync(subIndex) ? subIndex : path.join(DIST, 'index.html')
  } else if (!fs.existsSync(target)) {
    res.statusCode = 404
    res.end('Not Found')
    return
  }

  const ext = path.extname(target).toLowerCase()
  res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream')
  fs.createReadStream(target).pipe(res)
})

server.listen(PORT, '127.0.0.1', () => {
  console.log(`The Wall Building local preview listening at http://127.0.0.1:${PORT}/`)
})

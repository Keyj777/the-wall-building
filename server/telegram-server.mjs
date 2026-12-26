import http from 'node:http'
import handler from '../api/telegram.js'

const HOST = process.env.HOST || '127.0.0.1'
const PORT = Number(process.env.PORT || 3015)
const MAX_BODY_BYTES = 64 * 1024

function createResponseShim(nodeRes) {
  let statusCode = 200
  return {
    status(code) {
      statusCode = code
      return this
    },
    json(payload) {
      if (nodeRes.headersSent) return
      const body = JSON.stringify(payload)
      nodeRes.writeHead(statusCode, {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': Buffer.byteLength(body),
      })
      nodeRes.end(body)
    },
  }
}

function readJsonBody(nodeReq) {
  return new Promise((resolve, reject) => {
    const chunks = []
    let total = 0
    nodeReq.on('data', (chunk) => {
      total += chunk.length
      if (total > MAX_BODY_BYTES) {
        const err = new Error('Payload Too Large')
        err.statusCode = 413
        reject(err)
        nodeReq.destroy()
        return
      }
      chunks.push(chunk)
    })
    nodeReq.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8').trim()
      if (!raw) {
        resolve({})
        return
      }
      try {
        resolve(JSON.parse(raw))
      } catch {
        const err = new Error('Invalid JSON')
        err.statusCode = 400
        reject(err)
      }
    })
    nodeReq.on('error', reject)
  })
}

const server = http.createServer(async (nodeReq, nodeRes) => {
  const path = (nodeReq.url || '/').split('?')[0]

  if (nodeReq.method === 'GET' && path === '/health') {
    const body = JSON.stringify({ ok: true })
    nodeRes.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Length': Buffer.byteLength(body),
    })
    nodeRes.end(body)
    return
  }

  if (path !== '/api/telegram') {
    const body = JSON.stringify({ error: 'Not Found' })
    nodeRes.writeHead(404, {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Length': Buffer.byteLength(body),
    })
    nodeRes.end(body)
    return
  }

  const res = createResponseShim(nodeRes)
  let body = {}
  if (nodeReq.method === 'POST') {
    try {
      body = await readJsonBody(nodeReq)
    } catch (err) {
      res.status(err.statusCode || 400).json({ error: err.message })
      return
    }
  }

  await handler({ method: nodeReq.method, body, headers: nodeReq.headers }, res)
})

server.listen(PORT, HOST, () => {
  console.log(`Telegram API server listening on http://${HOST}:${PORT}`)
})

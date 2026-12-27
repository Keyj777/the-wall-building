import http from 'node:http'
import handler from '../api/telegram.js'

const HOST = process.env.HOST || '127.0.0.1'
const PORT = Number(process.env.PORT || 3015)
const MAX_JSON_BYTES = 128 * 1024
const MAX_MULTIPART_BYTES = 26 * 1024 * 1024

export function createResponseShim(nodeRes) {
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

function readRawBody(nodeReq, limitBytes) {
  return new Promise((resolve, reject) => {
    const chunks = []
    let total = 0
    nodeReq.on('data', (chunk) => {
      total += chunk.length
      if (total > limitBytes) {
        const err = new Error('Payload Too Large')
        err.statusCode = 413
        reject(err)
        nodeReq.destroy()
        return
      }
      chunks.push(chunk)
    })
    nodeReq.on('end', () => resolve(Buffer.concat(chunks)))
    nodeReq.on('error', reject)
  })
}

export async function dispatchTelegramHttp(nodeReq, nodeRes) {
  const res = createResponseShim(nodeRes)
  let body = {}
  let rawBody = null

  if (nodeReq.method === 'POST') {
    const ct = nodeReq.headers['content-type'] || ''
    const isMultipart = /multipart\/form-data/i.test(ct)
    const limit = isMultipart ? MAX_MULTIPART_BYTES : MAX_JSON_BYTES
    try {
      rawBody = await readRawBody(nodeReq, limit)
      if (!isMultipart) {
        const rawText = rawBody.toString('utf8').trim()
        body = rawText ? JSON.parse(rawText) : {}
      }
    } catch (err) {
      res.status(err.statusCode || 400).json({ error: err.message === 'Payload Too Large' ? err.message : 'Invalid JSON' })
      return
    }
  }

  await handler({ method: nodeReq.method, body, rawBody, headers: nodeReq.headers }, res)
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const server = http.createServer(async (nodeReq, nodeRes) => {
    const reqPath = (nodeReq.url || '/').split('?')[0]

    if (nodeReq.method === 'GET' && reqPath === '/health') {
      const body = JSON.stringify({ ok: true })
      nodeRes.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': Buffer.byteLength(body),
      })
      nodeRes.end(body)
      return
    }

    if (reqPath !== '/api/telegram') {
      const body = JSON.stringify({ error: 'Not Found' })
      nodeRes.writeHead(404, {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': Buffer.byteLength(body),
      })
      nodeRes.end(body)
      return
    }

    await dispatchTelegramHttp(nodeReq, nodeRes)
  })

  server.listen(PORT, HOST, () => {
    console.log(`Telegram API server listening on http://${HOST}:${PORT}`)
  })
}

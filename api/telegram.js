import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'

const ALLOWED_EXTENSIONS = new Set(['.pdf', '.xls', '.xlsx', '.doc', '.docx', '.jpg', '.jpeg', '.png', '.webp'])
const ALLOWED_MIMES = new Set([
  'application/pdf',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/octet-stream', // fallback when OS omits MIME; extension whitelist still strictly enforced
])

const MAX_FILES = 5
const MAX_FILE_BYTES = 10 * 1024 * 1024
const UPLOAD_ROOT = process.env.SPEC_UPLOAD_DIR || path.resolve(process.cwd(), 'server', 'uploads')

function sanitizeFileStem(name = 'specification') {
  return String(name)
    .replace(/\.[^.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48) || 'spec'
}

function formatBytes(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

async function parseIncoming(req) {
  if (req.rawBody && /multipart\/form-data/i.test(req.headers?.['content-type'] || '')) {
    const webRes = new Response(req.rawBody, {
      headers: { 'content-type': req.headers['content-type'] },
    })
    const form = await webRes.formData()
    const fields = {}
    const files = []
    for (const [key, value] of form.entries()) {
      if (value && typeof value === 'object' && typeof value.arrayBuffer === 'function') {
        files.push(value)
      } else {
        fields[key] = String(value)
      }
    }
    return { fields, files }
  }
  return { fields: req.body || {}, files: [] }
}

async function validateAndStoreFiles(files) {
  if (!files.length) return []
  if (files.length > MAX_FILES) {
    const err = new Error(`Too many files. Maximum allowed is ${MAX_FILES}.`)
    err.statusCode = 400
    throw err
  }

  fs.mkdirSync(UPLOAD_ROOT, { recursive: true, mode: 0o700 })
  const stored = []

  for (const file of files) {
    const originalName = path.basename(file.name || 'document')
    const ext = path.extname(originalName).toLowerCase()
    const mime = (file.type || '').toLowerCase()

    if (!ALLOWED_EXTENSIONS.has(ext) || (mime && !ALLOWED_MIMES.has(mime))) {
      const err = new Error(`Unsupported file format (${originalName}). Allowed: PDF, XLS, XLSX, DOC, DOCX, JPG, PNG, WEBP.`)
      err.statusCode = 400
      throw err
    }

    const buf = Buffer.from(await file.arrayBuffer())
    if (buf.length === 0) {
      const err = new Error(`Empty file rejected (${originalName}).`)
      err.statusCode = 400
      throw err
    }
    if (buf.length > MAX_FILE_BYTES) {
      const err = new Error(`File ${originalName} exceeds 10 MB limit.`)
      err.statusCode = 400
      throw err
    }

    const safeName = `${crypto.randomUUID()}-${sanitizeFileStem(originalName)}${ext}`
    const absPath = path.join(UPLOAD_ROOT, safeName)
    fs.writeFileSync(absPath, buf, { mode: 0o600 })

    stored.push({
      id: path.basename(absPath),
      originalName,
      mime: mime || 'application/octet-stream',
      size: buf.length,
      buffer: buf,
    })
  }

  return stored
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' })
  }

  let fields
  let incomingFiles
  try {
    const parsed = await parseIncoming(req)
    fields = parsed.fields
    incomingFiles = parsed.files
  } catch (err) {
    return res.status(400).json({ error: 'Invalid request payload' })
  }

  // Honeypot guard
  if (fields.company) {
    return res.status(200).json({ success: true, message: 'Sent successfully' })
  }

  // Require at least minimal contact fields or uploaded specification so empty probes don't trigger 200 leads
  const hasName = String(fields.name || '').trim().length >= 2
  const hasPhoneOrEmail =
    String(fields.phone || '').replace(/\D/g, '').length >= 7 ||
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(fields.email || '').trim())
  if (!hasName && !hasPhoneOrEmail && incomingFiles.length === 0) {
    return res.status(400).json({ error: 'Missing required contact fields' })
  }

  let storedFiles = []
  try {
    storedFiles = await validateAndStoreFiles(incomingFiles)
  } catch (err) {
    return res.status(err.statusCode || 400).json({ error: err.message })
  }

  const cleanLang = fields.lang ? String(fields.lang).toUpperCase() : '—'
  const isSpec = fields.source || fields.category || fields.manufacturer || storedFiles.length > 0

  const lines = [
    isSpec
      ? 'Новая заявка с комплектации / спецификации The Wall Building 📐'
      : 'Новая заявка с сайта The Wall Building 🏢',
    '',
    `🌐 Язык: ${cleanLang}`,
    fields.source ? `📌 Источник: ${fields.source}` : null,
    fields.pageUrl ? `🔗 Страница: ${fields.pageUrl}` : null,
    fields.category ? `📂 Категория: ${fields.category}` : null,
    fields.manufacturer ? `🏭 Производитель: ${fields.manufacturer}` : null,
    `👤 Имя: ${fields.name || 'Не указано'}`,
    `📞 Телефон: ${fields.phone || 'Не указано'}`,
    fields.email ? `✉️ Email: ${fields.email}` : null,
    fields.location ? `📍 Локация объекта: ${fields.location}` : null,
    fields.type ? `🎯 Тип проекта: ${fields.type}` : null,
    storedFiles.length > 0
      ? `📎 Файлы (${storedFiles.length}):\n${storedFiles.map((f) => `  • ${f.originalName} (${formatBytes(f.size)})`).join('\n')}`
      : null,
    `💬 Сообщение:\n${fields.message || fields.comment || 'Нет сообщения'}`,
  ].filter((item) => item !== null)

  const text = lines.join('\n')

  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID
  const isLocalVerifiedTest = process.env.LOCAL_SPEC_DRY_RUN === 'true' && process.env.NODE_ENV !== 'production'

  if (!token || !chatId) {
    if (isLocalVerifiedTest) {
      return res.status(200).json({
        success: true,
        mode: 'local-verified',
        filesStored: storedFiles.map((f) => ({ id: f.id, name: f.originalName, size: f.size })),
      })
    }
    console.error('Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID')
    return res.status(500).json({ error: 'Server configuration error' })
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text,
      }),
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error('Telegram API Error:', errorData)
      throw new Error(`Telegram API Error: ${response.status}`)
    }

    for (const file of storedFiles) {
      const tgForm = new FormData()
      tgForm.append('chat_id', chatId)
      tgForm.append('caption', `📎 ${file.originalName} (${fields.name || 'Клиент'} · ${fields.phone || '—'})`)
      tgForm.append('document', new Blob([file.buffer], { type: file.mime }), file.originalName)

      const docRes = await fetch(`https://api.telegram.org/bot${token}/sendDocument`, {
        method: 'POST',
        body: tgForm,
      })
      if (!docRes.ok) {
        const docErr = await docRes.text()
        console.error('Telegram sendDocument Error:', docErr)
      }
    }

    return res.status(200).json({
      success: true,
      message: 'Sent successfully',
      filesCount: storedFiles.length,
    })
  } catch (error) {
    console.error('Error sending to Telegram:', error)
    return res.status(500).json({ error: 'Failed to send message to Telegram' })
  }
}

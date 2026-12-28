/**
 * Scalable Incremental 2K Responsive Image Pipeline (AVIF primary + WebP fallback).
 * Designed for 1,000 -> 10,000+ project & brand assets without re-encoding unchanged files.
 *
 * Guarantees:
 * - Preserves all original master files in /public/img untouched (never overwrites originals).
 * - Tracks SHA-256 content hashes in .image-opt-cache.json to skip already-optimized images.
 * - Never upscales smaller source images; adapts breakpoints to natural source width.
 * - Enforces format budgets and outputs src/data/imageMeta.json for <Img> responsive srcsets.
 *
 * Usage:
 *   node scripts/optimize-images.mjs           # incremental run (skips unchanged originals)
 *   node scripts/optimize-images.mjs --force   # rebuild all variants
 */
import crypto from 'node:crypto'
import fs from 'node:fs'
import { mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const ROOT_IMG_DIR = path.join(ROOT, 'public/img')
const META_FILE = path.join(ROOT, 'src/data/imageMeta.json')
const CACHE_FILE = path.join(ROOT, '.image-opt-cache.json')
const FORCE = process.argv.includes('--force')

// Derived variant pattern matching so variants are never re-treated as source masters.
const GENERATED_VARIANT_RE = /-(?:320|400|420|480|640|768|800|828|840|900|960|1024|1125|1200|1440|1500|1536|1600|1920|2000|2048|2560)(?:-v\d+)?\.(avif|webp|jpe?g|png)$/i
const SKIP_FILES = new Set([
  'og-thewallbuilding-dubai.jpg',
  'brand-emblem.svg',
  'header-logo.svg',
  'hero-palm-villa-v1.jpg', // already has curated -1200/1440/1920/2000-v1.* variants
])

const STANDARD_WIDTHS = [640, 1024, 1600, 2000]
const SERVICE_CARD_PRESET = { widths: [320, 480, 640, 768, 800, 960, 1200, 1600], avifQ: 58, webpQ: 78 }
const PROCUREMENT_CATEGORY_PRESET = {
  widths: [480, 768, 1024, 1536],
  avifQ: 68,
  webpQ: 85,
  effort: 6,
  budgetByWidth: { 480: 60, 768: 110, 1024: 180, 1536: 350 },
}
const BRAND_CARD_PRESET = {
  widths: [400, 640, 800, 1200],
  avifQ: 60,
  webpQ: 82,
  effort: 5,
}
const BRAND_DESKTOP_PRESET = {
  widths: [1024, 1600, 2000, 2560],
  avifQ: 60,
  webpQ: 82,
  effort: 5,
}
const BRAND_MOBILE_PRESET = {
  widths: [480, 768, 1200],
  avifQ: 62,
  webpQ: 82,
  effort: 5,
}
const CUSTOM_PRESETS = {
  '/img/hero-palm-villa-mobile-9x16-v2.jpg': { widths: [480, 768, 1125], avifQ: 64, webpQ: 82 },
  '/img/hero-palm-villa-tablet-3x4-v2.jpg': { widths: [900, 1200, 1500], avifQ: 66, webpQ: 82 },
  '/img/dubai-skyline-v1.webp': { widths: [420, 840], avifQ: 76, webpQ: 90, keepAlpha: true },
  '/img/service-engineering-v1.jpg': SERVICE_CARD_PRESET,
  '/img/service-furniture-v1.jpg': SERVICE_CARD_PRESET,
  '/img/service-interior-design-v1.jpg': SERVICE_CARD_PRESET,
  '/img/service-procurement-v1.jpg': SERVICE_CARD_PRESET,
  '/img/service-project-management-v1.jpg': SERVICE_CARD_PRESET,
  '/img/service-supervision-v1.jpg': SERVICE_CARD_PRESET,
  '/img/service-turnkey-construction-v1.jpg': SERVICE_CARD_PRESET,
}

const BUDGETS_KB = {
  mobile: 200,  // <= 640w
  tablet: 300,  // <= 1200w
  desktop: 500, // > 1200w
}

async function walkImages(dir, base = ROOT_IMG_DIR, acc = []) {
  const entries = await readdir(dir, { withFileTypes: true })
  for (const entry of entries) {
    const abs = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      await walkImages(abs, base, acc)
      continue
    }
    const relFromImg = path.relative(base, abs).split(path.sep).join('/')
    const webPath = `/img/${relFromImg}`
    if (!/\.(jpe?g|png|webp)$/i.test(entry.name)) continue
    // Allow explicit .webp source like dubai-skyline-v1.webp when in CUSTOM_PRESETS
    const isBrandAssetMaster = /^\/img\/brands\/[^/]+\/(?:card|hero-desktop|hero-mobile)\.webp$/i.test(webPath)
    if (/\.webp$/i.test(entry.name) && !CUSTOM_PRESETS[webPath] && !isBrandAssetMaster) continue
    if (SKIP_FILES.has(entry.name)) continue
    if (!CUSTOM_PRESETS[webPath] && GENERATED_VARIANT_RE.test(entry.name)) continue
    acc.push({ abs, relFromImg, webPath })
  }
  return acc
}

function sha256File(filePath) {
  return new Promise((resolve, reject) => {
    const hash = crypto.createHash('sha256')
    const stream = fs.createReadStream(filePath)
    stream.on('data', (chunk) => hash.update(chunk))
    stream.on('end', () => resolve(hash.digest('hex')))
    stream.on('error', reject)
  })
}

async function runPool(items, concurrency, worker) {
  const queue = [...items]
  await Promise.all(
    Array.from({ length: Math.min(concurrency, items.length || 1) }, async () => {
      while (queue.length) {
        const item = queue.shift()
        if (item) await worker(item)
      }
    }),
  )
}

async function main() {
  let prevCache = {}
  if (!FORCE && fs.existsSync(CACHE_FILE)) {
    try {
      prevCache = JSON.parse(await readFile(CACHE_FILE, 'utf-8'))
    } catch {
      prevCache = {}
    }
  }

  let prevMeta = {}
  if (fs.existsSync(META_FILE)) {
    try {
      prevMeta = JSON.parse(await readFile(META_FILE, 'utf-8'))
    } catch {
      prevMeta = {}
    }
  }

  const sources = await walkImages(ROOT_IMG_DIR)
  const nextCache = {}
  const nextMeta = {}
  const warnings = []
  let encodedCount = 0
  let skippedCount = 0

  await runPool(sources, 4, async ({ abs, relFromImg, webPath }) => {
    const isProcurementCategory = webPath.startsWith('/img/procurement/categories/')
    const brandPreset = /^\/img\/brands\/[^/]+\/card\.webp$/i.test(webPath)
      ? BRAND_CARD_PRESET
      : /^\/img\/brands\/[^/]+\/hero-desktop\.webp$/i.test(webPath)
        ? BRAND_DESKTOP_PRESET
        : /^\/img\/brands\/[^/]+\/hero-mobile\.webp$/i.test(webPath)
          ? BRAND_MOBILE_PRESET
          : null
    const preset =
      CUSTOM_PRESETS[webPath] ||
      brandPreset ||
      (isProcurementCategory
        ? PROCUREMENT_CATEGORY_PRESET
        : { widths: STANDARD_WIDTHS, avifQ: 54, webpQ: 76 })
    const st = await stat(abs)
    const hash = await sha256File(abs)
    const cacheKey = `${hash}|${preset.widths.join(',')}|${preset.avifQ}|${preset.webpQ}`
    const cached = prevCache[webPath]
    const existingMeta = prevMeta[webPath]

    const variantsExist =
      existingMeta &&
      [...(existingMeta.avif || []), ...(existingMeta.webp || [])].every((entry) => {
        const relOut = entry.split(/\s+/)[0].replace(/^\/img\//, '')
        return fs.existsSync(path.join(ROOT_IMG_DIR, relOut))
      })

    if (!FORCE && cached && cached.key === cacheKey && variantsExist) {
      nextCache[webPath] = cached
      nextMeta[webPath] = existingMeta
      skippedCount += 1
      return
    }

    const img = sharp(abs).rotate()
    const m = await img.metadata()
    const parsed = path.parse(abs)
    const outDir = parsed.dir
    await mkdir(outDir, { recursive: true })

    const avif = []
    const webp = []
    const avifOpts = { quality: preset.avifQ, effort: preset.effort || 5 }
    const webpOpts = {
      quality: preset.webpQ,
      alphaQuality: preset.keepAlpha ? 100 : undefined,
      nearLossless: preset.keepAlpha ? true : false,
    }

    const targetWidths = preset.widths.filter((w) => !m.width || w <= m.width)
    if (m.width && targetWidths.length === 0 && m.width >= 320) {
      targetWidths.push(m.width)
    }

    for (const w of targetWidths) {
      const avifName = `${parsed.name}-${w}.avif`
      const webpName = `${parsed.name}-${w}.webp`
      const avifOut = path.join(outDir, avifName)
      const webpOut = path.join(outDir, webpName)

      const pipelineBase = sharp(abs).rotate().toColorspace('srgb').resize({ width: w, withoutEnlargement: true })
      await pipelineBase.clone().avif(avifOpts).toFile(avifOut)
      await pipelineBase.clone().webp(webpOpts).toFile(webpOut)

      const relSub = path.dirname(relFromImg)
      const prefix = relSub === '.' ? '/img' : `/img/${relSub}`
      avif.push(`${prefix}/${avifName} ${w}w`)
      webp.push(`${prefix}/${webpName} ${w}w`)

      const avifSizeKB = (await stat(avifOut)).size / 1024
      const budget =
        preset.budgetByWidth?.[w] ||
        (w <= 640 ? BUDGETS_KB.mobile : w <= 1200 ? BUDGETS_KB.tablet : BUDGETS_KB.desktop)
      if (avifSizeKB > budget) {
        warnings.push(`${prefix}/${avifName}: ${avifSizeKB.toFixed(1)}KB > ${budget}KB budget`)
      }
    }

    nextMeta[webPath] = { w: m.width, h: m.height, webp, avif }
    nextCache[webPath] = { key: cacheKey, size: st.size, mtimeMs: st.mtimeMs }
    encodedCount += 1
  })

  // Preserve custom curated entries (e.g. hero-palm-villa-v1.jpg) if untouched
  if (fs.existsSync(path.join(ROOT_IMG_DIR, 'hero-palm-villa-v1.jpg'))) {
    nextMeta['/img/hero-palm-villa-v1.jpg'] = {
      w: 2000,
      h: 1125,
      webp: [
        '/img/hero-palm-villa-1200-v1.webp 1200w',
        '/img/hero-palm-villa-1440-v1.webp 1440w',
        '/img/hero-palm-villa-1920-v1.webp 1920w',
        '/img/hero-palm-villa-2000-v1.webp 2000w',
      ],
      avif: [
        '/img/hero-palm-villa-1200-v1.avif 1200w',
        '/img/hero-palm-villa-1440-v1.avif 1440w',
        '/img/hero-palm-villa-1920-v1.avif 1920w',
        '/img/hero-palm-villa-2000-v1.avif 2000w',
      ],
    }
  }

  // Sort keys deterministically for clean git diffs
  const sortedMeta = Object.fromEntries(
    Object.keys(nextMeta)
      .sort()
      .map((k) => [k, nextMeta[k]]),
  )

  await writeFile(META_FILE, JSON.stringify(sortedMeta))
  await writeFile(CACHE_FILE, JSON.stringify(nextCache, null, 2))
  console.log(
    `Image pipeline complete: ${sources.length} sources scanned | encoded=${encodedCount} | skipped(cached)=${skippedCount} | manifest=${Object.keys(sortedMeta).length}`,
  )
  if (warnings.length) {
    console.warn('Size budget notes:\n  - ' + warnings.join('\n  - '))
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})

import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  OG_LOCALES,
  SITE_URL,
  buildHreflangAlternates,
  buildLocalePath,
  extractLocaleRoute,
  normalizeI18nLang,
  toHtmlLangAttr,
} from '../lib/locale'

const SITE = SITE_URL
const DEFAULT_OG = `${SITE}/img/og-thewallbuilding-dubai.jpg`

const ROOT_HOME_TITLE = 'The Wall Building — Turnkey Villa Construction & Design in Dubai'
const ROOT_HOME_DESC = 'Turnkey construction, renovation, architectural fit-out and bespoke interiors for luxury villas and residences in Dubai & Europe.'

const DEFAULT_TITLES = {
  en: 'The Wall Building — Luxury Construction & Renovation in Dubai',
  uk: 'The Wall Building — Преміальне будівництво та дизайн інтерʼєрів у Дубаї',
  ru: 'The Wall Building — Премиальное строительство и ремонт в Дубае',
  ar: 'The Wall Building — مقاولات وبناء وتأثيث الفلل في دبي',
  de: 'The Wall Building — Luxus-Villenbau & Innenausbau in Dubai',
  fr: 'The Wall Building — Construction de villas de luxe & agencement à Dubaï',
  nl: 'The Wall Building — Luxe villabouw & interieurafbouw in Dubai',
  zh: 'The Wall Building — 迪拜高端别墅建造、精装与室内设计',
  tr: 'The Wall Building — Dubai Lüks Villa İnşaatı ve İç Mimari',
}

const DEFAULT_DESCRIPTIONS = {
  en: 'Turnkey villa construction, renovation, luxury interior fit-out & FF&E procurement in Dubai & Europe.',
  uk: 'Будівництво й ремонт вілл, дизайн інтерʼєру та комплектація під ключ у Дубаї та Європі — фіксований кошторис і гарантія 5 років.',
  ru: 'Строительство и ремонт вилл, дизайн интерьера и комплектация объектов под ключ в Дубае и Европе — фиксированная смета и гарантия 5 лет.',
  ar: 'شركة مقاولات وتصميم داخلي وتأثيث متكامل للفلل والشقق الفاخرة في دبي وأوروبا — إشراف هندسي وميزانية ثابتة وضمان 5 سنوات.',
  de: 'Schlüsselfertiger Villenbau, Renovierung, luxuriöser Innenausbau & FF&E-Beschaffung in Dubai & Europa — Festpreis und 5 Jahre Garantie.',
  fr: 'Construction clé en main de villas, rénovation, agencement intérieur sur mesure & approvisionnement FF&E à Dubaï et en Europe — devis fixe et garantie 5 ans.',
  nl: 'Sleutelklare villabouw, renovatie, hoogwaardig interieur & FF&E-inkoop in Dubai en Europa — vaste begroting en 5 jaar garantie.',
  zh: '迪拜与欧洲高端别墅总包施工、奢华精装改造及全球建材家居FF&E一体化采购——固定报价与5年工程质保。',
  tr: 'Dubai ve Avrupa’da anahtar teslim villa inşaatı, renovasyon, lüks iç mekan uygulaması ve FF&E tedariki — sabit bütçe ve 5 yıl garanti.',
}

const HOME_LABELS = {
  en: 'Home',
  uk: 'Головна',
  ru: 'Главная',
  ar: 'الرئيسية',
  de: 'Startseite',
  fr: 'Accueil',
  nl: 'Home',
  zh: '首页',
  tr: 'Ana Sayfa',
}

/**
 * Per-page SEO: title, description, canonical, reciprocal 9-lang hreflang alternates,
 * Open Graph, Twitter Card, BreadcrumbList & structured Schema.org JSON-LD.
 */
export default function Seo({
  title,
  description,
  path = '',
  image = DEFAULT_OG,
  locale,
  htmlLang,
  dir,
  alternates,
  robots,
  canonical = true,
  crumbs,
  jsonLd,
}) {
  const { i18n } = useTranslation()
  const location = useLocation()

  const activeLang = normalizeI18nLang(htmlLang || i18n.language)
  const effectiveDir = dir || (activeLang === 'ar' ? 'rtl' : 'ltr')
  const ogLocale = locale || OG_LOCALES[activeLang] || 'en_AE'

  const routeInfo = extractLocaleRoute(location.pathname)
  const explicitInfo = path ? extractLocaleRoute(path) : null

  const canonicalPath = (() => {
    if (explicitInfo?.isPrefixed) {
      return explicitInfo.prefix === 'en' && explicitInfo.basePath === '/'
        ? '/'
        : buildLocalePath(explicitInfo.basePath, explicitInfo.prefix)
    }
    if (routeInfo.isPrefixed) {
      const base = explicitInfo?.basePath || routeInfo.basePath
      return routeInfo.prefix === 'en' && base === '/'
        ? '/'
        : buildLocalePath(base, routeInfo.prefix)
    }
    const raw = explicitInfo?.basePath || routeInfo.basePath || '/'
    // Legacy unprefixed subpages consolidate cleanly onto /en/... rather than creating duplicate canonicals.
    return raw === '/' ? '/' : buildLocalePath(raw, 'en')
  })()

  const basePathForAlternates = explicitInfo?.basePath || routeInfo.basePath || '/'
  const isLegacyUnprefixedSubpage = !routeInfo.isPrefixed && !explicitInfo?.isPrefixed && canonicalPath !== '/'
  const isDuplicateEnHome = routeInfo.isPrefixed && routeInfo.prefix === 'en' && basePathForAlternates === '/'
  const shouldNoIndex = isLegacyUnprefixedSubpage || isDuplicateEnHome
  const metaRobots = robots || (shouldNoIndex ? 'noindex, follow' : '')
  const gscVerification = (import.meta.env.VITE_GSC_VERIFICATION || '').trim()
  const resolvedAlternates =
    alternates === false
      ? []
      : Array.isArray(alternates)
        ? alternates
        : buildHreflangAlternates(basePathForAlternates)

  // Keep root English home (and /en/ mirror) synchronized with unified Global/Dubai title & description.
  const isCanonicalRootHome = canonicalPath === '/'
  const fullTitle = title
    ? title.includes('The Wall Building')
      ? title
      : `${title} — The Wall Building`
    : isCanonicalRootHome
      ? ROOT_HOME_TITLE
      : DEFAULT_TITLES[activeLang] || DEFAULT_TITLES.en

  const desc = description || (isCanonicalRootHome ? ROOT_HOME_DESC : DEFAULT_DESCRIPTIONS[activeLang] || DEFAULT_DESCRIPTIONS.en)
  const url = canonicalPath === '/' || canonicalPath === '' ? `${SITE}/` : `${SITE}${canonicalPath}`
  const img = image && image.startsWith('http') ? image : `${SITE}${image || '/img/og-thewallbuilding-dubai.jpg'}`

  const schemas = Array.isArray(jsonLd) ? [...jsonLd] : jsonLd ? [jsonLd] : []
  const hasBreadcrumbSchema = schemas.some(
    (s) =>
      s?.['@type'] === 'BreadcrumbList' ||
      (Array.isArray(s?.['@graph']) && s['@graph'].some((node) => node?.['@type'] === 'BreadcrumbList')),
  )

  if (!hasBreadcrumbSchema && Array.isArray(crumbs) && crumbs.length > 0) {
    const homeHref = routeInfo.isPrefixed && routeInfo.prefix !== 'en' ? buildLocalePath('/', routeInfo.prefix) : '/'
    const listItems = [
      {
        '@type': 'ListItem',
        position: 1,
        name: HOME_LABELS[activeLang] || HOME_LABELS.en,
        item: `${SITE}${homeHref}`,
      },
      ...crumbs.map((crumb, idx) => {
        const itemHref = crumb.to
          ? buildLocalePath(crumb.to, routeInfo.prefix)
          : canonicalPath
        return {
          '@type': 'ListItem',
          position: idx + 2,
          name: crumb.label,
          item: `${SITE}${itemHref === '/' ? '/' : itemHref}`,
        }
      }),
    ]
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: listItems,
    })
  }

  return (
    <Helmet htmlAttributes={{ lang: toHtmlLangAttr(activeLang), dir: effectiveDir }}>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      {gscVerification && canonical && <meta name="google-site-verification" content={gscVerification} />}
      {metaRobots && <meta name="robots" content={metaRobots} />}
      {canonical && <link rel="canonical" href={url} />}
      {resolvedAlternates.map((alt) => (
        <link
          key={alt.hreflang}
          rel="alternate"
          hrefLang={alt.hreflang}
          href={alt.href.startsWith('http') ? alt.href : `${SITE}${alt.href}`}
        />
      ))}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="The Wall Building" />
      <meta property="og:locale" content={ogLocale} />
      {canonical && <meta property="og:url" content={url} />}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:image" content={img} />
      {img === DEFAULT_OG && <meta property="og:image:width" content="1200" />}
      {img === DEFAULT_OG && <meta property="og:image:height" content="630" />}
      {img === DEFAULT_OG && <meta property="og:image:type" content="image/jpeg" />}
      <meta property="og:image:alt" content={fullTitle} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={img} />
      {schemas.map((schema, idx) => (
        <script key={idx} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  )
}

export const orgJsonLdNode = {
  '@type': ['Organization', 'GeneralContractor', 'LocalBusiness'],
  name: 'THE WALL BUILDING',
  url: SITE,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE}/android-chrome-512x512.png`,
    width: 512,
    height: 512,
  },
  image: {
    '@type': 'ImageObject',
    url: DEFAULT_OG,
    width: 1200,
    height: 630,
  },
  telephone: '+971585346063',
  email: 'info@thewallbuilding.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Office 3303, I-Rise Tower, Barsha Heights',
    addressLocality: 'Dubai',
    addressRegion: 'Dubai',
    addressCountry: 'AE',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 25.09691,
    longitude: 55.18068,
  },
  hasMap: 'https://www.google.com/maps/search/?api=1&query=I-Rise+Tower,+Barsha+Heights,+Dubai,+UAE',
  areaServed: ['AE', 'ES', 'CH', 'CZ', 'PL'],
  sameAs: ['https://t.me/The_Wall_Building'],
}

export const orgJsonLd = {
  '@context': 'https://schema.org',
  ...orgJsonLdNode,
}

import { Helmet } from 'react-helmet-async'

const SITE = 'https://thewallbuilding.com'
const DEFAULT_TITLE = 'The Wall Building — Luxury Construction & Renovation in Dubai'
const DEFAULT_DESCRIPTION =
  'Premium villa construction, renovation and bespoke interiors. From concept to turnkey delivery.'
const DEFAULT_OG = `${SITE}/img/og-thewallbuilding-dubai.jpg`

/**
 * Per-page SEO: title, description, canonical, Open Graph + optional JSON-LD.
 */
export default function Seo({ title, description, path = '', image = DEFAULT_OG, jsonLd }) {
  const fullTitle = title ? `${title} — The Wall Building` : DEFAULT_TITLE
  const desc = description || DEFAULT_DESCRIPTION
  const url = path === '/' || path === '' ? `${SITE}/` : `${SITE}${path}`
  const img = image && image.startsWith('http') ? image : `${SITE}${image || '/img/og-thewallbuilding-dubai.jpg'}`
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="The Wall Building" />
      <meta property="og:locale" content="en_AE" />
      <meta property="og:url" content={url} />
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
      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  )
}

export const orgJsonLdNode = {
  '@type': ['GeneralContractor', 'LocalBusiness'],
  name: 'THE WALL BUILDING',
  url: SITE,
  telephone: '+971585320771',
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

import { Helmet } from 'react-helmet-async'

const SITE = 'https://thewallbuilding.com'
const DEFAULT_OG =
  'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80'

/**
 * Per-page SEO: title, description, canonical, Open Graph + optional JSON-LD.
 */
export default function Seo({ title, description, path = '', image = DEFAULT_OG, jsonLd }) {
  const fullTitle = title ? `${title} — The Wall Building` : 'The Wall Building — будівництво та інтерʼєри під ключ'
  const url = `${SITE}${path}`
  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta name="twitter:title" content={fullTitle} />
      {description && <meta name="twitter:description" content={description} />}
      <meta name="twitter:image" content={image} />
      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  )
}

export const orgJsonLd = {
  '@context': 'https://schema.org',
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
  areaServed: ['AE', 'ES'],
  sameAs: ['https://t.me/The_Wall_Building', 'https://www.tiktok.com/@thewallbuilding'],
}

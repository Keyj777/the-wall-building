/**
 * Localized FAQ data (12 items) with structured paragraphs, internal links,
 * international service geography block, and matching Schema.org FAQPage JSON-LD builder.
 *
 * Paragraph segment format:
 *   string | { text: string, to?: string, href?: string }
 */

import { normalizeI18nLang, toHtmlLangAttr } from '../lib/locale.js'
import { localize } from '../lib/localize.js'

export const faq = [
  {
    id: 'cost',
    q: { _k: "core.faq.faq[0].q", en: "How much does turnkey construction or renovation cost?" },
    paragraphs: { _k: "core.faq.faq[0].paragraphs", en: [["The cost depends on the property area, architectural complexity, selected materials, and finish level. We prepare an individual, itemised estimate tailored to your requirements and budget."],["For a preliminary cost estimate, you can use our ",{"text":"online calculator","to":"/estimate"},"."]] },
  },
  {
    id: 'services',
    q: { _k: "core.faq.faq[1].q", en: "What services do you provide?" },
    paragraphs: { _k: "core.faq.faq[1].paragraphs", en: [["We deliver ",{"text":"full-cycle projects","to":"/services"}," — from architectural concept and ",{"text":"interior design","to":"/services/interior-design"}," to ",{"text":"construction and renovation","to":"/services/turnkey-construction"},", ",{"text":"engineering works","to":"/services/engineering"},", ",{"text":"furniture fit-out","to":"/services/furniture"},", and final project handover."]] },
  },
  {
    id: 'single-service',
    q: { _k: "core.faq.faq[2].q", en: "Can I order a single service?" },
    paragraphs: { _k: "core.faq.faq[2].paragraphs", en: [["Yes. You can commission full turnkey delivery or choose individual services — including architectural planning, interior design, renovation, furnishing, and construction project management."]] },
  },
  {
    id: 'geography',
    q: { _k: "core.faq.faq[3].q", en: "Do you work outside Dubai?" },
    paragraphs: { _k: "core.faq.faq[3].paragraphs", en: [["Yes. THE WALL BUILDING delivers projects across the United Arab Emirates and Europe. We work with residential and commercial properties — including apartments, villas, penthouses, country residences, and commercial spaces."]] },
    geography: {
      heading: { _k: "core.faq.faq[3].geography.heading", en: "Our geography" },
      countries: [
        {
          code: 'ae',
          name: { _k: "core.faq.faq[3].geography.countries[0].name", en: "United Arab Emirates" },
          cities: [
            { name: { _k: "core.faq.faq[3].geography.countries[0].cities[0].name", en: "Dubai" } },
            { name: { _k: "core.faq.faq[3].geography.countries[0].cities[1].name", en: "Abu Dhabi" } },
            { name: { _k: "core.faq.faq[3].geography.countries[0].cities[2].name", en: "Sharjah" } },
            { name: { _k: "core.faq.faq[3].geography.countries[0].cities[3].name", en: "Ras Al Khaimah" } },
            { name: { _k: "core.faq.faq[3].geography.countries[0].cities[4].name", en: "Ajman" } },
            { name: { _k: "core.faq.faq[3].geography.countries[0].cities[5].name", en: "Fujairah" } },
            { name: { _k: "core.faq.faq[3].geography.countries[0].cities[6].name", en: "Umm Al Quwain" } },
          ],
        },
        {
          code: 'es',
          name: { _k: "core.faq.faq[3].geography.countries[1].name", en: "Spain" },
          cities: [
            { name: { _k: "core.faq.faq[3].geography.countries[1].cities[0].name", en: "Marbella" }, districts: 'Golden Mile, Sierra Blanca, Nueva Andalucía, Puerto Banús' },
            { name: { _k: "core.faq.faq[3].geography.countries[1].cities[1].name", en: "Benahavís" }, districts: 'La Zagaleta, El Madroñal' },
            { name: { _k: "core.faq.faq[3].geography.countries[1].cities[2].name", en: "Estepona" }, districts: 'New Golden Mile' },
            { name: { _k: "core.faq.faq[3].geography.countries[1].cities[3].name", en: "Sotogrande" } },
            { name: { _k: "core.faq.faq[3].geography.countries[1].cities[4].name", en: "Málaga" } },
          ],
        },
        {
          code: 'ch',
          wide: true,
          name: { _k: "core.faq.faq[3].geography.countries[2].name", en: "Switzerland" },
          cities: [
            { name: { _k: "core.faq.faq[3].geography.countries[2].cities[0].name", en: "Zurich" }, districts: 'Zürichberg, Küsnacht, Zollikon' },
            { name: { _k: "core.faq.faq[3].geography.countries[2].cities[1].name", en: "Geneva" }, districts: 'Cologny, Vandœuvres, Collonge-Bellerive' },
            { name: { _k: "core.faq.faq[3].geography.countries[2].cities[2].name", en: "Lausanne" }, districts: 'Ouchy, Pully, Lutry' },
            { name: { _k: "core.faq.faq[3].geography.countries[2].cities[3].name", en: "Lugano" }, districts: 'Castagnola, Collina d’Oro, Paradiso' },
            { name: { _k: "core.faq.faq[3].geography.countries[2].cities[4].name", en: "Montreux" }, districts: 'Montreux, Clarens' },
            { name: { _k: "core.faq.faq[3].geography.countries[2].cities[5].name", en: "St. Moritz" }, districts: 'St. Moritz, Suvretta' },
            { name: { _k: "core.faq.faq[3].geography.countries[2].cities[6].name", en: "Gstaad" }, districts: 'Gstaad, Saanen' },
            { name: { _k: "core.faq.faq[3].geography.countries[2].cities[7].name", en: "Verbier" } },
            { name: { _k: "core.faq.faq[3].geography.countries[2].cities[8].name", en: "Zermatt" } },
            { name: { _k: "core.faq.faq[3].geography.countries[2].cities[9].name", en: "Lucerne" }, districts: 'Meggen, Weggis' },
          ],
        },
        {
          code: 'cz',
          name: { _k: "core.faq.faq[3].geography.countries[3].name", en: "Czech Republic" },
          cities: [
            { name: { _k: "core.faq.faq[3].geography.countries[3].cities[0].name", en: "Prague" } },
          ],
        },
        {
          code: 'pl',
          name: { _k: "core.faq.faq[3].geography.countries[4].name", en: "Poland" },
          cities: [
            { name: { _k: "core.faq.faq[3].geography.countries[4].cities[0].name", en: "Warsaw" } },
            { name: { _k: "core.faq.faq[3].geography.countries[4].cities[1].name", en: "Kraków" } },
            { name: { _k: "core.faq.faq[3].geography.countries[4].cities[2].name", en: "Wrocław" } },
            { name: { _k: "core.faq.faq[3].geography.countries[4].cities[3].name", en: "Gdańsk" } },
          ],
        },
      ],
      note: { _k: "core.faq.faq[3].geography.note", en: "Projects in other countries and cities are considered on an individual basis." },
    },
  },
  {
    id: 'timeline',
    q: { _k: "core.faq.faq[4].q", en: "How long does a project take to complete?" },
    paragraphs: { _k: "core.faq.faq[4].paragraphs", en: [["Timelines depend on the scale of the property, complexity of engineering solutions, required approvals, and material delivery lead times."],["Before work begins, we establish a detailed project schedule mapping out every key delivery stage."]] },
  },
  {
    id: 'warranty',
    q: { _k: "core.faq.faq[5].q", en: "Do you provide a warranty on completed works?" },
    paragraphs: { _k: "core.faq.faq[5].paragraphs", en: [["Yes. Warranty coverage, durations, and aftercare terms are specified in the contract depending on construction scope, equipment, and material specifications — see our ",{"text":"Guarantees & UAE compliance","to":"/guarantees"}," page for details."]] },
  },
  {
    id: 'remote',
    q: { _k: "core.faq.faq[6].q", en: "Can a project be managed remotely?" },
    paragraphs: { _k: "core.faq.faq[6].paragraphs", en: [["Yes. You can be located anywhere in the world."],["We coordinate remote approvals for design and technical decisions, provide regular photo and video reports, supervise on-site execution, and keep you updated throughout every stage."]] },
  },
  {
    id: 'ready-design',
    q: { _k: "core.faq.faq[7].q", en: "Do you work with existing design projects?" },
    paragraphs: { _k: "core.faq.faq[7].paragraphs", en: [["Yes. We execute projects prepared by external architects and interior designers."],["Before commencing site works, our specialists review the technical documentation, verify buildability, and propose budget and construction optimisations where beneficial."]] },
  },
  {
    id: 'permits',
    q: { _k: "core.faq.faq[8].q", en: "Do you assist with approvals and permits?" },
    paragraphs: { _k: "core.faq.faq[8].paragraphs", en: [["Yes. As part of our ",{"text":"Construction Management","to":"/services/project-management"}," scope, we coordinate technical drawings and NOC approvals across Dubai Municipality (DM), Trakhees, DDA, DEWA, Civil Defence, as well as master developers such as Emaar and Nakheel."],["The exact scope of permitting support is defined individually based on community regulations and authority jurisdiction."]] },
  },
  {
    id: 'procurement',
    q: { _k: "core.faq.faq[9].q", en: "Do you handle furniture sourcing and supply?" },
    paragraphs: { _k: "core.faq.faq[9].paragraphs", en: [["Yes. We deliver complete FF&E procurement — sourcing furniture, lighting, sanitaryware, architectural finishes, hardware, and interior decor."],["With direct access to European factories and suppliers, we arrange bespoke purchasing terms and preferred pricing via our ",{"text":"Procurement catalog","to":"/procurement"}," and ",{"text":"Brands & Factories","to":"/brands"},"."],["We oversee every step from product specification and approval to logistics, ",{"text":"custom furniture installation","to":"/services/furniture"},", and final styling."]] },
  },
  {
    id: 'budget',
    q: { _k: "core.faq.faq[10].q", en: "How is the project budget controlled?" },
    paragraphs: { _k: "core.faq.faq[10].paragraphs", en: [["Before project execution starts, we prepare an itemised budget broken down across all categories of work, materials, and equipment."],["Any additional scope or budget variations are agreed in advance with the client — ensuring complete financial transparency throughout delivery."]] },
  },
  {
    id: 'start',
    q: { _k: "core.faq.faq[11].q", en: "How do we get started?" },
    paragraphs: { _k: "core.faq.faq[11].paragraphs", en: [["Leave a ",{"text":"request on our website","to":"/contacts"}," or message us via ",{"text":"WhatsApp","href":"https://wa.me/971585320771"},"."],["We will discuss your project scope, property location, preferences, indicative budget, and timeline — then define the next steps and prepare a tailored proposal."]] },
  },
]

const paragraphsToText = (paragraphs = []) =>
  paragraphs
    .map((parts) => parts.map((part) => (typeof part === 'string' ? part : part.text)).join(''))
    .join(' ')

const itemToPlainAnswer = (resolved, lng) => {
  if (Array.isArray(resolved.paragraphs)) {
    const paragraphsText = paragraphsToText(resolved.paragraphs)
    if (!resolved.geography) return paragraphsText

    const geo = resolved.geography
    const heading = geo.heading || ''
    const countriesText = (geo.countries || [])
      .map((c) => {
        const countryName = c.name || ''
        const citiesText = (c.cities || [])
          .map((city) => {
            const cityName = city.name || ''
            return city.districts ? `${cityName} (${city.districts})` : cityName
          })
          .join(lng === 'ar' ? '، ' : ', ')
        return `${countryName}: ${citiesText}`
      })
      .join(lng === 'ar' ? '؛ ' : '; ')
    const note = geo.note || ''

    return `${paragraphsText} ${heading}: ${countriesText}. ${note}`
  }

  if (typeof resolved.a === 'string') return resolved.a
  return ''
}

/**
 * Generates Schema.org FAQPage node matching visible FAQ items for the given language.
 */
export const buildFaqPageNode = (lang, items = faq) => {
  const lng = normalizeI18nLang(lang)
  return {
    '@type': 'FAQPage',
    inLanguage: toHtmlLangAttr(lng),
    mainEntity: items.map((item) => {
      const resolved = localize(item, lng)
      return {
        '@type': 'Question',
        name: resolved.q || '',
        acceptedAnswer: {
          '@type': 'Answer',
          text: itemToPlainAnswer(resolved, lng),
        },
      }
    }),
  }
}

export const buildFaqJsonLd = (lang, items = faq) => ({
  '@context': 'https://schema.org',
  ...buildFaqPageNode(lang, items),
})

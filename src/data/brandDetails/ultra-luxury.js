// Detailed 4-language editorial data for Ultra Luxury published brands (Stage 1: Armani/Casa; Stage 3: Bentley Home..Rugiano)
import batchUl3a from './batches/ul-3a.js'
import batchUl3b from './batches/ul-3b.js'

const brandsMap = {
  'armani-casa': {
    id: 'brand-armani-casa',
    slug: 'armani-casa',
    code: '23',
    name: 'Armani/Casa',
    aliases: ['Armani/Casa', 'Armani Casa', 'Армани Каса', 'أرماني كازا'],
    publicationStatus: 'published',
    category: 'ultra-luxury',
    categories: ['ultra-luxury', 'premium-furniture'],
    founded: '2000',
    country: { _k: "brand.armani-casa.country", en: "Italy" },
    origin: { _k: "brand.armani-casa.origin", en: "Milan, Italy · Founded 2000" },
    leadTime: { _k: "brand.armani-casa.leadTime", en: "14–20 weeks Milanese couture finishing & white-glove Dubai delivery" },
    heroImage: '/img/brands/armani-casa/hero-desktop.webp',
    heroPosition: '50% 44%',
    heroMobileImage: '/img/brands/armani-casa/hero-mobile.webp',
    heroMobilePosition: '50% 44%',
    cardImage: '/img/brands/armani-casa/card.webp',
    cardPosition: '50% 55%',
    imageStatus: 'task004_verified',
    seo: { _k: "brand.armani-casa.seo", en: {"title":"Armani/Casa Couture Furniture & Total Living in Dubai | The Wall Building","description":"Specification, Milanese atelier procurement and turnkey fit-out of Armani/Casa lacquer cabinets, Logo Lamp icons and silk-upholstered seating in Dubai."} },
    heroTitle: { _k: "brand.armani-casa.heroTitle", en: "Armani/Casa — understated couture living & lacquer in Dubai" },
    heroText: { _k: "brand.armani-casa.heroText", en: "Curated total-living sourcing integrating Armani/Casa woven silk upholstery, metallic shagreen-effect lacquers, bronze accents and Logo Lamp editions seamlessly into Dubai residences." },
    history: {
      heading: { _k: "brand.armani-casa.history.heading", en: "Giorgio Armani’s “Total Living” poise since 2000" },
      lead: { _k: "brand.armani-casa.history.lead", en: "Launched in 2000 by Giorgio Armani, Armani/Casa translates Milanese couture proportions into calm residences combining greige palettes, Art-Deco silhouettes, luminous silks and rare veneers." },
      body: { _k: "brand.armani-casa.history.body", en: "Across luxury Dubai penthouses overlooking downtown towers and palm fronds, discerning owners choose Armani/Casa for quiet texture depth: multi-coat faux-shagreen lacquer chests, brushed bronze inlays and iridescent silk weaves. We control museum-grade climate crating and pair glazing UV films around direct desert sun exposure." },
    },
    collections: [
      {
        code: '01',
        name: { _k: "brand.armani-casa.collections[0].name", en: "New Icons & Atelier Lacquer Editions" },
        focus: { _k: "brand.armani-casa.collections[0].focus", en: "Signature Japanese-inspired lacquer chests & brushed brass trim" },
        description: { _k: "brand.armani-casa.collections[0].description", en: "Centerpiece cocktail cabinets and consoles framed in chamfered veneers, woven wire glass and warm brushed hardware." },
      },
      {
        code: '02',
        name: { _k: "brand.armani-casa.collections[1].name", en: "Logo Table & Architectural Lighting Icons" },
        focus: { _k: "brand.armani-casa.collections[1].focus", en: "Signature 1982 silhouette sculpted in metal & textured fabric/glass" },
        description: { _k: "brand.armani-casa.collections[1].description", en: "Sculptural ambient luminaires softening marble-and-oak villa corners effortlessly at dusk." },
      },
      {
        code: '03',
        name: { _k: "brand.armani-casa.collections[2].name", en: "Couture Upholstery & Dining Suites" },
        focus: { _k: "brand.armani-casa.collections[2].focus", en: "Iridescent Venetian textiles, tailored piping & warm timber dining" },
        description: { _k: "brand.armani-casa.collections[2].description", en: "Harmonious bedrooms featuring silk-framed screens, tailored seating islands and bookmatched dining surfaces." },
      },
    ],
    materialsAndTech: {
      heading: { _k: "brand.armani-casa.materialsAndTech.heading", en: "Couture Textiles, Lacquer Care & UV Control" },
      intro: { _k: "brand.armani-casa.materialsAndTech.intro", en: "Hand-rubbed glossy lacquers and woven silk coverings require continuous climate conditioning and glare mitigation." },
      specs: [
        {
          label: { _k: "brand.armani-casa.materialsAndTech.specs[0].label", en: "UV Protection Near Glazing" },
          value: { _k: "brand.armani-casa.materialsAndTech.specs[0].value", en: "Synchronize motorized UV-filtering solar sheers automatically when direct gulf sunlight hits glossy lacquer chests." },
        },
        {
          label: { _k: "brand.armani-casa.materialsAndTech.specs[1].label", en: "Climate-Stabilized Buffer Crating" },
          value: { _k: "brand.armani-casa.materialsAndTech.specs[1].value", en: "Keep wood veneers and high-gloss finishes sealed cleanly at 21–24°C away from renovation humidity spikes." },
        },
        {
          label: { _k: "brand.armani-casa.materialsAndTech.specs[2].label", en: "Silk & Nubuck Protective Finishes" },
          value: { _k: "brand.armani-casa.materialsAndTech.specs[2].value", en: "Provide villa housekeeping teams with fabric-safe suede & gloss surface care toolkits." },
        },
        {
          label: { _k: "brand.armani-casa.materialsAndTech.specs[3].label", en: "Integrated Cabinet LEDs (230V UAE Spec)" },
          value: { _k: "brand.armani-casa.materialsAndTech.specs[3].value", en: "Hidden floor/wall junction positioning directly behind sculptural cocktail cabinets cleanly removes exposed cords." },
        },
      ],
    },
    applications: {
      heading: { _k: "brand.armani-casa.applications.heading", en: "Couture estates & penthouses delivered" },
      intro: { _k: "brand.armani-casa.applications.intro", en: "Crafting hushed high-rise sanctuaries and collector formal salons seamlessly." },
      spaces: [
        {
          title: { _k: "brand.armani-casa.applications.spaces[0].title", en: "Formal Reception & Cocktail Salons" },
          text: { _k: "brand.armani-casa.applications.spaces[0].text", en: "Monumental lacquer bar chests flanked gracefully by low silk seating and Logo Lamps." },
        },
        {
          title: { _k: "brand.armani-casa.applications.spaces[1].title", en: "Executive Study & Collector Library" },
          text: { _k: "brand.armani-casa.applications.spaces[1].text", en: "Tailored saddle-trimmed writing desks and sculptural lounge chairs suited to private briefings." },
        },
        {
          title: { _k: "brand.armani-casa.applications.spaces[2].title", en: "Silk-Screened Master Bedroom Suites" },
          text: { _k: "brand.armani-casa.applications.spaces[2].text", en: "Woven room screens, upholstered platforms and bedside luminaires curated harmoniously across one color palette." },
        },
      ],
    },
    dubaiProcurement: {
      heading: { _k: "brand.armani-casa.dubaiProcurement.heading", en: "Milanese curation, freight & placement pipeline" },
      intro: { _k: "brand.armani-casa.dubaiProcurement.intro", en: "Seamless procurement from sample trunk approval through temperature-controlled air freight and art-handler placement." },
      inclusions: [
        { _k: "brand.armani-casa.dubaiProcurement.inclusions[0]", en: "Live sample box review (lacquer, shagreen & silk)" },
        { _k: "brand.armani-casa.dubaiProcurement.inclusions[1]", en: "High-rise tower elevator diagonal clearance check" },
        { _k: "brand.armani-casa.dubaiProcurement.inclusions[2]", en: "Insured white-glove Italian freight & UAE storage" },
        { _k: "brand.armani-casa.dubaiProcurement.inclusions[3]", en: "Art-handler unboxing, bar light tie-in & steaming" },
      ],
      steps: [
        {
          title: { _k: "brand.armani-casa.dubaiProcurement.steps[0].title", en: "Curation & Material Sample Review" },
          text: { _k: "brand.armani-casa.dubaiProcurement.steps[0].text", en: "Review couture metallic yarns cleanly alongside fixed marble slabs and timber wall finishes." },
        },
        {
          title: { _k: "brand.armani-casa.dubaiProcurement.steps[1].title", en: "Atelier Fabrication in Milan" },
          text: { _k: "brand.armani-casa.dubaiProcurement.steps[1].text", en: "Confirm 230V/50Hz certification on illuminated furniture pieces before European crating." },
        },
        {
          title: { _k: "brand.armani-casa.dubaiProcurement.steps[2].title", en: "Climate Transit & Arrival Inspection" },
          text: { _k: "brand.armani-casa.dubaiProcurement.steps[2].text", en: "Inspect lacquer panels upon UAE customs clearance cleanly inside conditioned storage bays." },
        },
        {
          title: { _k: "brand.armani-casa.dubaiProcurement.steps[3].title", en: "White-Glove Installation & Final Styling" },
          text: { _k: "brand.armani-casa.dubaiProcurement.steps[3].text", en: "Place cabinets plumb, balance architectural Logo Lamps neatly and leave the residence ready." },
        },
      ],
    },
    alternativeSlugs: ['fendi-casa', 'minotti', 'molteni-c'],
    relatedServices: ['procurement', 'interior-design', 'turnkey-construction'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { _k: "brand.armani-casa.faq[0].q", en: "Is The Wall Building an official Armani/Casa showroom or dealer?" },
        a: { _k: "brand.armani-casa.faq[0].a", en: "No. We do not claim official boutique or dealer status. As an independent full-cycle contractor, we specify authentic pieces to your project schedule, handle logistics and execute white-glove installation." },
      },
      {
        q: { _k: "brand.armani-casa.faq[1].q", en: "Can floor outlets power illuminated Armani/Casa bars cleanly with zero cords visible?" },
        a: { _k: "brand.armani-casa.faq[1].a", en: "Yes — our engineering team positions a flush floor box or concealed baseboard outlet cleanly inside the exact cabinet plinth footprint prior to stone tiling." },
      },
      {
        q: { _k: "brand.armani-casa.faq[2].q", en: "How are glossy lacquer surfaces protected inside climate-controlled Dubai villas?" },
        a: { _k: "brand.armani-casa.faq[2].a", en: "Inside stable 20–24°C AC living environments shielded from raw sun glare by sheer solar blinds, lacquer stability holds cleanly year after year." },
      },
    ],
  },
  ...batchUl3a,
  ...batchUl3b,
}

export default brandsMap

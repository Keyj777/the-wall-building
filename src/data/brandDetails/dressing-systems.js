// Detailed 4-language editorial data for Dressing Systems & Partitions published brands (Stage 1: Rimadesio; Stage 3: Lema..Pianca)
import batchDs3a from './batches/ds-3a.js'

const brandsMap = {
  rimadesio: {
    id: 'brand-rimadesio',
    slug: 'rimadesio',
    code: '24',
    name: 'Rimadesio',
    aliases: ['Rimadesio', 'Римадезио', 'Рімадезіо', 'ريماديسيو'],
    publicationStatus: 'published',
    category: 'dressing-systems',
    categories: ['dressing-systems', 'doors-partitions'],
    founded: '1956',
    country: { _k: "brand.rimadesio.country", en: "Italy" },
    origin: { _k: "brand.rimadesio.origin", en: "Desio (Brianza), Italy · Founded 1956" },
    leadTime: { _k: "brand.rimadesio.leadTime", en: "14–18 weeks millimeter-bespoke aluminum/glass crafting & fitting" },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: { _k: "brand.rimadesio.seo", en: {"title":"Rimadesio Glass Closets, Cover & Modulor Partitions in Dubai","description":"Structural ceiling framing, post-plaster laser survey and precision installation of Rimadesio Cover wardrobes, Zenit walk-ins and Velaria zero-threshold doors in Dubai."} },
    heroTitle: { _k: "brand.rimadesio.heroTitle", en: "Rimadesio — architectural glass wardrobes & partitions in Dubai" },
    heroText: { _k: "brand.rimadesio.heroText", en: "Seamless integration of ceiling-recessed Velaria gliding partitions, Cover wardrobe fronts and Modulor aluminum wall systems engineered around Dubai’s luxury villas." },
    history: {
      heading: { _k: "brand.rimadesio.history.heading", en: "Pure aluminum & architectural glass craft since 1956" },
      lead: { _k: "brand.rimadesio.history.lead", en: "Founded in 1956 as Rima Vetraria by Francesco Malberti and Luigi Riboldi, Rimadesio champions ultra-thin extruded aluminum and tempered glass across seamless residential division." },
      body: { _k: "brand.rimadesio.history.body", en: "Zero-threshold 3 m+ glass room dividers leave stone slab flooring completely uncut, shifting heavy suspension loads overhead into concealed ceiling tracks. Our engineers erect welded steel lintel framing strictly plumb within ±1.5 mm prior to plaster completion so doors glide featherlight." },
    },
    collections: [
      {
        code: '01',
        name: { _k: "brand.rimadesio.collections[0].name", en: "Cover & Cover Freestanding Wardrobes" },
        focus: { _k: "brand.rimadesio.collections[0].focus", en: "Hinged glass fronts anchored inside seamless structural uprights" },
        description: { _k: "brand.rimadesio.collections[0].description", en: "Concealed linear illumination etched along anodized structural verticals pairing smoke, fluted and lacquered glass options smoothly." },
      },
      {
        code: '02',
        name: { _k: "brand.rimadesio.collections[1].name", en: "Modulor Wall Panels & Zenit Walk-In" },
        focus: { _k: "brand.rimadesio.collections[1].focus", en: "Floor-to-ceiling pressure columns with adjustable hanging brackets" },
        description: { _k: "brand.rimadesio.collections[1].description", en: "Customizable architectural boiserie framing flush doors smoothly alongside open floor-to-ceiling Zenit closet towers." },
      },
      {
        code: '03',
        name: { _k: "brand.rimadesio.collections[2].name", en: "Velaria, Sail & Moon Architectural Doors" },
        focus: { _k: "brand.rimadesio.collections[2].focus", en: "Ceiling-recessed sliders & magnetic acoustic perimeter sealing" },
        description: { _k: "brand.rimadesio.collections[2].description", en: "Large-format bi-parting acoustic glass panes dividing kitchens, living lounges and offices gently with hidden pocket tracks." },
      },
    ],
    materialsAndTech: {
      heading: { _k: "brand.rimadesio.materialsAndTech.heading", en: "Zero-Threshold Structural Prep & Glass Specs" },
      intro: { _k: "brand.rimadesio.materialsAndTech.intro", en: "Overhead sliding hardware concentrates weight in the ceiling plenum while leaving floor surfaces uncut—requiring strict plumb alignment." },
      specs: [
        {
          label: { _k: "brand.rimadesio.materialsAndTech.specs[0].label", en: "Structural Overhead Lintel Precision" },
          value: { _k: "brand.rimadesio.materialsAndTech.specs[0].value", en: "Install steel I-beams or square tube spans braced straight into concrete slabs cleanly prior to plaster finishing." },
        },
        {
          label: { _k: "brand.rimadesio.materialsAndTech.specs[1].label", en: "Tempered & Laminated Fabric Glass" },
          value: { _k: "brand.rimadesio.materialsAndTech.specs[1].value", en: "Water-based low-emission lacquered glasses alongside metallic mesh-laminated safety panels built cleanly for families." },
        },
        {
          label: { _k: "brand.rimadesio.materialsAndTech.specs[2].label", en: "Concealed Vertical LED Wiring" },
          value: { _k: "brand.rimadesio.materialsAndTech.specs[2].value", en: "Hide dimmable vertical profile transformers inside upper crown plenums matching bedroom Lutron scenes." },
        },
        {
          label: { _k: "brand.rimadesio.materialsAndTech.specs[3].label", en: "Hydraulic Soft-Closing Brakes" },
          value: { _k: "brand.rimadesio.materialsAndTech.specs[3].value", en: "Damped carriage runners slow heavy full-height sliding doors smoothly over the last 8 cm cleanly." },
        },
      ],
    },
    applications: {
      heading: { _k: "brand.rimadesio.applications.heading", en: "Architectural zones defined by glass & aluminum" },
      intro: { _k: "brand.rimadesio.applications.intro", en: "Maintaining open daylight flow cleanly while isolating acoustic or culinary zones across luxury villas." },
      spaces: [
        {
          title: { _k: "brand.rimadesio.applications.spaces[0].title", en: "Show Kitchen-to-Dining Acoustic Dividers" },
          text: { _k: "brand.rimadesio.applications.spaces[0].text", en: "Pocket sliding doors retract cleanly into hollow wall cavities for open dinner gatherings or close cleanly when frying." },
        },
        {
          title: { _k: "brand.rimadesio.applications.spaces[1].title", en: "Museum-Lit Master Dressing Rooms (Cover)" },
          text: { _k: "brand.rimadesio.applications.spaces[1].text", en: "Reflected bronze vitrines shield couture wardrobes against coastal dust while highlighting interior textures calmly." },
        },
        {
          title: { _k: "brand.rimadesio.applications.spaces[2].title", en: "Flush Wall-Clad Passages (Modulor & Moon)" },
          text: { _k: "brand.rimadesio.applications.spaces[2].text", en: "Coordinated glazed wall cladding aligned flush around concealed aluminum jambs cleanly." },
        },
      ],
    },
    dubaiProcurement: {
      heading: { _k: "brand.rimadesio.dubaiProcurement.heading", en: "Structural lintel, survey & glass fitting workflow" },
      intro: { _k: "brand.rimadesio.dubaiProcurement.intro", en: "Achieving effortless gliding depends directly on ceiling lintel rigidity, plumb laser floor surveying and factory-trained fitting." },
      inclusions: [
        { _k: "brand.rimadesio.dubaiProcurement.inclusions[0]", en: "Structural overhead steel framing blueprint" },
        { _k: "brand.rimadesio.dubaiProcurement.inclusions[1]", en: "Post-floor laser dimensional sign-off" },
        { _k: "brand.rimadesio.dubaiProcurement.inclusions[2]", en: "A-frame glass shipping & UAE customs hold" },
        { _k: "brand.rimadesio.dubaiProcurement.inclusions[3]", en: "Hydraulic soft-close calibration & plumb setup" },
      ],
      steps: [
        {
          title: { _k: "brand.rimadesio.dubaiProcurement.steps[0].title", en: "Ceiling Lintel & Track Pocket Integration" },
          text: { _k: "brand.rimadesio.dubaiProcurement.steps[0].text", en: "Bolt structural steel header beams cleanly into ceiling soffits and embed flush ceiling profiles." },
        },
        {
          title: { _k: "brand.rimadesio.dubaiProcurement.steps[1].title", en: "Post-Floor Survey & Brianza Production" },
          text: { _k: "brand.rimadesio.dubaiProcurement.steps[1].text", en: "Capture height variations cleanly once finished flooring cures before Italian factory glazing cuts." },
        },
        {
          title: { _k: "brand.rimadesio.dubaiProcurement.steps[2].title", en: "Protected Glass Freight & UAE Clearance" },
          text: { _k: "brand.rimadesio.dubaiProcurement.steps[2].text", en: "Ship tall 3 m+ glass slabs upright inside climate crates, holding safely until house painters finish." },
        },
        {
          title: { _k: "brand.rimadesio.dubaiProcurement.steps[3].title", en: "Installation & Soft-Close Balancing" },
          text: { _k: "brand.rimadesio.dubaiProcurement.steps[3].text", en: "Hang doors plumb, verify uniform vertical sightlines and connect 24V closet profile dimmers cleanly." },
        },
      ],
    },
    alternativeSlugs: ['poliform', 'molteni-c', 'hafele'],
    relatedServices: ['procurement', 'interior-design', 'furniture'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { _k: "brand.rimadesio.faq[0].q", en: "Is The Wall Building an official Rimadesio showroom?" },
        a: { _k: "brand.rimadesio.faq[0].a", en: "No. We operate independently as a full-cycle construction, fit-out and procurement contractor without claiming official dealership status—managing structural rough-in, European import and precision installation." },
      },
      {
        q: { _k: "brand.rimadesio.faq[1].q", en: "Do Rimadesio Velaria sliding room dividers require floor tracks cut into marble?" },
        a: { _k: "brand.rimadesio.faq[1].a", en: "No cutting along your floor span cleanly—doors suspend completely from hidden ceiling rollers, using only one discreet floor guide pin tucked strictly inside the jamb edge out of sight." },
      },
      {
        q: { _k: "brand.rimadesio.faq[2].q", en: "What wall tolerances are required before measuring Cover or Velaria systems?" },
        a: { _k: "brand.rimadesio.faq[2].a", en: "Architectural aluminum framing performs best within strict ±1.5–2 mm plumb and floor flatness tolerances—verified directly by our technical supervision team prior to releasing production." },
      },
    ],
  },
  ...batchDs3a,
}

export default brandsMap

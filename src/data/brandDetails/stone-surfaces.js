// Detailed 4-language editorial data for Stone & Surfaces published brands (Stage 1: Cosentino..Antolini; Stage 3: Dekton..Technistone)
import batchSt3a from './batches/st-3a.js'
import batchSt3b from './batches/st-3b.js'

const brandsMap = {
  cosentino: {
    id: 'brand-cosentino',
    slug: 'cosentino',
    code: '21',
    name: 'Cosentino',
    aliases: ['Cosentino', 'Dekton', 'Silestone', 'Косентино', 'Дектон', 'كوسنتينو'],
    publicationStatus: 'published',
    category: 'stone-surfaces',
    categories: ['stone-surfaces'],
    founded: '1979',
    country: { _k: "brand.cosentino.country", en: "Spain" },
    origin: { _k: "brand.cosentino.origin", en: "Cantoria (Almería), Spain · Founded 1979" },
    leadTime: { _k: "brand.cosentino.leadTime", en: "4–8 weeks slab procurement, CNC fabrication & UAE installation" },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: { _k: "brand.cosentino.seo", en: {"title":"Cosentino Dekton & Silestone Stone Surfaces in Dubai | The Wall Building","description":"Architectural slab curation, 45° CNC mitre fabrication and installation of Cosentino Dekton & Silestone for kitchens, villas and outdoor facades in Dubai."} },
    heroTitle: { _k: "brand.cosentino.heroTitle", en: "Cosentino — Dekton & Silestone architectural surfaces in Dubai" },
    heroText: { _k: "brand.cosentino.heroText", en: "We handle slab batch locking, precision waterjet & 45° mitred fabrication and structural S2 installation of Cosentino Dekton and Silestone across Dubai kitchens, pools and facades." },
    history: {
      heading: { _k: "brand.cosentino.history.heading", en: "Architectural surface engineering from Spain since 1979" },
      lead: { _k: "brand.cosentino.history.lead", en: "Evolving from a 1979 family marble quarry enterprise in Almería into a global surface pioneer, Cosentino introduced hybrid mineral Silestone (1990) and carbon-neutral sintered Dekton (PST)." },
      body: { _k: "brand.cosentino.history.body", en: "Unlike resin-bound composites that yellow under harsh Gulf sunlight, zero-resin sintered Dekton stays 100% UV-stable outdoors around pool bars and sun-drenched terrace kitchens—paired indoors with smooth HybriQ+ Silestone bathroom vanities and monolithic waterfall island joins." },
    },
    collections: [
      {
        code: '01',
        name: { _k: "brand.cosentino.collections[0].name", en: "Dekton Sintered Ultracompact Slabs" },
        focus: { _k: "brand.cosentino.collections[0].focus", en: "Zero-resin UV immunity, zero porosity & extreme heat shock proof" },
        description: { _k: "brand.cosentino.collections[0].description", en: "Large 3200 × 1440 mm architectural slabs engineered seamlessly across countertops, ventilated facades and seamless indoor-to-pool transitions." },
      },
      {
        code: '02',
        name: { _k: "brand.cosentino.collections[1].name", en: "Silestone HybriQ+ Mineral Surfaces" },
        focus: { _k: "brand.cosentino.collections[1].focus", en: "Impact-resilient bathroom & kitchen countertops in suede & polished" },
        description: { _k: "brand.cosentino.collections[1].description", en: "Refined marble-veined interiors featuring velvety Suede textures and seamless integrated Integrity wash basins." },
      },
      {
        code: '03',
        name: { _k: "brand.cosentino.collections[2].name", en: "Sensa Stain-Protected Granite & Quartzite" },
        focus: { _k: "brand.cosentino.collections[2].focus", en: "Natural Brazilian granite & Taj Mahal quartzite pre-treated chemically" },
        description: { _k: "brand.cosentino.collections[2].description", en: "Authentic quarried quartzite slabs bonded chemically against oils and staining without altering raw stone patina." },
      },
    ],
    materialsAndTech: {
      heading: { _k: "brand.cosentino.materialsAndTech.heading", en: "CNC Waterjet Mitering, S2 Adhesives & UAE Expansion" },
      intro: { _k: "brand.cosentino.materialsAndTech.intro", en: "Sintered surfaces demand CNC internal radius fillets near cooktops and high-polymer S2 adhesives on exterior facades." },
      specs: [
        {
          label: { _k: "brand.cosentino.materialsAndTech.specs[0].label", en: "45° CNC Mitred Monolithic Waterfall Edges" },
          value: { _k: "brand.cosentino.materialsAndTech.specs[0].value", en: "Color-tinted structural resin creates crisp seamless stone slab islands with uninterrupted waterfall veining." },
        },
        {
          label: { _k: "brand.cosentino.materialsAndTech.specs[1].label", en: "Thermal-Stress Radius Cutouts" },
          value: { _k: "brand.cosentino.materialsAndTech.specs[1].value", en: "Machined R5–R8 curved internal corners eliminate stress concentrations cleanly around high-power induction rings." },
        },
        {
          label: { _k: "brand.cosentino.materialsAndTech.specs[2].label", en: "R11 Anti-Slip Pool Deck Finishes" },
          value: { _k: "brand.cosentino.materialsAndTech.specs[2].value", en: "Grip+ micro-textured finish stays barefoot safe across wet pool copings and shaded garden stairs." },
        },
        {
          label: { _k: "brand.cosentino.materialsAndTech.specs[3].label", en: "Exterior S2 Adhesive Spec" },
          value: { _k: "brand.cosentino.materialsAndTech.specs[3].value", en: "Full-bed buttering using compliant Mapei/Sika S2 flexible adhesives accommodates exterior thermal cycles." },
        },
      ],
    },
    applications: {
      heading: { _k: "brand.cosentino.applications.heading", en: "Residential applications across interior & outdoor zones" },
      intro: { _k: "brand.cosentino.applications.intro", en: "Extending uniform architectural stone patterns effortlessly from inside salons straight out onto poolside decks." },
      spaces: [
        {
          title: { _k: "brand.cosentino.applications.spaces[0].title", en: "Seamless Countertops & Backsplashes" },
          text: { _k: "brand.cosentino.applications.spaces[0].text", en: "Vein-matched kitchen waterfall islands paired effortlessly with full-height slab splashbacks." },
        },
        {
          title: { _k: "brand.cosentino.applications.spaces[1].title", en: "Al Fresco Villa BBQ & Poolside Counters" },
          text: { _k: "brand.cosentino.applications.spaces[1].text", en: "UV-proof, burn-proof and weather-sealed Dekton islands built cleanly to thrive outdoors year-round." },
        },
        {
          title: { _k: "brand.cosentino.applications.spaces[2].title", en: "Full-Height Lobby Walls & Villa Facades" },
          text: { _k: "brand.cosentino.applications.spaces[2].text", en: "Combine slim 4 mm cladding cleanly across concealed doors with matching 12 mm vanity surfaces." },
        },
      ],
    },
    dubaiProcurement: {
      heading: { _k: "brand.cosentino.dubaiProcurement.heading", en: "End-to-end slab curation, CNC work & fitting in UAE" },
      intro: { _k: "brand.cosentino.dubaiProcurement.intro", en: "Handling physical slab block booking, vein-aligned CNC waterjet diagrams, safe A-frame transport and precision jointing." },
      inclusions: [
        { _k: "brand.cosentino.dubaiProcurement.inclusions[0]", en: "Exact slab lot selection & vein nesting layout" },
        { _k: "brand.cosentino.dubaiProcurement.inclusions[1]", en: "On-site laser templating after joinery installation" },
        { _k: "brand.cosentino.dubaiProcurement.inclusions[2]", en: "Precision waterjet cutting & 45° factory mitering" },
        { _k: "brand.cosentino.dubaiProcurement.inclusions[3]", en: "Site slab handling, S2 bonding & joint finishing" },
      ],
      steps: [
        {
          title: { _k: "brand.cosentino.dubaiProcurement.steps[0].title", en: "Batch Allocation & Digital Slab Nesting" },
          text: { _k: "brand.cosentino.dubaiProcurement.steps[0].text", en: "Reserve uniform dye-lot slabs from local UAE stock or Spanish dispatch to match continuous veins." },
        },
        {
          title: { _k: "brand.cosentino.dubaiProcurement.steps[1].title", en: "On-Site Laser Templating" },
          text: { _k: "brand.cosentino.dubaiProcurement.steps[1].text", en: "Capture actual millimeter cutouts around walls, Gaggenau/Miele appliances and basins prior to cutting." },
        },
        {
          title: { _k: "brand.cosentino.dubaiProcurement.steps[2].title", en: "CNC Fabrication & Protected A-Frame Transit" },
          text: { _k: "brand.cosentino.dubaiProcurement.steps[2].text", en: "Mill waterfall joints cleanly in fabrication workshop and ship vertically strapped onto site." },
        },
        {
          title: { _k: "brand.cosentino.dubaiProcurement.steps[3].title", en: "Fitting, Color-Matched Jointing & Handover" },
          text: { _k: "brand.cosentino.dubaiProcurement.steps[3].text", en: "Level joints flush smoothly, cure matched resins and inspect satin texture under site lighting." },
        },
      ],
    },
    alternativeSlugs: ['antolini', 'boffi', 'bulthaup'],
    relatedServices: ['procurement', 'turnkey-construction', 'interior-design'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { _k: "brand.cosentino.faq[0].q", en: "Is The Wall Building an official Cosentino distributor?" },
        a: { _k: "brand.cosentino.faq[0].a", en: "No. We operate independently as a full-cycle construction, fit-out and procurement contractor—not an official dealer—arranging slab sourcing, precision CNC work and site installation." },
      },
      {
        q: { _k: "brand.cosentino.faq[1].q", en: "Should we choose Dekton or Silestone for an outdoor Dubai terrace kitchen?" },
        a: { _k: "brand.cosentino.faq[1].a", en: "Always choose Dekton outdoors: its zero-resin sintered composition withstands fierce UAE UV exposure and thermal barbecue spikes permanently, whereas resin-bound quartz Silestone stays intended for shaded interiors." },
      },
      {
        q: { _k: "brand.cosentino.faq[2].q", en: "Can vanity or kitchen basins be built monolithically from the exact slab?" },
        a: { _k: "brand.cosentino.faq[2].a", en: "Yes. We fabricate precision concealed-drain slot basins directly from matching slab cuts cleanly via UV-cured epoxy joins." },
      },
    ],
  },

  antolini: {
    id: 'brand-antolini',
    slug: 'antolini',
    code: '22',
    name: 'Antolini',
    aliases: ['Antolini', 'Антолини', 'Антоліні', 'أنتوليني'],
    publicationStatus: 'published',
    category: 'stone-surfaces',
    categories: ['stone-surfaces'],
    founded: '1956',
    country: { _k: "brand.antolini.country", en: "Italy" },
    origin: { _k: "brand.antolini.origin", en: "Sant’Ambrogio di Valpolicella (Verona), Italy · Founded 1956" },
    leadTime: { _k: "brand.antolini.leadTime", en: "6–14 weeks Verona block selection, protected import & fitting" },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: { _k: "brand.antolini.seo", en: {"title":"Antolini Rare Marble, Quartzite & Backlit Onyx in Dubai | The Wall Building","description":"Private block selection in Verona, live slab video curation, backlit LED onyx engineering and bookmatch stone fitting across luxury Dubai estates."} },
    heroTitle: { _k: "brand.antolini.heroTitle", en: "Antolini — rare Italian natural stone & backlit onyx in Dubai" },
    heroText: { _k: "brand.antolini.heroText", en: "We curate live Verona slab veins (even remotely by HD video review), engineer backlit heat-free onyx cavities and execute mirror-clean bookmatched stone fitting in Dubai." },
    history: {
      heading: { _k: "brand.antolini.history.heading", en: "Curating Earth’s rarest stone blocks since 1956" },
      lead: { _k: "brand.antolini.history.lead", en: "Founded by Luigi Antolini in 1956 outside Verona, Antolini scouts Earth’s most dramatic mineral quarries—offering hand-finished Exclusive marbles, translucent onyxes and semi-precious Precioustone slabs." },
      body: { _k: "brand.antolini.history.body", en: "Translucent onyx and semi-precious mineral feature walls require serviceable diffused LED lightboxes behind slabs—never non-serviceable buried strips—while culinary marble tops benefit immensely from factory Azerocare protection against citrus and oil etching." },
    },
    collections: [
      {
        code: '01',
        name: { _k: "brand.antolini.collections[0].name", en: "Exclusive Collection (Amazonite & Exotics)" },
        focus: { _k: "brand.antolini.collections[0].focus", en: "High-hardness crystalline quartzites & bookmatch marbles" },
        description: { _k: "brand.antolini.collections[0].description", en: "One-of-a-kind natural blocks curated directly for double-height lobby focal walls and bespoke culinary islands." },
      },
      {
        code: '02',
        name: { _k: "brand.antolini.collections[1].name", en: "Precioustone Gems & Translucent Onyx" },
        focus: { _k: "brand.antolini.collections[1].focus", en: "Amethyst, Blue Agate, Quartz & Onyx slabs engineered for backlighting" },
        description: { _k: "brand.antolini.collections[1].description", en: "Thin translucent gemstone-bonded slabs crafted explicitly to glow smoothly over warm dimmable light walls." },
      },
      {
        code: '03',
        name: { _k: "brand.antolini.collections[2].name", en: "Azerocare Plus & Sculpted Texture Finishes" },
        focus: { _k: "brand.antolini.collections[2].focus", en: "Non-coating deep etching shield & waterjet tactile textures" },
        description: { _k: "brand.antolini.collections[2].description", en: "Patented factory protection preserving natural stone feel while shielding calcium marbles from food stains." },
      },
    ],
    materialsAndTech: {
      heading: { _k: "brand.antolini.materialsAndTech.heading", en: "Backlit LED Matrix & Heavy-Slab Structural Engineering" },
      intro: { _k: "brand.antolini.materialsAndTech.intro", en: "Translucent stones require spotless white adhesives, thermal expansion relief and serviceable backlit diffuser access." },
      specs: [
        {
          label: { _k: "brand.antolini.materialsAndTech.specs[0].label", en: "Dot-Free LGP Backlighting Engineering" },
          value: { _k: "brand.antolini.materialsAndTech.specs[0].value", en: "Install acrylic Light Guide Panels with balanced 2700K–4000K dimmable LEDs and accessible remote service drivers." },
        },
        {
          label: { _k: "brand.antolini.materialsAndTech.specs[1].label", en: "Stain-Free White Polymer Bonding" },
          value: { _k: "brand.antolini.materialsAndTech.specs[1].value", en: "Zero-discoloration rapid white stone adhesives safeguard translucent calcite and white quartzite hues permanently." },
        },
        {
          label: { _k: "brand.antolini.materialsAndTech.specs[2].label", en: "Digital Bookmatch Vein Pre-Layout" },
          value: { _k: "brand.antolini.materialsAndTech.specs[2].value", en: "Present exact photographed block mirror seams across full wall widths to lock homeowner sign-off." },
        },
        {
          label: { _k: "brand.antolini.materialsAndTech.specs[3].label", en: "Concealed Stainless Steel Anchors (>3m)" },
          value: { _k: "brand.antolini.materialsAndTech.specs[3].value", en: "Full-height villa slabs above 3 m receive concealed rear steel anchor pins alongside structural adhesive beds." },
        },
      ],
    },
    applications: {
      heading: { _k: "brand.antolini.applications.heading", en: "Architectural focal points delivered" },
      intro: { _k: "brand.antolini.applications.intro", en: "Transforming master bathrooms, tall entrance foyers and dramatic entertaining lounges into bespoke geological galleries." },
      spaces: [
        {
          title: { _k: "brand.antolini.applications.spaces[0].title", en: "Double-Height Living Feature Walls" },
          text: { _k: "brand.antolini.applications.spaces[0].text", en: "Mirror-matched exotic quartzites rising cleanly beside warm smoked walnut vertical paneling." },
        },
        {
          title: { _k: "brand.antolini.applications.spaces[1].title", en: "Illuminated Onyx & Gemstone Bar Islands" },
          text: { _k: "brand.antolini.applications.spaces[1].text", en: "Dimmable warm backlighting turns natural onyx and semi-precious quartz bars into luminous dusk focal pieces." },
        },
        {
          title: { _k: "brand.antolini.applications.spaces[2].title", en: "Monolithic Spa Bath Environments" },
          text: { _k: "brand.antolini.applications.spaces[2].text", en: "Continuous stone slab lining around sculptural tubs and twin integrated stone basins." },
        },
      ],
    },
    dubaiProcurement: {
      heading: { _k: "brand.antolini.dubaiProcurement.heading", en: "Verona slab curation, crating & UAE fitting workflow" },
      intro: { _k: "brand.antolini.dubaiProcurement.intro", en: "Ensuring exact visual approval of individual numbered slabs prior to shipping, reinforced crating and dust-free installation." },
      inclusions: [
        { _k: "brand.antolini.dubaiProcurement.inclusions[0]", en: "Verona numbered slab video & live inspection" },
        { _k: "brand.antolini.dubaiProcurement.inclusions[1]", en: "Seam diagram & removable LGP light framing" },
        { _k: "brand.antolini.dubaiProcurement.inclusions[2]", en: "Reinforced wooden slab crating & UAE import" },
        { _k: "brand.antolini.dubaiProcurement.inclusions[3]", en: "Precision bookmatch fitting & crystal honing" },
      ],
      steps: [
        {
          title: { _k: "brand.antolini.dubaiProcurement.steps[0].title", en: "Quarry Lot Curation & Block Locking" },
          text: { _k: "brand.antolini.dubaiProcurement.steps[0].text", en: "Review exact HD photography of consecutive cut slabs in Verona and build full room mockups." },
        },
        {
          title: { _k: "brand.antolini.dubaiProcurement.steps[1].title", en: "Substrate & Backlight Frame Prep" },
          text: { _k: "brand.antolini.dubaiProcurement.steps[1].text", en: "Install tested dimmable LGP backlit frames and flat stone-ready wall backings ahead of delivery." },
        },
        {
          title: { _k: "brand.antolini.dubaiProcurement.steps[2].title", en: "Protected Verona Freight & Site Unpacking" },
          text: { _k: "brand.antolini.dubaiProcurement.steps[2].text", en: "Clear UAE customs with rear-fiberglass mesh intact and fabricate exact laser-scanned wall joins." },
        },
        {
          title: { _k: "brand.antolini.dubaiProcurement.steps[3].title", en: "Installation, Seam Honing & Sealer Handover" },
          text: { _k: "brand.antolini.dubaiProcurement.steps[3].text", en: "Set slabs on stain-free white adhesives, polish seams flush cleanly and confirm lighting warmth." },
        },
      ],
    },
    alternativeSlugs: ['cosentino', 'gessi', 'boffi'],
    relatedServices: ['procurement', 'interior-design', 'turnkey-construction'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { _k: "brand.antolini.faq[0].q", en: "Is The Wall Building an official Antolini representative?" },
        a: { _k: "brand.antolini.faq[0].a", en: "No. We operate independently as a full-cycle construction and procurement studio without claiming official dealership status—curating specific slabs, handling international logistics and fitting them on site." },
      },
      {
        q: { _k: "brand.antolini.faq[1].q", en: "How do we guarantee the delivered stone veins match approved designs?" },
        a: { _k: "brand.antolini.faq[1].a", en: "Never buy rare stone by generic stock swatch alone—we organize live photos and video of the exact numbered Verona slabs reserved for your villa and render the seam bookmatch before export." },
      },
      {
        q: { _k: "brand.antolini.faq[2].q", en: "How is LED backlighting serviced later behind mounted Antolini onyx walls?" },
        a: { _k: "brand.antolini.faq[2].a", en: "Drivers always locate outside inside serviceable utility closets or hinged crown pockets, while structural stone margins use removable access frames where required—avoiding risky slab removal." },
      },
    ],
  },
}

export default { ...brandsMap, ...batchSt3a, ...batchSt3b }

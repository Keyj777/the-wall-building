// Detailed 4-language editorial data for Lighting published brands (Stage 1: Artemide, Occhio, Lutron; Stage 2: Vibia..Davide Groppi)
import batchLt2a from './batches/lt-2a.js'
import batchLt2b from './batches/lt-2b.js'

const brandsMap = {
  artemide: {
    id: 'brand-artemide',
    slug: 'artemide',
    code: '14',
    name: 'Artemide',
    aliases: ['Artemide', 'Артемиде', 'Артеміде', 'أرتيميد'],
    publicationStatus: 'published',
    category: 'lighting',
    categories: ['lighting'],
    founded: '1960',
    country: { _k: "brand.artemide.country", en: "Italy" },
    origin: { _k: "brand.artemide.origin", en: "Pregnana Milanese (Milan), Italy · Founded 1960" },
    leadTime: { _k: "brand.artemide.leadTime", en: "6–12 weeks Milanese production & air/sea import to Dubai" },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: { _k: "brand.artemide.seo", en: {"title":"Artemide Architectural & Decorative Lighting in Dubai | The Wall Building","description":"Photometric specification, driver rough-in coordination and installation of Artemide systems (Tolomeo, Discovery, La Linea, Yanzi) in Dubai villas."} },
    heroTitle: { _k: "brand.artemide.heroTitle", en: "Artemide — human-centric Italian lighting systems in Dubai" },
    heroText: { _k: "brand.artemide.heroText", en: "We plan architectural dimming drivers, gypsum-recessed channels and statement suspensions across Artemide’s human-centric portfolio for villas and penthouses in Dubai." },
    history: {
      heading: { _k: "brand.artemide.history.heading", en: "“The Human Light” philosophy since 1960" },
      lead: { _k: "brand.artemide.history.lead", en: "Founded in 1960 in Milan by aeronautical engineer Ernesto Gismondi and Sergio Mazza, Artemide unites optical science with iconic forms displayed at MoMA and the Centre Pompidou." },
      body: { _k: "brand.artemide.history.body", en: "In modern villas with double-height travertine atriums, transparent Discovery discs preserve daytime sea views before glowing softly across dusk horizons. Meanwhile flexible 3D-bendable La Linea tubes sweep through coffer coves and exterior pool pergolas when structural power boxes and DALI remote drivers are laid cleanly behind gypsum pockets prior to finishing." },
    },
    collections: [
      {
        code: '01',
        name: { _k: "brand.artemide.collections[0].name", en: "Discovery & Yanzi Architectural Pendants" },
        focus: { _k: "brand.artemide.collections[0].focus", en: "Edgelit transparent PMMA emitting uniform glare-free illumination" },
        description: { _k: "brand.artemide.collections[0].description", en: "Micro-engraved optical panels transforming into weightless luminous planes overhead dining tables and galleries." },
      },
      {
        code: '02',
        name: { _k: "brand.artemide.collections[1].name", en: "La Linea & Alphabet of Light Systems" },
        focus: { _k: "brand.artemide.collections[1].focus", en: "Flexible 360° silicone optical tubing indoor & outdoor" },
        description: { _k: "brand.artemide.collections[1].description", en: "Seamless pixel-free linear diffusion sculpted effortlessly along staircases, ceiling arches and terraces." },
      },
      {
        code: '03',
        name: { _k: "brand.artemide.collections[2].name", en: "Tolomeo, Tizio, Demetra & Eclisse Icons" },
        focus: { _k: "brand.artemide.collections[2].focus", en: "Balanced cantilever tension tables, bedside & reading fixtures" },
        description: { _k: "brand.artemide.collections[2].description", en: "Authentic architectural task lamps crafted in brushed aluminum and dark satin alloys for quiet residential zones." },
      },
    ],
    materialsAndTech: {
      heading: { _k: "brand.artemide.materialsAndTech.heading", en: "Optical precision, CRI 90+ & DALI / App controls" },
      intro: { _k: "brand.artemide.materialsAndTech.intro", en: "Guaranteed high color rendering index for stone/wood preservation paired with clean DALI-2 dimming over UAE 230V/50Hz lines." },
      specs: [
        {
          label: { _k: "brand.artemide.materialsAndTech.specs[0].label", en: "Remote Driver Engineering" },
          value: { _k: "brand.artemide.materialsAndTech.specs[0].value", en: "Size conductor gauges cleanly to avoid DC voltage drops when drivers live in remote corridor closets." },
        },
        {
          label: { _k: "brand.artemide.materialsAndTech.specs[1].label", en: "Anti-Glare UGR & CRI 90+ Accuracy" },
          value: { _k: "brand.artemide.materialsAndTech.specs[1].value", en: "True warm-white spectra render rich travertine fissures, nubuck hides and dark bronzes faithfully." },
        },
        {
          label: { _k: "brand.artemide.materialsAndTech.specs[2].label", en: "Outdoor Heat & Dust Protection" },
          value: { _k: "brand.artemide.materialsAndTech.specs[2].value", en: "Silicone-encapsulated optical runs withstand desert UV spikes and humid evening pool air safely." },
        },
        {
          label: { _k: "brand.artemide.materialsAndTech.specs[3].label", en: "Lighting Scene Commissioning" },
          value: { _k: "brand.artemide.materialsAndTech.specs[3].value", en: "Configure clean circadian and hospitality light scenes synced smoothly into villa touchpanels." },
        },
      ],
    },
    applications: {
      heading: { _k: "brand.artemide.applications.heading", en: "Residential lighting applications delivered" },
      intro: { _k: "brand.artemide.applications.intro", en: "Blending soft concealed ambient washing calmly with sculptural focal icons across every villa room." },
      spaces: [
        {
          title: { _k: "brand.artemide.applications.spaces[0].title", en: "Double-Height Dining & Atriums" },
          text: { _k: "brand.artemide.applications.spaces[0].text", en: "Hovering transparent Discovery discs align centered over monolithic marble dining tables cleanly." },
        },
        {
          title: { _k: "brand.artemide.applications.spaces[1].title", en: "Bedroom Alcoves & Executive Studies" },
          text: { _k: "brand.artemide.applications.spaces[1].text", en: "Tactile task fixtures keep light localized cleanly to bedside pages and executive timber desks." },
        },
        {
          title: { _k: "brand.artemide.applications.spaces[2].title", en: "Curved Arches & Landscape Ribbons" },
          text: { _k: "brand.artemide.applications.spaces[2].text", en: "3D-flexible continuous silicone lines wash plastered curves and exterior lounge walkways softly." },
        },
      ],
    },
    dubaiProcurement: {
      heading: { _k: "brand.artemide.dubaiProcurement.heading", en: "End-to-end specification, rough-in & installation" },
      intro: { _k: "brand.artemide.dubaiProcurement.intro", en: "Coordinating driver allocations cleanly ahead of ceiling closing through safe import and DALI scene calibration." },
      inclusions: [
        { _k: "brand.artemide.dubaiProcurement.inclusions[0]", en: "Driver & ceiling slot rough-in coordination" },
        { _k: "brand.artemide.dubaiProcurement.inclusions[1]", en: "Insured Milan-to-Dubai air/sea delivery" },
        { _k: "brand.artemide.dubaiProcurement.inclusions[2]", en: "Precision gypsum framing & luminaire hanging" },
        { _k: "brand.artemide.dubaiProcurement.inclusions[3]", en: "DALI commissioning & dimming calibration" },
      ],
      steps: [
        {
          title: { _k: "brand.artemide.dubaiProcurement.steps[0].title", en: "Schedule & Power Drop Allocation" },
          text: { _k: "brand.artemide.dubaiProcurement.steps[0].text", en: "Lock ceiling recess channel tolerances and route remote 48V cabling neatly into central panels." },
        },
        {
          title: { _k: "brand.artemide.dubaiProcurement.steps[1].title", en: "Factory Allocation in Milan" },
          text: { _k: "brand.artemide.dubaiProcurement.steps[1].text", en: "Match exact color temperatures (2700K/3000K) and dimming protocol specs across every fixture." },
        },
        {
          title: { _k: "brand.artemide.dubaiProcurement.steps[2].title", en: "Arrival Check & Safe Buffer Storage" },
          text: { _k: "brand.artemide.dubaiProcurement.steps[2].text", en: "Release aluminum trimless frames early for gypsum work while holding glass shades safely until painting concludes." },
        },
        {
          title: { _k: "brand.artemide.dubaiProcurement.steps[3].title", en: "Suspension & Commissioning" },
          text: { _k: "brand.artemide.dubaiProcurement.steps[3].text", en: "Verify suspension alignment against dining axes cleanly and commission evening dimming presets." },
        },
      ],
    },
    alternativeSlugs: ['flos', 'occhio', 'lutron'],
    relatedServices: ['procurement', 'engineering-systems', 'interior-design'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { _k: "brand.artemide.faq[0].q", en: "Is The Wall Building an official Artemide distributor?" },
        a: { _k: "brand.artemide.faq[0].a", en: "No. We operate strictly as an independent construction, engineering and procurement studio—without claiming official distributor status—sourcing authentic luminaires per design schedules and installing them cleanly." },
      },
      {
        q: { _k: "brand.artemide.faq[1].q", en: "Do European Artemide luminaires operate properly on 230V/50Hz DEWA power?" },
        a: { _k: "brand.artemide.faq[1].a", en: "Yes, European 220–240V / 50Hz specification versions match DEWA electricity norms smoothly; we validate every driver SKU and dimming protocol prior to factory release." },
      },
      {
        q: { _k: "brand.artemide.faq[2].q", en: "When must recessed La Linea housings be delivered to the villa site?" },
        a: { _k: "brand.artemide.faq[2].a", en: "Split delivery ships recessed profiles early before gypsum closing, while decorative luminaires ship securely later once dusty site trades finish." },
      },
    ],
  },

  occhio: {
    id: 'brand-occhio',
    slug: 'occhio',
    code: '15',
    name: 'Occhio',
    aliases: ['Occhio', 'Оккио', 'Оккіо', 'أوكيو'],
    publicationStatus: 'published',
    category: 'lighting',
    categories: ['lighting'],
    founded: '1999',
    country: { _k: "brand.occhio.country", en: "Germany" },
    origin: { _k: "brand.occhio.origin", en: "Munich (Bavaria), Germany · Founded 1999" },
    leadTime: { _k: "brand.occhio.leadTime", en: "6–10 weeks Munich precision build & UAE import" },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: { _k: "brand.occhio.seo", en: {"title":"Occhio Luxury Lighting Systems in Dubai — Mito, Luna & Sento | The Wall Building","description":"Specification, architectural ceiling engineering and installation of Occhio German lens luminaires with touchless control and color tune in Dubai."} },
    heroTitle: { _k: "brand.occhio.heroTitle", en: "Occhio — interactive German optical lighting in Dubai residences" },
    heroText: { _k: "brand.occhio.heroText", en: "We plan touchless gesture-dimmed Mito rings, mirrored Luna orbs and CRI 97 Più spots cleanly around villa gypsum cavities, delivering turnkey installation in Dubai." },
    history: {
      heading: { _k: "brand.occhio.history.heading", en: "Since 1999: Axel Meise’s modular optical philosophy" },
      lead: { _k: "brand.occhio.history.lead", en: "Established in 1999 in Munich by Axel Meise around the modular Puro head–body system, Occhio treats light as customizable architectural matter—balancing precision lenses with touchless motion sensing." },
      body: { _k: "brand.occhio.history.body", en: "Across luxury estates on Palm Jumeirah, Occhio rings let homeowners transition spaces effortlessly from daylight 4000K clarity to warm 2700K evening hospitality via touchless hand gestures or wireless Occhio Air scenes. We dimension plaster-in mounting boxes cleanly against narrow linear AC diffusers and ceiling soffits during structural MEP framing." },
    },
    collections: [
      {
        code: '01',
        name: { _k: "brand.occhio.collections[0].name", en: "Mito Ring & Arc Luminaires" },
        focus: { _k: "brand.occhio.collections[0].focus", en: "Touchless hand control, up/down split dimming & color tune" },
        description: { _k: "brand.occhio.collections[0].description", en: "Flagship annular sculptures delivering synchronized ambient upward reflection and intense glare-free downward illumination over tables and lounges." },
      },
      {
        code: '02',
        name: { _k: "brand.occhio.collections[1].name", en: "Luna Fireball Spheres & Sento Modularity" },
        focus: { _k: "brand.occhio.collections[1].focus", en: "Floating optical sphere effect in mirrored bronze & smoked glass" },
        description: { _k: "brand.occhio.collections[1].description", en: "Handcrafted vapor-deposited glass spheres and customizable Sento wall/ceiling directional lenses." },
      },
      {
        code: '03',
        name: { _k: "brand.occhio.collections[2].name", en: "Più architectural spots & Gioia reading" },
        focus: { _k: "brand.occhio.collections[2].focus", en: "High-CRI 97 gallery spot beams & kinetic task lighting" },
        description: { _k: "brand.occhio.collections[2].description", en: "Recessed downlights, track mounts and sleek sculptural Gioia desk lamps matched seamlessly to ceiling trim finishes." },
      },
    ],
    materialsAndTech: {
      heading: { _k: "brand.occhio.materialsAndTech.heading", en: "CRI 97 light quality & German PVD finishes" },
      intro: { _k: "brand.occhio.materialsAndTech.intro", en: "Museum-grade CRI 97 LED optics matched to rich anodized and PVD metallic surfaces designed to last cleanly in AC climates." },
      specs: [
        {
          label: { _k: "brand.occhio.materialsAndTech.specs[0].label", en: "CRI 97 Full-Spectrum LEDs" },
          value: { _k: "brand.occhio.materialsAndTech.specs[0].value", en: "Reveals natural timber, stone and textile hues cleanly as under pure daylight without green/magenta shift." },
        },
        {
          label: { _k: "brand.occhio.materialsAndTech.specs[1].label", en: "Bespoke PVD Surface Finishes" },
          value: { _k: "brand.occhio.materialsAndTech.specs[1].value", en: "Matched tonally alongside bathroom brassware and architectural ironmongery in phantom, matte gold and bronze." },
        },
        {
          label: { _k: "brand.occhio.materialsAndTech.specs[2].label", en: "Occhio Air & DALI Bridge Options" },
          value: { _k: "brand.occhio.materialsAndTech.specs[2].value", en: "Supports either wireless BLE mesh scenes during apartment fit-outs or hardwired DALI gateways in villa builds." },
        },
        {
          label: { _k: "brand.occhio.materialsAndTech.specs[3].label", en: "Up vs. Flat Ceiling Bases" },
          value: { _k: "brand.occhio.materialsAndTech.specs[3].value", en: "Select flat flush plaster-in housings on new ceilings or sleek surface bases where concrete slab space is shallow." },
        },
      ],
    },
    applications: {
      heading: { _k: "brand.occhio.applications.heading", en: "Architectural placements across villa levels" },
      intro: { _k: "brand.occhio.applications.intro", en: "Creating intuitive room atmospheres across dining salons, quiet master beds and private art walls." },
      spaces: [
        {
          title: { _k: "brand.occhio.applications.spaces[0].title", en: "Signature Dining Tables (Mito Sospeso)" },
          text: { _k: "brand.occhio.applications.spaces[0].text", en: "Gesture height & warmth tuning adapts dining islands smoothly from daytime workspace to candlelight dinners." },
        },
        {
          title: { _k: "brand.occhio.applications.spaces[1].title", en: "Serene Master Bedroom Lighting" },
          text: { _k: "brand.occhio.applications.spaces[1].text", en: "Mirrored fireball spheres frame headboards calmly without harsh direct filament glare." },
        },
        {
          title: { _k: "brand.occhio.applications.spaces[2].title", en: "Gallery Walls & Onyx Highlights" },
          text: { _k: "brand.occhio.applications.spaces[2].text", en: "Precision optical lenses shape clean beams specifically onto sculptures and wall artwork." },
        },
      ],
    },
    dubaiProcurement: {
      heading: { _k: "brand.occhio.dubaiProcurement.heading", en: "Specification, logistics & site fit-out pipeline" },
      intro: { _k: "brand.occhio.dubaiProcurement.intro", en: "Preventing mounting conflicts cleanly via driver type auditing, precise plaster cutouts, UAE logistics and calibrated hanging." },
      inclusions: [
        { _k: "brand.occhio.dubaiProcurement.inclusions[0]", en: "Ceiling base selection & PVD coordination" },
        { _k: "brand.occhio.dubaiProcurement.inclusions[1]", en: "DEWA 230V wiring & DALI/BLE bridge check" },
        { _k: "brand.occhio.dubaiProcurement.inclusions[2]", en: "Direct German freight & Dubai clearance" },
        { _k: "brand.occhio.dubaiProcurement.inclusions[3]", en: "Plumb ceiling installation & scene tuning" },
      ],
      steps: [
        {
          title: { _k: "brand.occhio.dubaiProcurement.steps[0].title", en: "Ceiling Depth & Control Audit" },
          text: { _k: "brand.occhio.dubaiProcurement.steps[0].text", en: "Check gypsum drop clearance carefully around AC ducts before ordering flush-mount ceiling boxes." },
        },
        {
          title: { _k: "brand.occhio.dubaiProcurement.steps[1].title", en: "Factory Ordering & Early Rough-In Ship" },
          text: { _k: "brand.occhio.dubaiProcurement.steps[1].text", en: "Dispatch ceiling housings early during rough-in while main optical rings travel safely near final finishes." },
        },
        {
          title: { _k: "brand.occhio.dubaiProcurement.steps[2].title", en: "Customs Handling & Dust-Free Storage" },
          text: { _k: "brand.occhio.dubaiProcurement.steps[2].text", en: "Safeguard matte metallic finishes from abrasive plaster dust until final villa clean finishes." },
        },
        {
          title: { _k: "brand.occhio.dubaiProcurement.steps[3].title", en: "Leveling & Occhio Air Calibration" },
          text: { _k: "brand.occhio.dubaiProcurement.steps[3].text", en: "Balance drop lengths, verify clean upward light washing and pair gesture + smartphone scenes." },
        },
      ],
    },
    alternativeSlugs: ['flos', 'artemide', 'lutron'],
    relatedServices: ['procurement', 'engineering-systems', 'interior-design'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { _k: "brand.occhio.faq[0].q", en: "Is The Wall Building an official Occhio flagship dealer?" },
        a: { _k: "brand.occhio.faq[0].a", en: "No. We operate as an independent full-cycle construction and procurement studio without claiming official dealership status—coordinating specification, genuine sourcing and turnkey site installation." },
      },
      {
        q: { _k: "brand.occhio.faq[1].q", en: "When do we choose Occhio \"flat\" vs \"up\" mounting bases?" },
        a: { _k: "brand.occhio.faq[1].a", en: "The flush \"flat\" housing sits recessed inside gypsum before painting with its driver concealed overhead, while the compact \"up\" surface housing installs directly onto finished concrete ceilings cleanly." },
      },
      {
        q: { _k: "brand.occhio.faq[2].q", en: "Can Occhio lighting integrate smoothly with villa KNX or Lutron keypads?" },
        a: { _k: "brand.occhio.faq[2].a", en: "Yes — depending on your automation architecture, we specify DALI-ready versions integrated straight into KNX/Lutron panels or pair wireless scene gateways cleanly." },
      },
    ],
  },

  lutron: {
    id: 'brand-lutron',
    slug: 'lutron',
    code: '16',
    name: 'Lutron',
    aliases: ['Lutron', 'Лутрон', 'لوترون'],
    publicationStatus: 'published',
    category: 'lighting',
    categories: ['lighting', 'smart-home'],
    founded: '1961',
    country: { _k: "brand.lutron.country", en: "United States" },
    origin: { _k: "brand.lutron.origin", en: "Coopersburg (Pennsylvania), USA · Founded 1961" },
    leadTime: { _k: "brand.lutron.leadTime", en: "8–12 weeks custom keypad engraving, shades & processors" },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: { _k: "brand.lutron.seo", en: {"title":"Lutron HomeWorks QSX, Palladiom & Sivoia Shades in Dubai | The Wall Building","description":"Complete MEP lighting control engineering, brass Alisse/Palladiom keypads, silent Sivoia drapery tracks and DALI commissioning across Dubai villas."} },
    heroTitle: { _k: "brand.lutron.heroTitle", en: "Lutron — architectural dimming & silent shading controls in Dubai" },
    heroText: { _k: "brand.lutron.heroText", en: "We engineer HomeWorks QSX panel schedules compliant with DEWA regulations, frame concealed Sivoia shade pockets and commission flicker-free scenes across Palladiom and Alisse wall keypads." },
    history: {
      heading: { _k: "brand.lutron.history.heading", en: "Inventors of the solid-state dimmer (1961)" },
      lead: { _k: "brand.lutron.history.lead", en: "Founded in 1961 by physicist Joel Spira and Ruth Spira following their invention of the solid-state rotary dimmer, Lutron anchors global luxury lighting control and automated drapery engineering." },
      body: { _k: "brand.lutron.history.body", en: "Against intense UAE coastal glare, synced Sivoia drapery pockets close multi-meter blackout curtains in whisper silence across uniform hem alignments—shielding Italian upholstery and artwork cleanly. Meanwhile placing noise-free HomeWorks processors and dimming modules inside ventilation-cooled closet panels removes clutter completely from marble walls, leaving only slim Alisse or Palladiom metal keypads." },
    },
    collections: [
      {
        code: '01',
        name: { _k: "brand.lutron.collections[0].name", en: "HomeWorks QSX Architectural Core" },
        focus: { _k: "brand.lutron.collections[0].focus", en: "Ultra-smooth 0.1% digital dimming & circadian scenes" },
        description: { _k: "brand.lutron.collections[0].description", en: "Flagship villa lighting engine integrating DALI fixtures, phase-cut lamps, circadian sun-tracking and mobile/keypad logic reliably." },
      },
      {
        code: '02',
        name: { _k: "brand.lutron.collections[1].name", en: "Palladiom & Alisse Signature Keypads" },
        focus: { _k: "brand.lutron.collections[1].focus", en: "Handcrafted solid brass plates & flush minimalist buttons" },
        description: { _k: "brand.lutron.collections[1].description", en: "Custom laser-engraved backlit wall stations in Champagne Brass, Champagne Aluminum or Obsidian Glass matching hardware trim." },
      },
      {
        code: '03',
        name: { _k: "brand.lutron.collections[2].name", en: "Sivoia QS & Palladiom Wire-Free/Wired Shades" },
        focus: { _k: "brand.lutron.collections[2].focus", en: "Ultra-quiet synchronized rolling, Roman & drapery tracks" },
        description: { _k: "brand.lutron.collections[2].description", en: "Precision motorized curtain tracks and solar screen shades handling double-height villa windows uniformly." },
      },
    ],
    materialsAndTech: {
      heading: { _k: "brand.lutron.materialsAndTech.heading", en: "DEWA Panel Safety & Concealed Pocket Framing" },
      intro: { _k: "brand.lutron.materialsAndTech.intro", en: "Proper wire-to-load matching, panel cooling and concealed pocket dimensions guarantee noiseless, reliable performance." },
      specs: [
        {
          label: { _k: "brand.lutron.materialsAndTech.specs[0].label", en: "Sivoia Pocket Recess Sizing" },
          value: { _k: "brand.lutron.materialsAndTech.specs[0].value", en: "Coordinate 220–260 mm ceiling channel pockets cleanly prior to drywall closure for twin sheer + blackout tracks." },
        },
        {
          label: { _k: "brand.lutron.materialsAndTech.specs[1].label", en: "Fixture Load & Driver Testing" },
          value: { _k: "brand.lutron.materialsAndTech.specs[1].value", en: "Test third-party chandelier LEDs directly against HomeWorks modules before locking load circuits." },
        },
        {
          label: { _k: "brand.lutron.materialsAndTech.specs[2].label", en: "UK/Square & Flush Backboxes" },
          value: { _k: "brand.lutron.materialsAndTech.specs[2].value", en: "Install factory flush masonry/drywall backboxes perfectly plumb in travertine slabs prior to stone polishing." },
        },
        {
          label: { _k: "brand.lutron.materialsAndTech.specs[3].label", en: "Ventilated Lighting Panel Cabinets" },
          value: { _k: "brand.lutron.materialsAndTech.specs[3].value", en: "Design central DIN-rail enclosure spacing inside climate-ventilated utility closets complying with Dubai codes." },
        },
      ],
    },
    applications: {
      heading: { _k: "brand.lutron.applications.heading", en: "Living scenarios transformed in Dubai homes" },
      intro: { _k: "brand.lutron.applications.intro", en: "Intuitive architecture: uncluttered walls paired cleanly with astronomical sun-clock shade schedules." },
      spaces: [
        {
          title: { _k: "brand.lutron.applications.spaces[0].title", en: "Solar-Automated Double-Height Views" },
          text: { _k: "brand.lutron.applications.spaces[0].text", en: "Astronomical solar tracking lowers sheer blinds gracefully across afternoon west sun, cutting HVAC cooling loads noticeably." },
        },
        {
          title: { _k: "brand.lutron.applications.spaces[1].title", en: "Single-Touch Master Bedside Controls" },
          text: { _k: "brand.lutron.applications.spaces[1].text", en: "One tactile brass press switches off entire house lighting while bringing low walkway step paths to 5% glow." },
        },
        {
          title: { _k: "brand.lutron.applications.spaces[2].title", en: "Cinema, Poolscape & Landscape Linking" },
          text: { _k: "brand.lutron.applications.spaces[2].text", en: "Couples cleanly over IP with Savant/Crestron cinema processors so wall sconces dim smoothly over 6 seconds." },
        },
      ],
    },
    dubaiProcurement: {
      heading: { _k: "brand.lutron.dubaiProcurement.heading", en: "Engineering, shipping & commissioning workflow" },
      intro: { _k: "brand.lutron.dubaiProcurement.intro", en: "Complete turnkey workflow spans cable schedules, shielded QS panels, motorized roller measurement, engraving approval and site commissioning." },
      inclusions: [
        { _k: "brand.lutron.dubaiProcurement.inclusions[0]", en: "Full QS/DALI load matrix & cabling blueprint" },
        { _k: "brand.lutron.dubaiProcurement.inclusions[1]", en: "Engraving typography & brass finish approval" },
        { _k: "brand.lutron.dubaiProcurement.inclusions[2]", en: "Shading pocket laser sizing & fabric curation" },
        { _k: "brand.lutron.dubaiProcurement.inclusions[3]", en: "Full QSX programming, balancing & handover" },
      ],
      steps: [
        {
          title: { _k: "brand.lutron.dubaiProcurement.steps[0].title", en: "Panel Layout & Low-Voltage Rough-In" },
          text: { _k: "brand.lutron.dubaiProcurement.steps[0].text", en: "Issue star-wiring load guides and shielded QS low-voltage bus loops cleanly before wall closing." },
        },
        {
          title: { _k: "brand.lutron.dubaiProcurement.steps[1].title", en: "Engraving & Shading Fabric Lock" },
          text: { _k: "brand.lutron.dubaiProcurement.steps[1].text", en: "Finalize bespoke bilingual/English keypad engraving proofs and laser-measure glazing spans post-glazing." },
        },
        {
          title: { _k: "brand.lutron.dubaiProcurement.steps[2].title", en: "Panel Termination & Motor Fitment" },
          text: { _k: "brand.lutron.dubaiProcurement.steps[2].text", en: "Dress central utility racks neatly and fit whisper-silent tracks smoothly prior to fabric hanging." },
        },
        {
          title: { _k: "brand.lutron.dubaiProcurement.steps[3].title", en: "Scene Programming & Soft-Dimming Test" },
          text: { _k: "brand.lutron.dubaiProcurement.steps[3].text", en: "Eliminate low-level LED flicker cleanly, synchronize drapery hems evenly and hand over mobile control." },
        },
      ],
    },
    alternativeSlugs: ['occhio', 'flos', 'artemide'],
    relatedServices: ['engineering-systems', 'procurement', 'interior-design'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { _k: "brand.lutron.faq[0].q", en: "Is The Wall Building an official Lutron dealer?" },
        a: { _k: "brand.lutron.faq[0].a", en: "No. We operate independently as a full-cycle construction, MEP engineering and procurement firm without claiming official dealer status—managing design blueprints, genuine hardware procurement and turnkey commissioning." },
      },
      {
        q: { _k: "brand.lutron.faq[1].q", en: "Why must Lutron backboxes and cabling be mapped before plastering?" },
        a: { _k: "brand.lutron.faq[1].a", en: "Because loads pull back straight to remote server room cabinets (star topology) while low-voltage data loops feed wall stations—rewiring finished stone or plaster walls later is disruptive." },
      },
      {
        q: { _k: "brand.lutron.faq[2].q", en: "Do Alisse & Palladiom wall keypads support English and Arabic engraving?" },
        a: { _k: "brand.lutron.faq[2].a", en: "Yes — factory laser-engraving accommodates crisp English typography, Arabic labels or clean architectural symbols per project suite." },
      },
    ],
  },
}

export default { ...brandsMap, ...batchLt2a, ...batchLt2b }

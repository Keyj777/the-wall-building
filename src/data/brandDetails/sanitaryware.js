// Detailed 4-language editorial data for Sanitaryware published brands (Stage 1: Dornbracht..TOTO; Stage 3: Hansgrohe..CEA)
import batchSn3a from './batches/sn-3a.js'
import batchSn3b from './batches/sn-3b.js'

const brandsMap = {
  dornbracht: {
    id: 'brand-dornbracht',
    slug: 'dornbracht',
    code: '17',
    name: 'Dornbracht',
    aliases: ['Dornbracht', 'Дорнбрахт', 'دورنبرخت'],
    publicationStatus: 'published',
    category: 'sanitaryware',
    categories: ['sanitaryware'],
    founded: '1950',
    country: { _k: "brand.dornbracht.country", en: "Germany" },
    origin: { _k: "brand.dornbracht.origin", en: "Iserlohn (South Westphalia), Germany · Founded 1950" },
    leadTime: { _k: "brand.dornbracht.leadTime", en: "4–10 weeks split rough-in valves & bespoke PVD trims" },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: { _k: "brand.dornbracht.seo", en: {"title":"Dornbracht Architectural Brassware & Spa Fit-Out in Dubai | The Wall Building","description":"Specification, split concealed valve delivery and turnkey installation of Dornbracht Tara, MEM, Vaia and LifeSpa wellness modules in Dubai villas."} },
    heroTitle: { _k: "brand.dornbracht.heroTitle", en: "Dornbracht — architectural brassware & water rituals in Dubai" },
    heroText: { _k: "brand.dornbracht.heroText", en: "Split delivery guarantees concealed rough-in manifolds arrive smoothly before wet-room tiling, followed by scratch-free PVD installation of Tara, MEM and Vaia trims." },
    history: {
      heading: { _k: "brand.dornbracht.history.heading", en: "Architectural purity & water choreography since 1950" },
      lead: { _k: "brand.dornbracht.history.lead", en: "Founded in 1950 by Aloys Dornbracht in Iserlohn, the house transformed utility faucets into architectural sculpture through iconic series designed with Sieger Design." },
      body: { _k: "brand.dornbracht.history.body", en: "In Dubai villas, chilled summer roof water lines can cause pressure imbalance across overhead rainfall modules if not pressure-equalized cleanly behind the wall. Our site engineers pair fine sediment filtration and pressure-reducing regulators smoothly with Dornbracht concealed manifolds." },
    },
    collections: [
      {
        code: '01',
        name: { _k: "brand.dornbracht.collections[0].name", en: "Tara & Vaia Iconic Series" },
        focus: { _k: "brand.dornbracht.collections[0].focus", en: "Signature balanced geometry by Sieger Design" },
        description: { _k: "brand.dornbracht.collections[0].description", en: "Archetypal spout geometry paired with cross handles or fine levers for timeless Palm Jumeirah master suites." },
      },
      {
        code: '02',
        name: { _k: "brand.dornbracht.collections[1].name", en: "MEM, Meta & CL.1 Architectural Lines" },
        focus: { _k: "brand.dornbracht.collections[1].focus", en: "Minimal laminar waterfall flow integrated cleanly into stone" },
        description: { _k: "brand.dornbracht.collections[1].description", en: "Flangeless wall-mounted spouts channeling calm water streams effortlessly across sculpted stone bowls." },
      },
      {
        code: '03',
        name: { _k: "brand.dornbracht.collections[2].name", en: "Aquahalo, Sensory Sky & LifeSpa Wellness" },
        focus: { _k: "brand.dornbracht.collections[2].focus", en: "Overhead wellness canopies, steam modes & Affusion spouts" },
        description: { _k: "brand.dornbracht.collections[2].description", en: "Ceiling wellness canopies choreographing warm tropical rain, cooling mist and gentle vertical Kneipp therapies at home." },
      },
    ],
    materialsAndTech: {
      heading: { _k: "brand.dornbracht.materialsAndTech.heading", en: "Brushed brass/platinum finishes & concealed precision" },
      intro: { _k: "brand.dornbracht.materialsAndTech.intro", en: "Depth tolerances of recessed brass manifolds must match 20 mm honed stone cladding slabs accurately." },
      specs: [
        {
          label: { _k: "brand.dornbracht.materialsAndTech.specs[0].label", en: "Two-Phase Rough-In Supply" },
          value: { _k: "brand.dornbracht.materialsAndTech.specs[0].value", en: "Rough-in brass bodies air-freight immediately for pre-tiling MEP works ahead of finished trims." },
        },
        {
          label: { _k: "brand.dornbracht.materialsAndTech.specs[1].label", en: "PVD Surface Longevity" },
          value: { _k: "brand.dornbracht.materialsAndTech.specs[1].value", en: "Hard PVD coatings resist surface pitting and coastal moisture while preserving uniform brushed grain." },
        },
        {
          label: { _k: "brand.dornbracht.materialsAndTech.specs[2].label", en: "Hydrostatic Testing Protocol" },
          value: { _k: "brand.dornbracht.materialsAndTech.specs[2].value", en: "Run 48-hour pressure integrity checks across manifold ports right before wall waterproofing cures." },
        },
        {
          label: { _k: "brand.dornbracht.materialsAndTech.specs[3].label", en: "Laminar Anti-Splash Engineering" },
          value: { _k: "brand.dornbracht.materialsAndTech.specs[3].value", en: "Verify spout projection geometry relative to sculpted stone bowl rims cleanly in CAD." },
        },
      ],
    },
    applications: {
      heading: { _k: "brand.dornbracht.applications.heading", en: "Master baths & home wellness suites delivered" },
      intro: { _k: "brand.dornbracht.applications.intro", en: "Transforming villa master bathrooms into restorative private water architecture suites." },
      spaces: [
        {
          title: { _k: "brand.dornbracht.applications.spaces[0].title", en: "Double-Basin Master Stone Suites" },
          text: { _k: "brand.dornbracht.applications.spaces[0].text", en: "Twin concealed wall faucets emerge crisply from monolithic bookmatched travertine slabs." },
        },
        {
          title: { _k: "brand.dornbracht.applications.spaces[1].title", en: "Private Hamam & Wellness Showers" },
          text: { _k: "brand.dornbracht.applications.spaces[1].text", en: "Digital Smart Tools buttons switch soothing tropical rain and invigorating cold deluge cleanly." },
        },
        {
          title: { _k: "brand.dornbracht.applications.spaces[2].title", en: "Architectural Guest Powder Rooms" },
          text: { _k: "brand.dornbracht.applications.spaces[2].text", en: "Standalone cylindrical or bridge spouts frame backlit onyx powder sinks memorably." },
        },
      ],
    },
    dubaiProcurement: {
      heading: { _k: "brand.dornbracht.dubaiProcurement.heading", en: "Two-stage UAE rough-in & trim delivery" },
      intro: { _k: "brand.dornbracht.dubaiProcurement.intro", en: "Preventing tiling delays via air-dispatched concealed rough-in manifolds ahead of stone cladding." },
      inclusions: [
        { _k: "brand.dornbracht.dubaiProcurement.inclusions[0]", en: "Wall depth calibration for recessed manifolds" },
        { _k: "brand.dornbracht.dubaiProcurement.inclusions[1]", en: "Priority air dispatch of rough-in bodies" },
        { _k: "brand.dornbracht.dubaiProcurement.inclusions[2]", en: "Site pressure equalization & seal checks" },
        { _k: "brand.dornbracht.dubaiProcurement.inclusions[3]", en: "Diamond-core marble fitting & flow calibration" },
      ],
      steps: [
        {
          title: { _k: "brand.dornbracht.dubaiProcurement.steps[0].title", en: "Plumbing Elevation & Spout Audit" },
          text: { _k: "brand.dornbracht.dubaiProcurement.steps[0].text", en: "Lock faucet projection relative to basin wall thickness before wall channeling starts." },
        },
        {
          title: { _k: "brand.dornbracht.dubaiProcurement.steps[1].title", en: "Early Rough-In Delivery & Site Fit" },
          text: { _k: "brand.dornbracht.dubaiProcurement.steps[1].text", en: "Position brass boxes plumb within specified min/max tolerances and pressure-test before tiling." },
        },
        {
          title: { _k: "brand.dornbracht.dubaiProcurement.steps[2].title", en: "Diamond Stone Drilling & Collar Seals" },
          text: { _k: "brand.dornbracht.dubaiProcurement.steps[2].text", en: "Bore crisp stone apertures and fit waterproof sealing sleeves smoothly behind escutcheon trims." },
        },
        {
          title: { _k: "brand.dornbracht.dubaiProcurement.steps[3].title", en: "Finish Trim Fitting & Thermostat Calibration" },
          text: { _k: "brand.dornbracht.dubaiProcurement.steps[3].text", en: "Install delicate brushed trims smoothly using non-marring tools and calibrate 38°C stops." },
        },
      ],
    },
    alternativeSlugs: ['gessi', 'axor', 'toto'],
    relatedServices: ['procurement', 'engineering-systems', 'turnkey-construction'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { _k: "brand.dornbracht.faq[0].q", en: "Is The Wall Building an official Dornbracht dealer?" },
        a: { _k: "brand.dornbracht.faq[0].a", en: "No. We operate independently as a full-cycle construction, MEP engineering and procurement firm without claiming official dealer status—managing technical coordination, genuine sourcing and installation cleanly." },
      },
      {
        q: { _k: "brand.dornbracht.faq[1].q", en: "Do concealed Dornbracht rough-in bodies have to arrive before marble cladding?" },
        a: { _k: "brand.dornbracht.faq[1].a", en: "Yes — concealed brass manifolds install inside wet walls and pass pressure tests before waterproofing cures. We dispatch rough-in valves early by air so marble cladding stays on schedule." },
      },
      {
        q: { _k: "brand.dornbracht.faq[2].q", en: "How do brushed brass and Dark Platinum PVD trims handle UAE water minerals?" },
        a: { _k: "brand.dornbracht.faq[2].a", en: "Genuine PVD coatings resist mineral etching well, and we reinforce longevity by pairing central water softening/filtration across your villa plumbing entry." },
      },
    ],
  },

  axor: {
    id: 'brand-axor',
    slug: 'axor',
    code: '18',
    name: 'AXOR',
    aliases: ['AXOR', 'Аксор', 'أكسور'],
    publicationStatus: 'published',
    category: 'sanitaryware',
    categories: ['sanitaryware'],
    founded: '1993',
    country: { _k: "brand.axor.country", en: "Germany" },
    origin: { _k: "brand.axor.origin", en: "Schiltach (Black Forest), Germany · Launched 1993" },
    leadTime: { _k: "brand.axor.leadTime", en: "4–9 weeks including bespoke FinishPlus PVD tones" },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: { _k: "brand.axor.seo", en: {"title":"AXOR Designer Brassware & FinishPlus in Dubai | The Wall Building","description":"Architectural specification, iBox universal installation and FinishPlus PVD delivery of AXOR Citterio, Starck, Edge and AXOR One collections across Dubai estates."} },
    heroTitle: { _k: "brand.axor.heroTitle", en: "AXOR — bespoke designer bathroom icons & FinishPlus in Dubai" },
    heroText: { _k: "brand.axor.heroText", en: "From unified iBox universal rough-in valves during rough plumbing to bespoke diamond-cut AXOR Edge and Citterio PVD finishes after tiling—managed seamlessly in Dubai." },
    history: {
      heading: { _k: "brand.axor.history.heading", en: "Black Forest engineering meets global architects since 1993" },
      lead: { _k: "brand.axor.history.lead", en: "Launched in 1993 as the avant-garde luxury label of Hansgrohe SE, AXOR pairs Black Forest hydraulic precision with bespoke forms crafted alongside Philippe Starck, Antonio Citterio and Barber Osgerby." },
      body: { _k: "brand.axor.history.body", en: "A practical advantage across large Dubai multi-bathroom builds is AXOR’s universal iBox rough-in core: site plumbers pressure-test uniform concealed valves while designers refine final PVD tones (from Brushed Brass to Black Chrome) or custom AXOR MyEdition marble/wood plate inlays alongside stone selection." },
    },
    collections: [
      {
        code: '01',
        name: { _k: "brand.axor.collections[0].name", en: "AXOR Citterio Collection (Antonio Citterio)" },
        focus: { _k: "brand.axor.collections[0].focus", en: "Crisp bevels, slender proportions & timeless architectural luxury" },
        description: { _k: "brand.axor.collections[0].description", en: "Precision chamfered spouts and slim lever ergonomics favored across high-end Italian-inspired residences." },
      },
      {
        code: '02',
        name: { _k: "brand.axor.collections[1].name", en: "AXOR One & AXOR Starck Collections" },
        focus: { _k: "brand.axor.collections[1].focus", en: "Monolithic all-in-one Select thermostats & organic spouts" },
        description: { _k: "brand.axor.collections[1].description", en: "Slim flat Select thermostatic modules managing multiple shower heads effortlessly by tactile mechanical push-dials." },
      },
      {
        code: '03',
        name: { _k: "brand.axor.collections[2].name", en: "AXOR Edge & AXOR MyEdition Bespoke Plates" },
        focus: { _k: "brand.axor.collections[2].focus", en: "Asymmetrical diamond-cut cubes & custom marble/wood inlays" },
        description: { _k: "brand.axor.collections[2].description", en: "Ultramodern diamond-milled metallic facets and interchangeable plate-top surfaces crafted for flagship master suites." },
      },
    ],
    materialsAndTech: {
      heading: { _k: "brand.axor.materialsAndTech.heading", en: "PVD FinishPlus & Hydraulic Precision Engineering" },
      intro: { _k: "brand.axor.materialsAndTech.intro", en: "Vacuum-deposited FinishPlus PVD surfaces outperform standard plating in abrasion resistance across coastal climates." },
      specs: [
        {
          label: { _k: "brand.axor.materialsAndTech.specs[0].label", en: "Bespoke FinishPlus PVD Tones" },
          value: { _k: "brand.axor.materialsAndTech.specs[0].value", en: "Brushed Brass, Bronze, Red Gold & Black Chrome batched uniformly across faucets, valves and drain plates." },
        },
        {
          label: { _k: "brand.axor.materialsAndTech.specs[1].label", en: "Universal Concealed iBox Core" },
          value: { _k: "brand.axor.materialsAndTech.specs[1].value", en: "Vibration-damped sound insulation collar and multi-seal ring protect drywall framing against leaks permanently." },
        },
        {
          label: { _k: "brand.axor.materialsAndTech.specs[2].label", en: "Anti-Scale QuickClean Nozzles" },
          value: { _k: "brand.axor.materialsAndTech.specs[2].value", en: "Flexible silicone spray channels clear desert mineral calcium deposits effortlessly by fingertip rub." },
        },
        {
          label: { _k: "brand.axor.materialsAndTech.specs[3].label", en: "GCC Chilled-Line Thermostat Match" },
          value: { _k: "brand.axor.materialsAndTech.specs[3].value", en: "Check-valves cleanly isolate chilled summer rooftop loops from hot return pipes without pressure cross-bleed." },
        },
      ],
    },
    applications: {
      heading: { _k: "brand.axor.applications.heading", en: "Signature bathroom zones delivered" },
      intro: { _k: "brand.axor.applications.intro", en: "Coordinating sculpted designer fittings harmoniously with bespoke carved stone vanities and shower recesses." },
      spaces: [
        {
          title: { _k: "brand.axor.applications.spaces[0].title", en: "Minimalist Walk-In Showers (AXOR One)" },
          text: { _k: "brand.axor.applications.spaces[0].text", en: "Single monolithic panel manages rain disc, hand wand and thermostatic temperature safely." },
        },
        {
          title: { _k: "brand.axor.applications.spaces[1].title", en: "Bespoke Luxury Powder Rooms" },
          text: { _k: "brand.axor.applications.spaces[1].text", en: "Match the MyEdition tap top plate directly in custom marble offcuts from the vanity slab." },
        },
        {
          title: { _k: "brand.axor.applications.spaces[2].title", en: "Unified Metallic Themes Across Villas" },
          text: { _k: "brand.axor.applications.spaces[2].text", en: "Synchronize brushed brass trims across faucets, shower glass profiles, linear drains and robe hooks." },
        },
      ],
    },
    dubaiProcurement: {
      heading: { _k: "brand.axor.dubaiProcurement.heading", en: "Two-phase sourcing, iBox fitment & commissioning" },
      intro: { _k: "brand.axor.dubaiProcurement.intro", en: "Staged rough-in valve supply followed by batch-matched FinishPlus delivery and pressure-calibrated finish fitting." },
      inclusions: [
        { _k: "brand.axor.dubaiProcurement.inclusions[0]", en: "Early air shipment of iBox universal rough-in cores" },
        { _k: "brand.axor.dubaiProcurement.inclusions[1]", en: "FinishPlus color matching across trims & drains" },
        { _k: "brand.axor.dubaiProcurement.inclusions[2]", en: "Insured German import & UAE customs clearance" },
        { _k: "brand.axor.dubaiProcurement.inclusions[3]", en: "Scratch-free marble fitment & flow testing" },
      ],
      steps: [
        {
          title: { _k: "brand.axor.dubaiProcurement.steps[0].title", en: "Fixture Schedule & iBox Rough-In Mapping" },
          text: { _k: "brand.axor.dubaiProcurement.steps[0].text", en: "Coordinate height offsets relative to ceiling rains and basin rims; deliver iBox units immediately." },
        },
        {
          title: { _k: "brand.axor.dubaiProcurement.steps[1].title", en: "FinishPlus Color Production Release" },
          text: { _k: "brand.axor.dubaiProcurement.steps[1].text", en: "Batch all bathroom accessories and spouts simultaneously so metallic sheen remains uniform room-to-room." },
        },
        {
          title: { _k: "brand.axor.dubaiProcurement.steps[2].title", en: "UAE Customs & Site Delivery Prep" },
          text: { _k: "brand.axor.dubaiProcurement.steps[2].text", en: "Inspect PVD trims cleanly on arrival and store protected until wet room grouting concludes." },
        },
        {
          title: { _k: "brand.axor.dubaiProcurement.steps[3].title", en: "Final Trim Installation & Flow Balancing" },
          text: { _k: "brand.axor.dubaiProcurement.steps[3].text", en: "Install satin trims delicately using nylon tooling, purge pipes of dust and verify smooth Select click actions." },
        },
      ],
    },
    alternativeSlugs: ['dornbracht', 'gessi', 'toto'],
    relatedServices: ['procurement', 'engineering-systems', 'turnkey-construction'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { _k: "brand.axor.faq[0].q", en: "Is The Wall Building an official AXOR showroom or dealer?" },
        a: { _k: "brand.axor.faq[0].a", en: "No. We operate strictly as an independent full-cycle construction and procurement firm without claiming official dealership status—sourcing genuine fixtures to design schedules and completing full installation." },
      },
      {
        q: { _k: "brand.axor.faq[1].q", en: "What makes the AXOR / Hansgrohe iBox universal core helpful during renovation?" },
        a: { _k: "brand.axor.faq[1].a", en: "Standardized rough-in geometry allows plumbing teams to finish pressure testing early without stalling masonry/tiling, while finish PVD selections finalize right alongside marble slabs." },
      },
      {
        q: { _k: "brand.axor.faq[2].q", en: "How do you protect concealed lines from plaster grit before installing AXOR trims?" },
        a: { _k: "brand.axor.faq[2].a", en: "Always flush lines cleanly using rough-in flushing plugs prior to fitting cartridges, reinforced by multi-stage sediment filtration at the main villa riser." },
      },
    ],
  },

  toto: {
    id: 'brand-toto',
    slug: 'toto',
    code: '19',
    name: 'TOTO',
    aliases: ['TOTO', 'Тото', 'توتو'],
    publicationStatus: 'published',
    category: 'sanitaryware',
    categories: ['sanitaryware'],
    founded: '1917',
    country: { _k: "brand.toto.country", en: "Japan" },
    origin: { _k: "brand.toto.origin", en: "Kitakyushu, Japan · Founded 1917" },
    leadTime: { _k: "brand.toto.leadTime", en: "6–12 weeks GCC 230V/50Hz models & rough-in frames" },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: { _k: "brand.toto.seo", en: {"title":"TOTO Neorest & Washlet Smart Toilets in Dubai (230V GCC) | The Wall Building","description":"Turnkey specification, concealed electrical/water rough-in prep and installation of genuine TOTO Neorest NX, WX, LS and Washlet systems in Dubai."} },
    heroTitle: { _k: "brand.toto.heroTitle", en: "TOTO — Japanese Neorest smart wellness toilets in Dubai" },
    heroText: { _k: "brand.toto.heroText", en: "We supply genuine 230V/50Hz GCC-compatible TOTO Neorest NX, WX and Washlet units, routing concealed electrical/water connections cleanly inside wall frames prior to stone finish." },
    history: {
      heading: { _k: "brand.toto.history.heading", en: "Over a century of sanitary science since 1917" },
      lead: { _k: "brand.toto.history.lead", en: "Founded in 1917 in Kitakyushu, TOTO reshaped modern residential hygiene when it debuted Washlet in 1980—pairing antibacterial CeFiONtect ceramic glazing with automated electrolyzed water cleansing." },
      body: { _k: "brand.toto.history.body", en: "Critical procurement diligence is essential for TOTO in the UAE: importing gray-market 110V Japanese/US SKUs risks hardware failure, while poor rough-in placement leaves messy power cords exposed beside floor-mounted or wall-hung porcelain. Our MEP team specifies certified 220–240V/50Hz SKUs and hides every water/power line invisibly inside the wall frame." },
    },
    collections: [
      {
        code: '01',
        name: { _k: "brand.toto.collections[0].name", en: "Neorest NX, WX, LS & AS Smart Suites" },
        focus: { _k: "brand.toto.collections[0].focus", en: "Automated touchless lids, Tornado Flush & EWATER+ sterilization" },
        description: { _k: "brand.toto.collections[0].description", en: "Flagship ceramic sculptures uniting automatic sensor opening, warm-air drying, heated seats and electrolyzed-water nozzle/bowl misting." },
      },
      {
        code: '02',
        name: { _k: "brand.toto.collections[1].name", en: "Washlet RW & RX Architectural Bidet Seats" },
        focus: { _k: "brand.toto.collections[1].focus", en: "Hidden cable & water connection routed cleanly behind ceramics" },
        description: { _k: "brand.toto.collections[1].description", en: "Seamless pairing onto wall-hung rimless ceramics hiding electrical spur and water loop safely behind rear ceramic shrouds." },
      },
      {
        code: '03',
        name: { _k: "brand.toto.collections[2].name", en: "CeFiONtect Glaze & Tornado Flush Engineering" },
        focus: { _k: "brand.toto.collections[2].focus", en: "Rimless 360° vortex flush & ultra-smooth dirt-repelling ceramic glaze" },
        description: { _k: "brand.toto.collections[2].description", en: "Ion-barrier kiln glazing dramatically resists mineral scale and bacterial adhesion even under active residential occupancy." },
      },
    ],
    materialsAndTech: {
      heading: { _k: "brand.toto.materialsAndTech.heading", en: "230V GCC Wiring, DEWA Spec & Plumbing Match" },
      intro: { _k: "brand.toto.materialsAndTech.intro", en: "Electronic bidet valves require RCBO circuit protection, accurate conduit locations and concealed backflow isolation." },
      specs: [
        {
          label: { _k: "brand.toto.materialsAndTech.specs[0].label", en: "220–240V / 50Hz UAE Certification" },
          value: { _k: "brand.toto.materialsAndTech.specs[0].value", en: "Supplying native 230V units directly—eliminating hazardous step-down transformers inside humid bathrooms." },
        },
        {
          label: { _k: "brand.toto.materialsAndTech.specs[1].label", en: "Concealed Fused Spur & Wet RCBO" },
          value: { _k: "brand.toto.materialsAndTech.specs[1].value", en: "Route moisture-sealed junction conduits straight behind the rear ceramic cowl on a dedicated 30 mA RCBO line." },
        },
        {
          label: { _k: "brand.toto.materialsAndTech.specs[2].label", en: "Dynamic Flow & Pressure Testing" },
          value: { _k: "brand.toto.materialsAndTech.specs[2].value", en: "For tankless Neorest floor units, verify dynamic flow rate cleanly prior to selecting pipe diameters." },
        },
        {
          label: { _k: "brand.toto.materialsAndTech.specs[3].label", en: "Chemical-Free EWATER+ Cleansing" },
          value: { _k: "brand.toto.materialsAndTech.specs[3].value", en: "Converts normal tap water via electrolysis into sanitizing mist without harsh chemical additives." },
        },
      ],
    },
    applications: {
      heading: { _k: "brand.toto.applications.heading", en: "Master & guest wellness zones delivered" },
      intro: { _k: "brand.toto.applications.intro", en: "Integrating sculpted floor monoliths and sleek concealed wall-hung ceramics across private suites." },
      spaces: [
        {
          title: { _k: "brand.toto.applications.spaces[0].title", en: "Flagship Master Baths (Neorest NX / LS)" },
          text: { _k: "brand.toto.applications.spaces[0].text", en: "Sculptural freestanding silhouettes paired cleanly alongside matte stone walls and brushed brass trim bars." },
        },
        {
          title: { _k: "brand.toto.applications.spaces[1].title", en: "Wall-Hung Concealed Units (Neorest WX)" },
          text: { _k: "brand.toto.applications.spaces[1].text", en: "Wall-hung chassis leaves porcelain floating completely off marble floors for quick seamless cleaning." },
        },
        {
          title: { _k: "brand.toto.applications.spaces[2].title", en: "Guest & Family Washlet Suites" },
          text: { _k: "brand.toto.applications.spaces[2].text", en: "Slim silhouette ceramic pairing controlled gracefully via brushed metallic wireless wall remotes." },
        },
      ],
    },
    dubaiProcurement: {
      heading: { _k: "brand.toto.dubaiProcurement.heading", en: "Specification, wiring rough-in & UAE installation" },
      intro: { _k: "brand.toto.dubaiProcurement.intro", en: "Managing 230V certification verification, dual rough-in frame positioning, import logistics and multi-mode commissioning." },
      inclusions: [
        { _k: "brand.toto.dubaiProcurement.inclusions[0]", en: "Verified GCC-compatible 230V / 50Hz SKU supply" },
        { _k: "brand.toto.dubaiProcurement.inclusions[1]", en: "Concealed conduit & frame drilling templates" },
        { _k: "brand.toto.dubaiProcurement.inclusions[2]", en: "Split logistics (rough frame early, ceramic crate safe)" },
        { _k: "brand.toto.dubaiProcurement.inclusions[3]", en: "Installation, RCBO testing & remote pairing" },
      ],
      steps: [
        {
          title: { _k: "brand.toto.dubaiProcurement.steps[0].title", en: "Pipe Pressure & Power Rough-In Audit" },
          text: { _k: "brand.toto.dubaiProcurement.steps[0].text", en: "Check standing pipe flow capacity and map concealed waterproof conduit points safely inside wet walls." },
        },
        {
          title: { _k: "brand.toto.dubaiProcurement.steps[1].title", en: "Concealed Support Frame Delivery" },
          text: { _k: "brand.toto.dubaiProcurement.steps[1].text", en: "Anchor structural frame assemblies and test pipe tightness cleanly ahead of travertine slab installation." },
        },
        {
          title: { _k: "brand.toto.dubaiProcurement.steps[2].title", en: "Protected Ceramic Import to Dubai" },
          text: { _k: "brand.toto.dubaiProcurement.steps[2].text", en: "Clear Dubai customs with vibration-damped crating and hold safe from construction grit." },
        },
        {
          title: { _k: "brand.toto.dubaiProcurement.steps[3].title", en: "Mounting, Electronic Commissioning & Handover" },
          text: { _k: "brand.toto.dubaiProcurement.steps[3].text", en: "Connect concealed power/water neatly, test heated seating, deodorizer and flush timing." },
        },
      ],
    },
    alternativeSlugs: ['dornbracht', 'gessi', 'axor'],
    relatedServices: ['procurement', 'engineering-systems', 'turnkey-construction'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { _k: "brand.toto.faq[0].q", en: "Is The Wall Building an official TOTO distributor?" },
        a: { _k: "brand.toto.faq[0].a", en: "No. We operate independently as a full-cycle construction, MEP engineering and procurement studio—without claiming official dealer status—supplying verified 230V/50Hz units and handling rough-in and installation cleanly." },
      },
      {
        q: { _k: "brand.toto.faq[1].q", en: "Why is 220–240V / 50Hz verification critical when ordering TOTO for Dubai?" },
        a: { _k: "brand.toto.faq[1].a", en: "Domestic Japanese (100V) or US (120V) models fail or trigger safety trips on UAE 230V/50Hz power grids; we strictly procure verified 220–240V/50Hz regional specification units." },
      },
      {
        q: { _k: "brand.toto.faq[2].q", en: "Can water tubing and power cables stay 100% hidden on Neorest & Washlet?" },
        a: { _k: "brand.toto.faq[2].a", en: "Yes — concealed-connection Neorest and Washlet frames route water lines and hardwired electric tails cleanly behind the ceramic skirt when templated properly in rough-in walls." },
      },
    ],
  },
}

export default { ...brandsMap, ...batchSn3a, ...batchSn3b }

// Detailed 4-language editorial data for Premium Furniture published brands
import batchPf2a from './batches/pf-2a.js'
import batchPf2b from './batches/pf-2b.js'

const brandsMap = {
  'molteni-c': {
    id: 'brand-molteni-c',
    slug: 'molteni-c',
    code: '08',
    name: 'Molteni&C',
    aliases: ['Molteni&C', 'Molteni', 'Молтени', 'مولتيني'],
    publicationStatus: 'published',
    category: 'premium-furniture',
    categories: ['premium-furniture'],
    founded: '1934',
    country: { _k: "brand.molteni-c.country", en: "Italy" },
    origin: { _k: "brand.molteni-c.origin", en: "Giussano (Brianza), Italy · Founded 1934" },
    leadTime: { _k: "brand.molteni-c.leadTime", en: "14–18 weeks bespoke production & UAE freight" },
    heroImage: '/img/brands/molteni-c/hero-desktop.webp',
    heroPosition: '50% 42%',
    heroMobileImage: '/img/brands/molteni-c/hero-mobile.webp',
    heroMobilePosition: '50% 44%',
    cardImage: '/img/brands/molteni-c/card.webp',
    cardPosition: '50% 55%',
    imageStatus: 'task004_verified',
    seo: { _k: "brand.molteni-c.seo", en: {"title":"Molteni&C Architectural Furniture & Systems in Dubai | The Wall Building","description":"Specification, European sourcing and turnkey fit-out of Molteni&C Gliss Master wardrobes, Gio Ponti Heritage icons and living systems for Dubai estates."} },
    heroTitle: { _k: "brand.molteni-c.heroTitle", en: "Molteni&C — architectural living & joinery systems in Dubai" },
    heroText: { _k: "brand.molteni-c.heroText", en: "We align Molteni&C architectural wardrobes, modular seating islands and Gio Ponti archival pieces with villa ceiling heights, HVAC slots and floor wiring from concept to installation." },
    history: {
      heading: { _k: "brand.molteni-c.history.heading", en: "Architectural culture since 1934 in Giussano" },
      lead: { _k: "brand.molteni-c.history.lead", en: "Established by Angelo and Giuseppina Molteni in 1934, the Italian house unites precision aluminum–timber joinery systems directed by Vincent Van Duysen with licensed archival classics." },
      body: { _k: "brand.molteni-c.history.body", en: "In expansive villas on Palm Jumeirah and Emirates Hills, architectural shelving and wardrobe walls require flat screed tolerances within ±2 mm and pre-positioned 24V LED drivers. Our project engineers coordinate plaster, concealed ceiling tracks and air-conditioned buffer storage in Dubai so assemblies install with crisp continuous reveals." },
    },
    collections: [
      {
        code: '01',
        name: { _k: "brand.molteni-c.collections[0].name", en: "Heritage Collection (Gio Ponti)" },
        focus: { _k: "brand.molteni-c.collections[0].focus", en: "Archival D.154.2 Lounge Chair & D.153.1 Editions" },
        description: { _k: "brand.molteni-c.collections[0].description", en: "Authentic museum-licensed mid-century pieces designed by Gio Ponti and Afra & Tobia Scarpa, crafted with solid ash frames and signature molded shells." },
      },
      {
        code: '02',
        name: { _k: "brand.molteni-c.collections[1].name", en: "Gliss Master & 505 Up Architectural Systems" },
        focus: { _k: "brand.molteni-c.collections[1].focus", en: "Eco-skin linings, magnetic silent dampers & 24V lighting" },
        description: { _k: "brand.molteni-c.collections[1].description", en: "Floor-to-ceiling wardrobe and bookcase walls incorporating magnetic air-damped hinges, smoked stopsol glass doors and integrated driver lighting." },
      },
      {
        code: '03',
        name: { _k: "brand.molteni-c.collections[2].name", en: "Paul, Marteen & Cleo Living Islands" },
        focus: { _k: "brand.molteni-c.collections[2].focus", en: "Dual-facing architectural lounge layouts" },
        description: { _k: "brand.molteni-c.collections[2].description", en: "Rational modular seating by Vincent Van Duysen engineered with removable covers, aluminum-profile plinths and integrated low trays." },
      },
    ],
    materialsAndTech: {
      heading: { _k: "brand.molteni-c.materialsAndTech.heading", en: "Material craftsmanship & UAE fit-out tolerances" },
      intro: { _k: "brand.molteni-c.materialsAndTech.intro", en: "Extruded aluminum uprights, thermo-oak and Canaletto walnut veneers demand climate-stabilized interiors and millimetre-accurate laser wall surveys before ordering." },
      specs: [
        {
          label: { _k: "brand.molteni-c.materialsAndTech.specs[0].label", en: "24V Wardrobe Power Supply" },
          value: { _k: "brand.molteni-c.materialsAndTech.specs[0].value", en: "Recessed serviceable driver access pockets dimensioned cleanly above wardrobe crown trims before gypsum closing." },
        },
        {
          label: { _k: "brand.molteni-c.materialsAndTech.specs[1].label", en: "Veneers & Glazing Palette" },
          value: { _k: "brand.molteni-c.materialsAndTech.specs[1].value", en: "Bookmatched thermo-oak and eucalyptus veneers matched across walk-in rooms, boiserie and adjacent living shelving." },
        },
        {
          label: { _k: "brand.molteni-c.materialsAndTech.specs[2].label", en: "Flush Hinges & Rails" },
          value: { _k: "brand.molteni-c.materialsAndTech.specs[2].value", en: "Magnetic shock-absorbing hinge dampers and continuous dust seals protect wardrobes from desert micro-dust." },
        },
        {
          label: { _k: "brand.molteni-c.materialsAndTech.specs[3].label", en: "Laser Screed Verification" },
          value: { _k: "brand.molteni-c.materialsAndTech.specs[3].value", en: "Integrated millimeter-level leveling feet and top shadow-gap compensators ensure vertical plumbness." },
        },
      ],
    },
    applications: {
      heading: { _k: "brand.molteni-c.applications.heading", en: "Architectural zones delivered in Dubai" },
      intro: { _k: "brand.molteni-c.applications.intro", en: "Integrated living walls, gallery lounges and full-floor master dressing rooms executed across villas and branded penthouses." },
      spaces: [
        {
          title: { _k: "brand.molteni-c.applications.spaces[0].title", en: "Integrated media walls & gallery libraries" },
          text: { _k: "brand.molteni-c.applications.spaces[0].text", en: "Concealed AV cabling trunks behind movable veneer panels paired with architectural backlit vitrines." },
        },
        {
          title: { _k: "brand.molteni-c.applications.spaces[1].title", en: "Master island walk-in closets" },
          text: { _k: "brand.molteni-c.applications.spaces[1].text", en: "Center velvet jewelry islands surrounded by perimeter lit glass and leather wardrobe bays." },
        },
        {
          title: { _k: "brand.molteni-c.applications.spaces[2].title", en: "Executive study & collector rooms" },
          text: { _k: "brand.molteni-c.applications.spaces[2].text", en: "Pairing numbered Gio Ponti icons with bespoke acoustic wall panels in private villa offices." },
        },
      ],
    },
    dubaiProcurement: {
      heading: { _k: "brand.molteni-c.dubaiProcurement.heading", en: "End-to-end UAE workflow for Molteni&C" },
      intro: { _k: "brand.molteni-c.dubaiProcurement.intro", en: "Synchronized procurement linking post-plaster laser scans in Dubai to Italian fabrication and certified white-glove assembly." },
      inclusions: [
        { _k: "brand.molteni-c.dubaiProcurement.inclusions[0]", en: "Post-plaster laser site survey & LED driver map" },
        { _k: "brand.molteni-c.dubaiProcurement.inclusions[1]", en: "Sample kit approval (veneers, metals, textiles)" },
        { _k: "brand.molteni-c.dubaiProcurement.inclusions[2]", en: "Insured UAE freight & climate-controlled warehousing" },
        { _k: "brand.molteni-c.dubaiProcurement.inclusions[3]", en: "Precision wall/ceiling leveling & white-glove handover" },
      ],
      steps: [
        {
          title: { _k: "brand.molteni-c.dubaiProcurement.steps[0].title", en: "Site laser measurement & shop check" },
          text: { _k: "brand.molteni-c.dubaiProcurement.steps[0].text", en: "Capture room dimensions cleanly before locking Gliss Master modular bay widths and ceiling drop tolerances." },
        },
        {
          title: { _k: "brand.molteni-c.dubaiProcurement.steps[1].title", en: "European manufacturing slot management" },
          text: { _k: "brand.molteni-c.dubaiProcurement.steps[1].text", en: "Track timber finishing, anodized extrusion machining and upholstery QC prior to export." },
        },
        {
          title: { _k: "brand.molteni-c.dubaiProcurement.steps[2].title", en: "UAE shipping, clearance & buffer storage" },
          text: { _k: "brand.molteni-c.dubaiProcurement.steps[2].text", en: "Hold crated modular profiles in humidity-regulated Dubai warehousing until flooring polishing completes." },
        },
        {
          title: { _k: "brand.molteni-c.dubaiProcurement.steps[3].title", en: "Assembly & precision alignment" },
          text: { _k: "brand.molteni-c.dubaiProcurement.steps[3].text", en: "Align magnetic hinges, couple shelving LED drivers to Villa KNX/DALI dimming and complete room styling." },
        },
      ],
    },
    alternativeSlugs: ['poliform', 'minotti', 'bb-italia'],
    relatedServices: ['procurement', 'interior-design', 'furniture'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { _k: "brand.molteni-c.faq[0].q", en: "Is The Wall Building an official Molteni&C dealer?" },
        a: { _k: "brand.molteni-c.faq[0].a", en: "No. We work independently as a turnkey architectural fit-out and procurement contractor without claiming official dealership status—sourcing, importing and installing verified authentic systems tailored to your build schedule." },
      },
      {
        q: { _k: "brand.molteni-c.faq[1].q", en: "Should 24V power points be planned early for Gliss Master wardrobes?" },
        a: { _k: "brand.molteni-c.faq[1].a", en: "Yes. Concealed wardrobe vertical lighting uses dedicated low-voltage lines and accessible transformer niches coordinated ahead of ceiling gypsum closure by our site team." },
      },
      {
        q: { _k: "brand.molteni-c.faq[2].q", en: "What room tolerances are checked prior to site delivery?" },
        a: { _k: "brand.molteni-c.faq[2].a", en: "Floor finish variations must stay within ±2 mm over the wardrobe span with plumb corner angles; we run final laser measurements right before Italian factory sign-off." },
      },
    ],
  },

  poliform: {
    id: 'brand-poliform',
    slug: 'poliform',
    code: '09',
    name: 'Poliform',
    aliases: ['Poliform', 'Полиформ', 'Поліформ', 'بوليفورم'],
    publicationStatus: 'published',
    category: 'premium-furniture',
    categories: ['premium-furniture', 'dressing-systems'],
    founded: '1970 (1942 roots)',
    country: { _k: "brand.poliform.country", en: "Italy" },
    origin: { _k: "brand.poliform.origin", en: "Inverigo (Como), Italy · Brand est. 1970 (1942 artisan roots)" },
    leadTime: { _k: "brand.poliform.leadTime", en: "14–20 weeks customized systems & UAE delivery" },
    heroImage: '/img/brands/poliform/hero-desktop.webp',
    heroPosition: '50% 42%',
    heroMobileImage: '/img/brands/poliform/hero-mobile.webp',
    heroMobilePosition: '50% 45%',
    cardImage: '/img/brands/poliform/card.webp',
    cardPosition: '50% 55%',
    imageStatus: 'task004_verified',
    seo: { _k: "brand.poliform.seo", en: {"title":"Poliform Living, Senzafine Wardrobes & Kitchens in Dubai | The Wall Building","description":"Turnkey specification, factory procurement and installation of Poliform Senzafine closets, Phoenix kitchens and Brera seating across Dubai residences."} },
    heroTitle: { _k: "brand.poliform.heroTitle", en: "Poliform — unified architecture across living, closets & kitchens" },
    heroText: { _k: "brand.poliform.heroText", en: "We deliver Poliform’s unified ambient architecture across Dubai homes—linking Senzafine walk-in closets, Brera seating and integrated cabinetry cleanly to site drawings." },
    history: {
      heading: { _k: "brand.poliform.history.heading", en: "“Ambient Architecture” heritage from Lake Como" },
      lead: { _k: "brand.poliform.history.lead", en: "Founded in 1970 out of a 1942 Brianza family cabinetmaking studio by Alberto Spinelli, Aldo Spinelli and Giovanni Anzani, Poliform excels in clean architectural continuity." },
      body: { _k: "brand.poliform.history.body", en: "When designing full villas in Dubai Hills or Palm Jumeirah, matching champagne bronze, black elm and fluted glass across bedrooms, living rooms and kitchen fronts prevents visual fragmentation. Our engineering team verifies drywall backing reinforcement, concealed lighting voltage drops and crane/elevator clearances months prior to shipment." },
    },
    collections: [
      {
        code: '01',
        name: { _k: "brand.poliform.collections[0].name", en: "Senzafine Wardrobe Systems" },
        focus: { _k: "brand.poliform.collections[0].focus", en: "Glass partitions, fitted islands & ambient rail lighting" },
        description: { _k: "brand.poliform.collections[0].description", en: "Customizable Italian wardrobe architecture combining smoked glass fronts, lacquered frames, illuminated clothes rails and velvet drawer compartments." },
      },
      {
        code: '02',
        name: { _k: "brand.poliform.collections[1].name", en: "Brera & Westside Living Collections" },
        focus: { _k: "brand.poliform.collections[1].focus", en: "Low architectural proportions designed by Jean-Marie Massaud" },
        description: { _k: "brand.poliform.collections[1].description", en: "Horizontal sectional islands uniting sculptural tufted tailoring, woven leather accents and integrated marble or timber occasional trays." },
      },
      {
        code: '03',
        name: { _k: "brand.poliform.collections[2].name", en: "Mad Chairs & Poliform Kitchens (Phoenix)" },
        focus: { _k: "brand.poliform.collections[2].focus", en: "Architectural cabinetry & sculpted dining comfort" },
        description: { _k: "brand.poliform.collections[2].description", en: "Signature Mad lounge chairs in velvet or full-grain hide paired seamlessly with minimal handleless Phoenix architectural kitchen islands." },
      },
    ],
    materialsAndTech: {
      heading: { _k: "brand.poliform.materialsAndTech.heading", en: "Tactile surfaces & site integration in Dubai" },
      intro: { _k: "brand.poliform.materialsAndTech.intro", en: "Coordinating matte metals, natural black elm veneers, porcelain kitchen surfaces and concealed shelf structural brackets." },
      specs: [
        {
          label: { _k: "brand.poliform.materialsAndTech.specs[0].label", en: "Anodized Champagne Framing" },
          value: { _k: "brand.poliform.materialsAndTech.specs[0].value", en: "Corrosion-resistant brushed aluminum uprights maintain clean patina across coastal Palm Jumeirah humidity." },
        },
        {
          label: { _k: "brand.poliform.materialsAndTech.specs[1].label", en: "Drywall Structural Backing" },
          value: { _k: "brand.poliform.materialsAndTech.specs[1].value", en: "Continuous 18mm marine ply reinforcement recessed cleanly behind wall finishes prior to shelving installation." },
        },
        {
          label: { _k: "brand.poliform.materialsAndTech.specs[2].label", en: "DALI / KNX Driver Sync" },
          value: { _k: "brand.poliform.materialsAndTech.specs[2].value", en: "Dimmable warm-white linear drivers tied seamlessly into bedroom bedside smart scene switches." },
        },
        {
          label: { _k: "brand.poliform.materialsAndTech.specs[3].label", en: "Penthouse Lift Planning" },
          value: { _k: "brand.poliform.materialsAndTech.specs[3].value", en: "Pre-splitting tall wardrobe side uprights cleanly for high-rise Dubai service elevator cabs." },
        },
      ],
    },
    applications: {
      heading: { _k: "brand.poliform.applications.heading", en: "Curated residential scenarios in Dubai" },
      intro: { _k: "brand.poliform.applications.intro", en: "Connecting formal open-plan living levels cleanly with calm private dressing suites and show kitchens." },
      spaces: [
        {
          title: { _k: "brand.poliform.applications.spaces[0].title", en: "Unified Salon & Show Kitchens" },
          text: { _k: "brand.poliform.applications.spaces[0].text", en: "Identical stone, bronze and oak finishes uniting dining tables, bar islands and TV shelving cleanly." },
        },
        {
          title: { _k: "brand.poliform.applications.spaces[1].title", en: "Master Suite & Walk-In Room" },
          text: { _k: "brand.poliform.applications.spaces[1].text", en: "Architectural glass doors framing a calm passage between bedroom lounge and illuminated wardrobe island." },
        },
        {
          title: { _k: "brand.poliform.applications.spaces[2].title", en: "Turnkey Investment Penthouses" },
          text: { _k: "brand.poliform.applications.spaces[2].text", en: "Single-team logistics handling everything from CAD furniture fitting to final cushion steaming." },
        },
      ],
    },
    dubaiProcurement: {
      heading: { _k: "brand.poliform.dubaiProcurement.heading", en: "Dubai delivery & fit-out pipeline" },
      intro: { _k: "brand.poliform.dubaiProcurement.intro", en: "From shop-drawing coordination and sample box approval to UAE customs clearance and certified fitting." },
      inclusions: [
        { _k: "brand.poliform.dubaiProcurement.inclusions[0]", en: "Site tolerances audit & backing coordination" },
        { _k: "brand.poliform.dubaiProcurement.inclusions[1]", en: "Material & veneer sample boards verified on-site" },
        { _k: "brand.poliform.dubaiProcurement.inclusions[2]", en: "Dubai customs clearance & climate storage" },
        { _k: "brand.poliform.dubaiProcurement.inclusions[3]", en: "Full installation & lighting connection" },
      ],
      steps: [
        {
          title: { _k: "brand.poliform.dubaiProcurement.steps[0].title", en: "CAD alignment & laser survey" },
          text: { _k: "brand.poliform.dubaiProcurement.steps[0].text", en: "Lock modular widths, door swings and power drops accurately once gypsum partitions close." },
        },
        {
          title: { _k: "brand.poliform.dubaiProcurement.steps[1].title", en: "Factory order & slot scheduling" },
          text: { _k: "brand.poliform.dubaiProcurement.steps[1].text", en: "Sequence factory shipments so wardrobes arrive immediately ahead of loose salon seating." },
        },
        {
          title: { _k: "brand.poliform.dubaiProcurement.steps[2].title", en: "UAE shipping & buffered storage" },
          text: { _k: "brand.poliform.dubaiProcurement.steps[2].text", en: "Safeguard lacquered doors and Italian fabrics away from construction dust until marble cleaning finishes." },
        },
        {
          title: { _k: "brand.poliform.dubaiProcurement.steps[3].title", en: "White-glove assembly & styling" },
          text: { _k: "brand.poliform.dubaiProcurement.steps[3].text", en: "Assemble wardrobe bays plumb, adjust magnetic soft-close alignment and position living furnishings." },
        },
      ],
    },
    alternativeSlugs: ['molteni-c', 'rimadesio', 'minotti'],
    relatedServices: ['procurement', 'interior-design', 'furniture'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { _k: "brand.poliform.faq[0].q", en: "Are you an official Poliform showroom or dealer?" },
        a: { _k: "brand.poliform.faq[0].a", en: "No. We operate independently as a full-cycle construction, interior fit-out and procurement contractor without claiming official dealership status—handling sourcing, logistics and installation under one contract." },
      },
      {
        q: { _k: "brand.poliform.faq[1].q", en: "Can Poliform cabinetry match bespoke wall millwork by your joinery workshop?" },
        a: { _k: "brand.poliform.faq[1].a", en: "Yes. Using the approved Italian veneer and metallic samples, our joinery workshop color-matches flanking doors, skirting boards and wall paneling seamlessly." },
      },
      {
        q: { _k: "brand.poliform.faq[2].q", en: "What lead time applies to Senzafine closets in the UAE?" },
        a: { _k: "brand.poliform.faq[2].a", en: "Allow approximately 14–20 weeks from final post-plaster laser sign-off through Italian fabrication, freight and customs clearance in Dubai." },
      },
    ],
  },

  'bb-italia': {
    id: 'brand-bb-italia',
    slug: 'bb-italia',
    code: '10',
    name: 'B&B Italia',
    aliases: ['B&B Italia', 'BB Italia', 'Би энд Би', 'بي آند بي إيطاليا'],
    publicationStatus: 'published',
    category: 'premium-furniture',
    categories: ['premium-furniture'],
    founded: '1966',
    country: { _k: "brand.bb-italia.country", en: "Italy" },
    origin: { _k: "brand.bb-italia.origin", en: "Novedrate (Como), Italy · Founded 1966" },
    leadTime: { _k: "brand.bb-italia.leadTime", en: "14–18 weeks Italian tailoring & UAE delivery" },
    heroImage: '/img/brands/bb-italia/hero-desktop.webp',
    heroPosition: '50% 46%',
    heroMobileImage: '/img/brands/bb-italia/hero-mobile.webp',
    heroMobilePosition: '50% 46%',
    cardImage: '/img/brands/bb-italia/card.webp',
    cardPosition: '50% 56%',
    imageStatus: 'task004_verified',
    seo: { _k: "brand.bb-italia.seo", en: {"title":"B&B Italia Designer Furniture & Camaleonda Procurement in Dubai","description":"Curated sourcing, climate-safe UAE logistics and installation of B&B Italia icons (Camaleonda, Charles, Le Bambole, UP Series) for Dubai homes."} },
    heroTitle: { _k: "brand.bb-italia.heroTitle", en: "B&B Italia — sculptural modular icons & upholstery in Dubai" },
    heroText: { _k: "brand.bb-italia.heroText", en: "From modular Camaleonda islands to timeless Charles sectionals, we verify sunlit fabric durability, service elevator clearance and turnkey villa placement across Dubai." },
    history: {
      heading: { _k: "brand.bb-italia.history.heading", en: "Industrial innovation since 1966 in Novedrate" },
      lead: { _k: "brand.bb-italia.history.lead", en: "Founded by Piero Ambrogio Busnelli in 1966, B&B Italia revolutionized furniture architecture through cold-cure molded polyurethane foam over tubular steel frames." },
      body: { _k: "brand.bb-italia.history.body", en: "That structural rigidity combined with elastic resilience ensures sofas preserve crisp contours even in climate-controlled double-height living spaces facing intense Gulf daylight. We also audit module weights and elevator door diagonals so large architectural sectionals arrive cleanly without frame stress." },
    },
    collections: [
      {
        code: '01',
        name: { _k: "brand.bb-italia.collections[0].name", en: "Camaleonda (Mario Bellini)" },
        focus: { _k: "brand.bb-italia.collections[0].focus", en: "Interlocking tie-and-ring modular seating" },
        description: { _k: "brand.bb-italia.collections[0].description", en: "Iconic quilted polyurethane modules linking via cables and hooks to reshape into conversation islands, lounges or sweeping sofas seamlessly." },
      },
      {
        code: '02',
        name: { _k: "brand.bb-italia.collections[1].name", en: "Charles Sectional (Antonio Citterio)" },
        focus: { _k: "brand.bb-italia.collections[1].focus", en: "Signature inverted-L cast aluminum feet" },
        description: { _k: "brand.bb-italia.collections[1].description", en: "A benchmark for refined open-plan salons characterized by slim cantilevered frames, inverted L aluminum legs and clean horizontal geometry." },
      },
      {
        code: '03',
        name: { _k: "brand.bb-italia.collections[2].name", en: "Le Bambole & UP5_6 Archival Icons" },
        focus: { _k: "brand.bb-italia.collections[2].focus", en: "Compasso d’Oro sculptural accents & lounges" },
        description: { _k: "brand.bb-italia.collections[2].description", en: "Sculptural self-supporting padded silhouettes adding tactile softness inside travertine-and-glass villa corners." },
      },
    ],
    materialsAndTech: {
      heading: { _k: "brand.bb-italia.materialsAndTech.heading", en: "Steel cores, cold-foam & coastal fabrics" },
      intro: { _k: "brand.bb-italia.materialsAndTech.intro", en: "Internal steel frames and replaceable zippered upholstery ensure lasting silhouette integrity and flexible future textile refreshes." },
      specs: [
        {
          label: { _k: "brand.bb-italia.materialsAndTech.specs[0].label", en: "Steel & Molded Polyurethane" },
          value: { _k: "brand.bb-italia.materialsAndTech.specs[0].value", en: "High-resilience molded density retains crisp horizontal lines over multi-year salon service." },
        },
        {
          label: { _k: "brand.bb-italia.materialsAndTech.specs[1].label", en: "Sun-Resistant Upholstery" },
          value: { _k: "brand.bb-italia.materialsAndTech.specs[1].value", en: "Natural cotton-linen bouclé and treated hides vetted specifically for bright Dubai window exposures." },
        },
        {
          label: { _k: "brand.bb-italia.materialsAndTech.specs[2].label", en: "Terrace-Grade Outdoor Options" },
          value: { _k: "brand.bb-italia.materialsAndTech.specs[2].value", en: "Quick-dry reticulated outdoor cushions and marine textiles crafted for poolside Dubai cabanas." },
        },
        {
          label: { _k: "brand.bb-italia.materialsAndTech.specs[3].label", en: "Removable Tailored Covers" },
          value: { _k: "brand.bb-italia.materialsAndTech.specs[3].value", en: "Zippered paneling enables specialist off-site cleaning without disturbing solid frames." },
        },
      ],
    },
    applications: {
      heading: { _k: "brand.bb-italia.applications.heading", en: "Architectural placements across Dubai residences" },
      intro: { _k: "brand.bb-italia.applications.intro", en: "Anchor statement lounges, duplex terraces and sunlit open galleries with timeless sculptural lines." },
      spaces: [
        {
          title: { _k: "brand.bb-italia.applications.spaces[0].title", en: "Dual-Access Majestic Salons" },
          text: { _k: "brand.bb-italia.applications.spaces[0].text", en: "Camaleonda breaks up expansive 120 m² living volumes into intimate zones facing both fireplace art and sea vistas." },
        },
        {
          title: { _k: "brand.bb-italia.applications.spaces[1].title", en: "Linear Minimalist Living Rooms" },
          text: { _k: "brand.bb-italia.applications.spaces[1].text", en: "Charles sectionals float gracefully on slim metal feet above uninterrupted travertine slabs." },
        },
        {
          title: { _k: "brand.bb-italia.applications.spaces[2].title", en: "Master Suite Reading Corners" },
          text: { _k: "brand.bb-italia.applications.spaces[2].text", en: "Iconic sculptural armchair silhouettes bring gallery character to quiet corner lounges." },
        },
      ],
    },
    dubaiProcurement: {
      heading: { _k: "brand.bb-italia.dubaiProcurement.heading", en: "Full procurement & placement workflow" },
      intro: { _k: "brand.bb-italia.dubaiProcurement.intro", en: "Covering fabric lighting review, insured sea/air transit from Italy, UAE customs handling and white-glove fitting." },
      inclusions: [
        { _k: "brand.bb-italia.dubaiProcurement.inclusions[0]", en: "Lightfastness fabric & leather verification" },
        { _k: "brand.bb-italia.dubaiProcurement.inclusions[1]", en: "Elevator & corridor access dimensioning" },
        { _k: "brand.bb-italia.dubaiProcurement.inclusions[2]", en: "Insured freight from Milan to climate storage" },
        { _k: "brand.bb-italia.dubaiProcurement.inclusions[3]", en: "White-glove assembly & post-steaming placement" },
      ],
      steps: [
        {
          title: { _k: "brand.bb-italia.dubaiProcurement.steps[0].title", en: "Configuration & swatch approval" },
          text: { _k: "brand.bb-italia.dubaiProcurement.steps[0].text", en: "Select exact module codes and test fabric textures under your villa glass glazing." },
        },
        {
          title: { _k: "brand.bb-italia.dubaiProcurement.steps[1].title", en: "Factory allocation in Novedrate" },
          text: { _k: "brand.bb-italia.dubaiProcurement.steps[1].text", en: "Coordinate fabrication timeline synchronously with your interior finishing readiness." },
        },
        {
          title: { _k: "brand.bb-italia.dubaiProcurement.steps[2].title", en: "UAE logistics & air-conditioned storage" },
          text: { _k: "brand.bb-italia.dubaiProcurement.steps[2].text", en: "Clear Dubai customs and store securely away from humidity or site dust until final cleaning completes." },
        },
        {
          title: { _k: "brand.bb-italia.dubaiProcurement.steps[3].title", en: "Delivery, installation & handover" },
          text: { _k: "brand.bb-italia.dubaiProcurement.steps[3].text", en: "Lock Camaleonda rings cleanly, level Charles metal legs, steam textiles and clear packaging." },
        },
      ],
    },
    alternativeSlugs: ['minotti', 'molteni-c', 'poliform'],
    relatedServices: ['procurement', 'interior-design', 'turnkey-construction'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { _k: "brand.bb-italia.faq[0].q", en: "Is The Wall Building an official B&B Italia dealer?" },
        a: { _k: "brand.bb-italia.faq[0].a", en: "No — we do not claim official dealership status. As an independent full-cycle design-build and procurement contractor, we source genuine architectural pieces per your project schedule, clear customs and complete white-glove installation." },
      },
      {
        q: { _k: "brand.bb-italia.faq[1].q", en: "Can oversized modular sections fit inside Dubai high-rise service lifts?" },
        a: { _k: "brand.bb-italia.faq[1].a", en: "Yes. Because Camaleonda blocks unlink completely and Charles bases disassemble cleanly, our team verifies exact module carton sizes against your tower freight elevator specs before ordering." },
      },
      {
        q: { _k: "brand.bb-italia.faq[2].q", en: "Can spare removable upholstery sets be ordered upfront?" },
        a: { _k: "brand.bb-italia.faq[2].a", en: "Yes — most fabric lines offer factory-tailored spare cover sets so individual modules can be refreshed or deep-cleaned cleanly down the line." },
      },
    ],
  },
}

export default { ...brandsMap, ...batchPf2a, ...batchPf2b }

// Detailed 4-language editorial data for Kitchens published brands (Stage 1: Boffi, Bulthaup, Valcucine; Stage 2: SieMatic..Pedini)
import batchKt2a from './batches/kt-2a.js'
import batchKt2b from './batches/kt-2b.js'

const brandsMap = {
  boffi: {
    id: 'brand-boffi',
    slug: 'boffi',
    code: '11',
    name: 'Boffi',
    aliases: ['Boffi', 'Боффи', 'Боффі', 'بوفي'],
    publicationStatus: 'published',
    category: 'kitchens',
    categories: ['kitchens', 'sanitaryware'],
    founded: '1934',
    country: { _k: "brand.boffi.country", en: "Italy" },
    origin: { _k: "brand.boffi.origin", en: "Lentate sul Seveso (Milan), Italy · Founded 1934" },
    leadTime: { _k: "brand.boffi.leadTime", en: "16–22 weeks factory crafting, UAE shipping & fitting" },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: { _k: "brand.boffi.seo", en: {"title":"Boffi Luxury Kitchens in Dubai — MEP Engineering & Turnkey Fit-Out","description":"Specification, architectural rough-in alignment, European import and precision installation of Boffi Xila, Cove and Salinas kitchen systems in Dubai."} },
    heroTitle: { _k: "brand.boffi.heroTitle", en: "Boffi — architectural show kitchens engineered in Dubai" },
    heroText: { _k: "brand.boffi.heroText", en: "From recessed slab drainage inside island floors to stone mitre alignment and Gaggenau/Miele cavity tolerance checks, we manage Boffi kitchens under one contract." },
    history: {
      heading: { _k: "brand.boffi.history.heading", en: "Italian architectural minimalism since 1934" },
      lead: { _k: "brand.boffi.history.lead", en: "Originating as Piero Boffi’s Brianza workshop in 1934, the company pioneered built-in kitchen modularity—introducing Joe Colombo’s MoMA-featured Minikitchen (1963) and handleless Xila (1972)." },
      body: { _k: "brand.boffi.history.body", en: "Across luxury estates on Palm Jumeirah and Emirates Hills, architectural stone islands require zero visible plumbing trenches, calibrated under-island downdraft ventilation and crisp cavity clearances for integrated columns. We control structural slab penetrations before tiling while synchronizing show kitchens seamlessly with heavy-duty back-of-house wet kitchens." },
    },
    collections: [
      {
        code: '01',
        name: { _k: "brand.boffi.collections[0].name", en: "Xila Handleless Kitchen System" },
        focus: { _k: "brand.boffi.collections[0].focus", en: "Iconic recessed aluminum profile & continuous fronts" },
        description: { _k: "brand.boffi.collections[0].description", en: "Signature architectural restraint paired cleanly with hand-treated stainless steel, dark veneers and solid stone fronts." },
      },
      {
        code: '02',
        name: { _k: "brand.boffi.collections[1].name", en: "Cove (Zaha Hadid) & Salinas" },
        focus: { _k: "brand.boffi.collections[1].focus", en: "Sculpted cantilevered island profiles & modular metal tubing" },
        description: { _k: "brand.boffi.collections[1].description", en: "Statement islands featuring undulating chamfered Corian, natural marble slabs and lightweight structural framing." },
      },
      {
        code: '03',
        name: { _k: "brand.boffi.collections[2].name", en: "K14, Aprile & Architectural Bath Integration" },
        focus: { _k: "brand.boffi.collections[2].focus", en: "Beveled 30–45° edge detailing across kitchens & baths" },
        description: { _k: "brand.boffi.collections[2].description", en: "Angled edge profiles eliminating bulky handles, crafted in durable matte metals and stone compatible with master suites." },
      },
    ],
    materialsAndTech: {
      heading: { _k: "brand.boffi.materialsAndTech.heading", en: "Tactile finishes & GCC rough-in tolerances" },
      intro: { _k: "brand.boffi.materialsAndTech.intro", en: "Solid stone monoliths, architectural stainless steel worktops and touch lacquers require pre-screed MEP coordination and GCC-rated appliances." },
      specs: [
        {
          label: { _k: "brand.boffi.materialsAndTech.specs[0].label", en: "Slab Penetrations & Drainage" },
          value: { _k: "brand.boffi.materialsAndTech.specs[0].value", en: "Recessed screed water lines, power spurs and flat-duct downdraft exhaust coordinates mapped on site." },
        },
        {
          label: { _k: "brand.boffi.materialsAndTech.specs[1].label", en: "Zero-Protrusion Column Niches" },
          value: { _k: "brand.boffi.materialsAndTech.specs[1].value", en: "Plaster-flush pockets engineered around GCC 230V/50Hz refrigeration venting clearances." },
        },
        {
          label: { _k: "brand.boffi.materialsAndTech.specs[2].label", en: "Hand-Brushed Steel & Stone" },
          value: { _k: "brand.boffi.materialsAndTech.specs[2].value", en: "Hand-patinated steel, orbital titanium brass and sealed natural stone resisting culinary acidity." },
        },
        {
          label: { _k: "brand.boffi.materialsAndTech.specs[3].label", en: "GCC Power & Water Conditioning" },
          value: { _k: "brand.boffi.materialsAndTech.specs[3].value", en: "Coordinated DEWA isolator switches and UV/mineral water chillers directly behind wet-zone cabinetry." },
        },
      ],
    },
    applications: {
      heading: { _k: "brand.boffi.applications.heading", en: "Kitchen topologies delivered in Dubai" },
      intro: { _k: "brand.boffi.applications.intro", en: "Choreographing open dining islands cleanly alongside discreet pocket-door culinary zones." },
      spaces: [
        {
          title: { _k: "brand.boffi.applications.spaces[0].title", en: "Open-Salon Architectural Island" },
          text: { _k: "brand.boffi.applications.spaces[0].text", en: "Minimal monolithic island housing concealed induction and retractable taps aligned with living millwork." },
        },
        {
          title: { _k: "brand.boffi.applications.spaces[1].title", en: "Back-of-House Wet Kitchen Link" },
          text: { _k: "brand.boffi.applications.spaces[1].text", en: "Flush pass-through cabinetry connecting show dining directly to commercial-grade ventilation wet kitchens." },
        },
        {
          title: { _k: "brand.boffi.applications.spaces[2].title", en: "Terrace & Rooftop Entertainment Bars" },
          text: { _k: "brand.boffi.applications.spaces[2].text", en: "Weather-sealed AISI 316 marine steel modules serving shaded rooftop cabanas and terraces." },
        },
      ],
    },
    dubaiProcurement: {
      heading: { _k: "brand.boffi.dubaiProcurement.heading", en: "End-to-end engineering, shipping & assembly" },
      intro: { _k: "brand.boffi.dubaiProcurement.intro", en: "Integrated management across MEP blueprints, Italian cabinetry dispatch, countertop templating and appliance installation." },
      inclusions: [
        { _k: "brand.boffi.dubaiProcurement.inclusions[0]", en: "Full MEP point blueprint prior to screed" },
        { _k: "brand.boffi.dubaiProcurement.inclusions[1]", en: "Appliance cavity & marble slab templating" },
        { _k: "brand.boffi.dubaiProcurement.inclusions[2]", en: "Crating, UAE customs & buffered storage" },
        { _k: "brand.boffi.dubaiProcurement.inclusions[3]", en: "Certified fitting, stone jointing & testing" },
      ],
      steps: [
        {
          title: { _k: "brand.boffi.dubaiProcurement.steps[0].title", en: "MEP Blueprints & Site Rough-In" },
          text: { _k: "brand.boffi.dubaiProcurement.steps[0].text", en: "Issue drainage, electrical and ductwork points clearly before wall framing closes." },
        },
        {
          title: { _k: "brand.boffi.dubaiProcurement.steps[1].title", en: "Laser Sign-off & Italian Build" },
          text: { _k: "brand.boffi.dubaiProcurement.steps[1].text", en: "Run 3D laser checks over finished plaster/screed prior to Italian production release." },
        },
        {
          title: { _k: "brand.boffi.dubaiProcurement.steps[2].title", en: "Customs & Warehouse Buffer" },
          text: { _k: "brand.boffi.dubaiProcurement.steps[2].text", en: "Clear Dubai port customs cleanly and hold until house dust-free finishing completes." },
        },
        {
          title: { _k: "brand.boffi.dubaiProcurement.steps[3].title", en: "Installation, Stone Jointing & Testing" },
          text: { _k: "brand.boffi.dubaiProcurement.steps[3].text", en: "Assemble island structures plumb, join slab countertops cleanly, fit brassware and commission appliances." },
        },
      ],
    },
    alternativeSlugs: ['bulthaup', 'valcucine', 'poliform'],
    relatedServices: ['procurement', 'interior-design', 'engineering-systems'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { _k: "brand.boffi.faq[0].q", en: "Is The Wall Building an official Boffi dealer?" },
        a: { _k: "brand.boffi.faq[0].a", en: "No. We do not claim official factory dealership status. We act independently as a turnkey build, MEP and procurement studio organizing project specification, genuine European import and site installation." },
      },
      {
        q: { _k: "brand.boffi.faq[1].q", en: "When should kitchen rough-ins be locked during villa construction?" },
        a: { _k: "brand.boffi.faq[1].a", en: "Under-island water, drainage and floor exhaust routes must be locked prior to screed pour; final millimetre millwork manufacturing confirms right after plastering." },
      },
      {
        q: { _k: "brand.boffi.faq[2].q", en: "Do you coordinate Gaggenau or Miele appliances directly into Boffi plans?" },
        a: { _k: "brand.boffi.faq[2].a", en: "Yes. We specify and supply GCC-voltage (230V/50Hz) integrated appliances simultaneously so ventilation ducts, transformer bays and flush fronts align without gaps." },
      },
    ],
  },

  bulthaup: {
    id: 'brand-bulthaup',
    slug: 'bulthaup',
    code: '12',
    name: 'Bulthaup',
    aliases: ['Bulthaup', 'Бультхауп', 'Бультгауп', 'بولتوب'],
    publicationStatus: 'published',
    category: 'kitchens',
    categories: ['kitchens'],
    founded: '1949',
    country: { _k: "brand.bulthaup.country", en: "Germany" },
    origin: { _k: "brand.bulthaup.origin", en: "Bodenkirchen (Bavaria), Germany · Founded 1949" },
    leadTime: { _k: "brand.bulthaup.leadTime", en: "16–20 weeks Bavarian engineering & Dubai installation" },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: { _k: "brand.bulthaup.seo", en: {"title":"Bulthaup b3 & b2 Kitchen Systems in Dubai | The Wall Building","description":"Engineering wall-hung multi-function framing, European procurement and turnkey fit-out of Bulthaup b3 and b2 architectural kitchens across Dubai."} },
    heroTitle: { _k: "brand.bulthaup.heroTitle", en: "Bulthaup — Bavarian architectural kitchen engineering in Dubai" },
    heroText: { _k: "brand.bulthaup.heroText", en: "We align Bulthaup’s b3 floating steel wall system to structural villa masonry, coordinate aluminum–veneer finishes and execute laser-precise German fit-out on site." },
    history: {
      heading: { _k: "brand.bulthaup.history.heading", en: "Since 1949: Bavarian craft meets Otl Aicher ergonomics" },
      lead: { _k: "brand.bulthaup.history.lead", en: "Founded by Martin Bulthaup in 1949 in Lower Bavaria, the house partnered with Bauhaus-rooted theorist Otl Aicher to redefine human-scale culinary architecture through the b3 system." },
      body: { _k: "brand.bulthaup.history.body", en: "Installing a genuine Bulthaup b3 floating multi-function wall demands structural masonry or engineered subframe anchor calculations—standard drywall skins cannot sustain cantilevered base bays and aluminum shelving safely. Our site engineers audit wall composition and floor slab leveling months ahead of German container arrival." },
    },
    collections: [
      {
        code: '01',
        name: { _k: "brand.bulthaup.collections[0].name", en: "Bulthaup b3 Multi-Function Wall Architecture" },
        focus: { _k: "brand.bulthaup.collections[0].focus", en: "Structural load-bearing wall & floating aluminum–veneer fronts" },
        description: { _k: "brand.bulthaup.collections[0].description", en: "Signature hanging kitchen framing shifting plumbing, wiring and mechanical bays into a razor-clean functional wall spine." },
      },
      {
        code: '02',
        name: { _k: "brand.bulthaup.collections[1].name", en: "Bulthaup b2 Kitchen Workshop & Workbench" },
        focus: { _k: "brand.bulthaup.collections[1].focus", en: "Freestanding cabinetry chests & precision stainless workbenches" },
        description: { _k: "brand.bulthaup.collections[1].description", en: "Curated freestanding architectural chests paired with clean-lined islands suited for open Dubai penthouses." },
      },
      {
        code: '03',
        name: { _k: "brand.bulthaup.collections[2].name", en: "Bulthaup b Solitaire Open Living Elements" },
        focus: { _k: "brand.bulthaup.collections[2].focus", en: "Modular open-grid oak & matte black aluminum living plinths" },
        description: { _k: "brand.bulthaup.collections[2].description", en: "Architectural grids bridging dining, preparation and living room horizons smoothly." },
      },
    ],
    materialsAndTech: {
      heading: { _k: "brand.bulthaup.materialsAndTech.heading", en: "German anodized metals & structural engineering" },
      intro: { _k: "brand.bulthaup.materialsAndTech.intro", en: "Proprietary multi-layer aluminum-backed veneers, cold-rolled steel surfaces and custom functional interior boxes." },
      specs: [
        {
          label: { _k: "brand.bulthaup.materialsAndTech.specs[0].label", en: "Aluminum-Core Millwork" },
          value: { _k: "brand.bulthaup.materialsAndTech.specs[0].value", en: "Aluminum core layering prevents timber warping near dishwashers and chilled coastal windows." },
        },
        {
          label: { _k: "brand.bulthaup.materialsAndTech.specs[1].label", en: "Cantilever Wall Frame Spec" },
          value: { _k: "brand.bulthaup.materialsAndTech.specs[1].value", en: "Engineered steel subframing behind decorative plaster supports wall-hung modules effortlessly." },
        },
        {
          label: { _k: "brand.bulthaup.materialsAndTech.specs[2].label", en: "Custom Timber Prism Inserts" },
          value: { _k: "brand.bulthaup.materialsAndTech.specs[2].value", en: "Modular solid oak prisms lock tableware, knives and spice containers ergonomically in drawer interiors." },
        },
        {
          label: { _k: "brand.bulthaup.materialsAndTech.specs[3].label", en: "DEWA Access Behind Functional Panels" },
          value: { _k: "brand.bulthaup.materialsAndTech.specs[3].value", en: "Functional removable wall panels leave water isolation valves and power breakers safely accessible." },
        },
      ],
    },
    applications: {
      heading: { _k: "brand.bulthaup.applications.heading", en: "Architectural placements in Dubai homes" },
      intro: { _k: "brand.bulthaup.applications.intro", en: "Ideally suited for minimalist concrete-and-glass estates, waterfront penthouses and architect-designed sanctuaries." },
      spaces: [
        {
          title: { _k: "brand.bulthaup.applications.spaces[0].title", en: "Floating Wall Elevation Show Kitchens" },
          text: { _k: "brand.bulthaup.applications.spaces[0].text", en: "Continuous floor marble extends unobstructed beneath wall-mounted cabinets to magnify room breadth." },
        },
        {
          title: { _k: "brand.bulthaup.applications.spaces[1].title", en: "Chef-Ergonomic Preparation Islands" },
          text: { _k: "brand.bulthaup.applications.spaces[1].text", en: "Tuned counter depth, flush stainless wash wells and recessed task taps calibrated to culinary workflow." },
        },
        {
          title: { _k: "brand.bulthaup.applications.spaces[2].title", en: "Concealed Pocket Appliance Walls" },
          text: { _k: "brand.bulthaup.applications.spaces[2].text", en: "Pocket doors tuck flush inside cabinetry pockets to reveal concealed breakfast bars cleanly." },
        },
      ],
    },
    dubaiProcurement: {
      heading: { _k: "brand.bulthaup.dubaiProcurement.heading", en: "End-to-end Bavarian sourcing & installation" },
      intro: { _k: "brand.bulthaup.dubaiProcurement.intro", en: "Synchronizing Dubai structural backing framing cleanly with German manufacturing slots and certified site installation." },
      inclusions: [
        { _k: "brand.bulthaup.dubaiProcurement.inclusions[0]", en: "Load-bearing frame & backing wall design" },
        { _k: "brand.bulthaup.dubaiProcurement.inclusions[1]", en: "Flush MEP & DEWA service panel blueprints" },
        { _k: "brand.bulthaup.dubaiProcurement.inclusions[2]", en: "Freight into UAE port & dust-free storage" },
        { _k: "brand.bulthaup.dubaiProcurement.inclusions[3]", en: "Laser leveling, appliance commissioning & warranty" },
      ],
      steps: [
        {
          title: { _k: "brand.bulthaup.dubaiProcurement.steps[0].title", en: "Structural Wall Audit & MEP Spec" },
          text: { _k: "brand.bulthaup.dubaiProcurement.steps[0].text", en: "Coordinate concealed structural framing and MEP pipe drop coordinates well ahead of drywall closure." },
        },
        {
          title: { _k: "brand.bulthaup.dubaiProcurement.steps[1].title", en: "Post-Plaster Survey & German Release" },
          text: { _k: "brand.bulthaup.dubaiProcurement.steps[1].text", en: "Perform precision room measurement once wet trades finish before releasing Bavarian factory manufacture." },
        },
        {
          title: { _k: "brand.bulthaup.dubaiProcurement.steps[2].title", en: "UAE Shipping & Climate-Controlled Hold" },
          text: { _k: "brand.bulthaup.dubaiProcurement.steps[2].text", en: "Handle UAE customs clearance and protect brushed metals until painters leave site." },
        },
        {
          title: { _k: "brand.bulthaup.dubaiProcurement.steps[3].title", en: "Assembly & Precision Gap Alignment" },
          text: { _k: "brand.bulthaup.dubaiProcurement.steps[3].text", en: "Anchor load frame safely, level floating modules across uniform millimeter gaps and commission every bay." },
        },
      ],
    },
    alternativeSlugs: ['boffi', 'valcucine', 'gaggenau'],
    relatedServices: ['procurement', 'engineering-systems', 'interior-design'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { _k: "brand.bulthaup.faq[0].q", en: "Is The Wall Building an official Bulthaup franchise dealer?" },
        a: { _k: "brand.bulthaup.faq[0].a", en: "No. We operate independently as a full-cycle construction and procurement contractor—not an official dealer—executing engineering coordination, European sourcing, UAE logistics and turnkey installation." },
      },
      {
        q: { _k: "brand.bulthaup.faq[1].q", en: "Can villa drywall partitions support a wall-hung Bulthaup b3 kitchen?" },
        a: { _k: "brand.bulthaup.faq[1].a", en: "Unreinforced gypsum alone cannot hold cantilevered bays; our MEP and structural builders install certified steel floor-to-slab subframes behind the wall finish specifically for b3." },
      },
      {
        q: { _k: "brand.bulthaup.faq[2].q", en: "How long does Bulthaup engineering, import & fitting take in Dubai?" },
        a: { _k: "brand.bulthaup.faq[2].a", en: "The full timeline is roughly 16–20 weeks from post-plaster laser verification through Bavarian fabrication, UAE customs and finished site assembly." },
      },
    ],
  },

  valcucine: {
    id: 'brand-valcucine',
    slug: 'valcucine',
    code: '13',
    name: 'Valcucine',
    aliases: ['Valcucine', 'Валькучине', 'Валькучіне', 'فالكوتشيني'],
    publicationStatus: 'published',
    category: 'kitchens',
    categories: ['kitchens'],
    founded: '1980',
    country: { _k: "brand.valcucine.country", en: "Italy" },
    origin: { _k: "brand.valcucine.origin", en: "Pordenone (Friuli), Italy · Founded 1980" },
    leadTime: { _k: "brand.valcucine.leadTime", en: "14–18 weeks bespoke production & UAE import" },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: { _k: "brand.valcucine.seo", en: {"title":"Valcucine Italian Kitchens in Dubai — Artematica & New Logica | The Wall Building","description":"Specification, architectural pre-wiring and turnkey installation of lightweight Valcucine glass, marble and Invitrum aluminum kitchens in Dubai villas."} },
    heroTitle: { _k: "brand.valcucine.heroTitle", en: "Valcucine — architectural glass & lightweight ergonomics in Dubai" },
    heroText: { _k: "brand.valcucine.heroText", en: "We integrate deepened culinary worktops, New Logica balanced back-panel doors and glass/aluminum Invitrum bases into villa layouts across Dubai under single-team accountability." },
    history: {
      heading: { _k: "brand.valcucine.history.heading", en: "Dematerialization & precision glass engineering since 1980" },
      lead: { _k: "brand.valcucine.history.lead", en: "Founded in 1980 in Pordenone, Valcucine pioneered dematerialized aluminum framing (Invitrum), solvent-free assembly and balanced gravity-assisted ergonomics." },
      body: { _k: "brand.valcucine.history.body", en: "In coastal Dubai waterfront homes, glue-free Invitrum glass-and-aluminum structural boxes resist humidity spikes beneath sinks and dishwashers cleanly. Deepened 80 cm ergonomic countertops coupled with balanced counterweighted back-panels conceal small appliances quietly behind flush glass screens—verified early during our architectural MEP planning." },
    },
    collections: [
      {
        code: '01',
        name: { _k: "brand.valcucine.collections[0].name", en: "Artematica Seamless Glass & Stone" },
        focus: { _k: "brand.valcucine.collections[0].focus", en: "World’s first hidden-aluminum thin panel door architecture" },
        description: { _k: "brand.valcucine.collections[0].description", en: "Refined architectural volumes balancing hand-finished Vitrum glass, sintered surfaces and rounded edges." },
      },
      {
        code: '02',
        name: { _k: "brand.valcucine.collections[1].name", en: "Genius Loci Drawer-Craft & Precious Inlays" },
        focus: { _k: "brand.valcucine.collections[1].focus", en: "Bespoke front functional drawer inlaid in brass, marble & wood" },
        description: { _k: "brand.valcucine.collections[1].description", en: "Merging contemporary simplicity cleanly with ancient artisanal craftsmanship through signature beveled sculptural drawers." },
      },
      {
        code: '03',
        name: { _k: "brand.valcucine.collections[2].name", en: "New Logica Balanced Back-Panel System" },
        focus: { _k: "brand.valcucine.collections[2].focus", en: "Whisper-silent balanced lifting wall panels (no motors needed)" },
        description: { _k: "brand.valcucine.collections[2].description", en: "Flush balanced wall cavities holding utensils, power bars, bottle racks and lighting seamlessly out of sight." },
      },
    ],
    materialsAndTech: {
      heading: { _k: "brand.valcucine.materialsAndTech.heading", en: "Moisture-immune bases & zero-fatigue mechanics" },
      intro: { _k: "brand.valcucine.materialsAndTech.intro", en: "Combining zero-VOC aluminum frames around plumbing zones with long-life balanced lift kinematics." },
      specs: [
        {
          label: { _k: "brand.valcucine.materialsAndTech.specs[0].label", en: "Invitrum Aluminum–Glass Framing" },
          value: { _k: "brand.valcucine.materialsAndTech.specs[0].value", en: "Zero wood particle swelling under sinks, water filters and high-steam ovens." },
        },
        {
          label: { _k: "brand.valcucine.materialsAndTech.specs[1].label", en: "80 cm Deep Ergonomic Zones" },
          value: { _k: "brand.valcucine.materialsAndTech.specs[1].value", en: "Enables effortless rear functional storage without encroaching onto food preparation space." },
        },
        {
          label: { _k: "brand.valcucine.materialsAndTech.specs[2].label", en: "Gravity Counterweighted Lift Doors" },
          value: { _k: "brand.valcucine.materialsAndTech.specs[2].value", en: "Counterweights stop overhead doors safely at any angle without harsh rebound." },
        },
        {
          label: { _k: "brand.valcucine.materialsAndTech.specs[3].label", en: "Offset Utility Rough-In Check" },
          value: { _k: "brand.valcucine.materialsAndTech.specs[3].value", en: "Ensure drainage stops and electrical outlets fall outside vertical counterweight tracks." },
        },
      ],
    },
    applications: {
      heading: { _k: "brand.valcucine.applications.heading", en: "Architectural placements across UAE homes" },
      intro: { _k: "brand.valcucine.applications.intro", en: "Ideal for bright penthouse dining horizons and family estates demanding airy, ultra-clean surfaces." },
      spaces: [
        {
          title: { _k: "brand.valcucine.applications.spaces[0].title", en: "Glass-Clad Penthouse Kitchens" },
          text: { _k: "brand.valcucine.applications.spaces[0].text", en: "Matte Vitrum doors softly diffuse Dubai daylight while hiding everyday appliances behind sliding screens." },
        },
        {
          title: { _k: "brand.valcucine.applications.spaces[1].title", en: "Convertible Concealed Culinary Walls" },
          text: { _k: "brand.valcucine.applications.spaces[1].text", en: "Lower the balanced glass screen cleanly before guests arrive to transform prep areas into calm backdrop walls." },
        },
        {
          title: { _k: "brand.valcucine.applications.spaces[2].title", en: "Moisture-Proof Invitrum Prep Kitchens" },
          text: { _k: "brand.valcucine.applications.spaces[2].text", en: "100% aluminum-and-glass framing beneath wet basins eliminates timber decay permanently." },
        },
      ],
    },
    dubaiProcurement: {
      heading: { _k: "brand.valcucine.dubaiProcurement.heading", en: "Dubai workflow from CAD to commissioning" },
      intro: { _k: "brand.valcucine.dubaiProcurement.intro", en: "End-to-end verification across offset wall utilities, reinforced Italian glass crating, customs and precision counterbalance tuning." },
      inclusions: [
        { _k: "brand.valcucine.dubaiProcurement.inclusions[0]", en: "Utility clearance plan for New Logica counterweights" },
        { _k: "brand.valcucine.dubaiProcurement.inclusions[1]", en: "Vitrum glass & bronze finish curation on-site" },
        { _k: "brand.valcucine.dubaiProcurement.inclusions[2]", en: "Reinforced glass export crating & UAE clearance" },
        { _k: "brand.valcucine.dubaiProcurement.inclusions[3]", en: "Counterweight calibration & appliance fit-out" },
      ],
      steps: [
        {
          title: { _k: "brand.valcucine.dubaiProcurement.steps[0].title", en: "Offset Utility Rough-In Check" },
          text: { _k: "brand.valcucine.dubaiProcurement.steps[0].text", en: "Lock plumbing stop valves and socket height offsets so rear counterweight lanes stay unblocked." },
        },
        {
          title: { _k: "brand.valcucine.dubaiProcurement.steps[1].title", en: "Laser Survey & Pordenone Manufacturing" },
          text: { _k: "brand.valcucine.dubaiProcurement.steps[1].text", en: "Perform laser checks after plaster completion so delicate Vitrum glass fronts fit seamlessly." },
        },
        {
          title: { _k: "brand.valcucine.dubaiProcurement.steps[2].title", en: "Protected Sea/Air Transit & Dubai Storage" },
          text: { _k: "brand.valcucine.dubaiProcurement.steps[2].text", en: "Clear Dubai customs with zero crate tilt and hold safely until wet finishing ends." },
        },
        {
          title: { _k: "brand.valcucine.dubaiProcurement.steps[3].title", en: "Fitting & Counterweight Calibration" },
          text: { _k: "brand.valcucine.dubaiProcurement.steps[3].text", en: "Mount base framing plumb, balance silent New Logica walls and verify full lighting & water operation." },
        },
      ],
    },
    alternativeSlugs: ['boffi', 'bulthaup', 'poliform'],
    relatedServices: ['procurement', 'interior-design', 'engineering-systems'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { _k: "brand.valcucine.faq[0].q", en: "Is The Wall Building an official Valcucine dealer?" },
        a: { _k: "brand.valcucine.faq[0].a", en: "No. We do not claim official factory dealership status. We act independently as a turnkey build, MEP and procurement contractor arranging specification, European import and certified installation." },
      },
      {
        q: { _k: "brand.valcucine.faq[1].q", en: "Are Valcucine Vitrum glass doors durable for busy family villas?" },
        a: { _k: "brand.valcucine.faq[1].a", en: "Yes — factory-tempered safety glass backed by structured aluminum framing resists impact and heat safely while sealing corners cleanly against chipping." },
      },
      {
        q: { _k: "brand.valcucine.faq[2].q", en: "Why choose the aluminum Invitrum frame in Dubai?" },
        a: { _k: "brand.valcucine.faq[2].a", en: "Eliminating wood particle core around wet zones removes risk of moisture swelling under sinks while maintaining zero outgassing and lifelong dimensional alignment." },
      },
    ],
  },
}

export default { ...brandsMap, ...batchKt2a, ...batchKt2b }

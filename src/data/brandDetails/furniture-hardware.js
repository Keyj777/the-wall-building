// Detailed 4-language editorial data for Furniture Hardware published brands (Stage 1: Grass; Stage 3: Salice..Sugatsune)
import batchFh3a from './batches/fh-3a.js'

const brandsMap = {
  grass: {
    id: 'brand-grass',
    slug: 'grass',
    code: '20',
    name: 'Grass',
    aliases: ['Grass', 'GRASS', 'Грасс', 'غراس'],
    publicationStatus: 'published',
    category: 'furniture-hardware',
    categories: ['furniture-hardware'],
    founded: '1948',
    country: { _k: "brand.grass.country", en: "Austria" },
    origin: { _k: "brand.grass.origin", en: "Höchst (Vorarlberg), Austria · Founded 1948" },
    leadTime: { _k: "brand.grass.leadTime", en: "4–8 weeks integrated within bespoke joinery or bulk UAE supply" },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: { _k: "brand.grass.seo", en: {"title":"Grass Movement Systems (Vionaro & Tiomos) for Dubai Joinery | The Wall Building","description":"CNC fabrication, sourcing and turnkey joinery installation with Austrian Grass Vionaro V8/V13 metal drawers, Tiomos hinges and Kinvaro lifts in Dubai."} },
    heroTitle: { _k: "brand.grass.heroTitle", en: "Grass — Austrian precision Vionaro drawers & Tiomos hinges in Dubai" },
    heroText: { _k: "brand.grass.heroText", en: "We engineer CNC custom kitchens and walk-in islands around ultra-slim 8 mm / 13 mm Grass Vionaro drawers, Tiomos soft-close hinges and Dynapro concealed slides." },
    history: {
      heading: { _k: "brand.grass.history.heading", en: "Motion engineering crafted in Vorarlberg since 1948" },
      lead: { _k: "brand.grass.history.lead", en: "Established in 1948 in Höchst, Vorarlberg, Grass pioneered modern concealed cabinet hardware—bridging sculptural minimal geometry with heavy-duty Austrian mechanics." },
      body: { _k: "brand.grass.history.body", en: "In bespoke villa closets and show kitchens across Dubai, internal storage efficiency meets visual lightness through the razor-slim 8 mm solid steel Vionaro V8 drawer wall—eliminating plastic caps cleanly while sliding on high-load Dynapro undermount runners." },
    },
    collections: [
      {
        code: '01',
        name: { _k: "brand.grass.collections[0].name", en: "Vionaro V8 / V13 Metal Drawer Platforms" },
        focus: { _k: "brand.grass.collections[0].focus", en: "Cubist 90° edges with concealed inside/underside adjustment" },
        description: { _k: "brand.grass.collections[0].description", en: "Cubist metal-walled drawers providing clean inner sightlines matched gracefully to dark oak and stone interiors." },
      },
      {
        code: '02',
        name: { _k: "brand.grass.collections[1].name", en: "Tiomos Concealed Soft-Close Hinges" },
        focus: { _k: "brand.grass.collections[1].focus", en: "Integrated 3-stage damper tuning & 0.9 mm gap compatibility" },
        description: { _k: "brand.grass.collections[1].description", en: "Kinetic hinges allowing tight vertical architectural reveals cleanly across thick marble-clad or heavy solid timber doors." },
      },
      {
        code: '03',
        name: { _k: "brand.grass.collections[2].name", en: "Dynapro Slides & Kinvaro Lift Systems" },
        focus: { _k: "brand.grass.collections[2].focus", en: "Synchronized full-extension movement & vertical T-105 lifts" },
        description: { _k: "brand.grass.collections[2].description", en: "Whisper-silent synchronized wood drawer tracks supporting wide luxury vanity and island blocks smoothly." },
      },
    ],
    materialsAndTech: {
      heading: { _k: "brand.grass.materialsAndTech.heading", en: "CNC fabrication precision & coastal hardware resilience" },
      intro: { _k: "brand.grass.materialsAndTech.intro", en: "Austrian hardware realizes crisp gap accuracy solely when routed to CAD CNC tolerances and matched cleanly by door weight." },
      specs: [
        {
          label: { _k: "brand.grass.materialsAndTech.specs[0].label", en: "40 kg & 70 kg Heavy-Load Dynapro Rails" },
          value: { _k: "brand.grass.materialsAndTech.specs[0].value", en: "Rack-and-pinion rack stabilization prevents binding even on 1,400 mm wide flatware islands pushed off-center." },
        },
        {
          label: { _k: "brand.grass.materialsAndTech.specs[1].label", en: "All-Steel V8 Clean Aesthetics" },
          value: { _k: "brand.grass.materialsAndTech.specs[1].value", en: "Slimmer wall profile expands inside net storage capacity across bathroom vanities and watch closets." },
        },
        {
          label: { _k: "brand.grass.materialsAndTech.specs[2].label", en: "Mechanical Push-to-Open + Damper" },
          value: { _k: "brand.grass.materialsAndTech.specs[2].value", en: "Pure mechanical push-to-open plus soft-close damping inside smooth handleless wall cabinetry without wiring." },
        },
        {
          label: { _k: "brand.grass.materialsAndTech.specs[3].label", en: "Integrated Joinery CAD/CNC Prep" },
          value: { _k: "brand.grass.materialsAndTech.specs[3].value", en: "Import official Grass 3D CAD boring specifications directly into our cabinetry router toolpaths." },
        },
      ],
    },
    applications: {
      heading: { _k: "brand.grass.applications.heading", en: "Joinery zones outfitted with Grass in Dubai" },
      intro: { _k: "brand.grass.applications.intro", en: "Installed across turnkey villa kitchens, dressing rooms and backlit concealed utility walls." },
      spaces: [
        {
          title: { _k: "brand.grass.applications.spaces[0].title", en: "Boutique Closets & Velvet Watch Drawers" },
          text: { _k: "brand.grass.applications.spaces[0].text", en: "Anodized graphite drawer grids framing custom leather valet trays behind low-iron glass fronts." },
        },
        {
          title: { _k: "brand.grass.applications.spaces[1].title", en: "Handleless Island Kitchens & Pantries" },
          text: { _k: "brand.grass.applications.spaces[1].text", en: "Heavy-duty 70 kg undermount slides carry stacked stone cookware cleanly across expansive island cabinets." },
        },
        {
          title: { _k: "brand.grass.applications.spaces[2].title", en: "Custom Marble Vanities & Pocket Cabinets" },
          text: { _k: "brand.grass.applications.spaces[2].text", en: "Compact under-basin drawer cutouts accommodating wall plumbing neatly without compromising stability." },
        },
      ],
    },
    dubaiProcurement: {
      heading: { _k: "brand.grass.dubaiProcurement.heading", en: "Specification, CNC integration & UAE delivery" },
      intro: { _k: "brand.grass.dubaiProcurement.intro", en: "Supplying exact OEM Grass hardware batches cleanly or integrating them straight into our turnkey joinery production." },
      inclusions: [
        { _k: "brand.grass.dubaiProcurement.inclusions[0]", en: "OEM SKU load & hinge cup spec schedule" },
        { _k: "brand.grass.dubaiProcurement.inclusions[1]", en: "Direct Austrian sourcing & batch consolidation" },
        { _k: "brand.grass.dubaiProcurement.inclusions[2]", en: "Precision CNC drilling or contractor QA audits" },
        { _k: "brand.grass.dubaiProcurement.inclusions[3]", en: "Laser gap tuning & functional handover" },
      ],
      steps: [
        {
          title: { _k: "brand.grass.dubaiProcurement.steps[0].title", en: "Door Weight & Motion Spec Matrix" },
          text: { _k: "brand.grass.dubaiProcurement.steps[0].text", en: "Calculate hinge density and lift-arm tension forces accurately per door leaf size and core weight." },
        },
        {
          title: { _k: "brand.grass.dubaiProcurement.steps[1].title", en: "OEM Dispatch & Stock Verification" },
          text: { _k: "brand.grass.dubaiProcurement.steps[1].text", en: "Batch drawer walls, front brackets and damper clips identically ahead of cabinetry milling." },
        },
        {
          title: { _k: "brand.grass.dubaiProcurement.steps[2].title", en: "CNC Milling & Trial Workshop Assembly" },
          text: { _k: "brand.grass.dubaiProcurement.steps[2].text", en: "Bore hinge cups and rail screw patterns automatically in shop to eliminate on-site drill wobble." },
        },
        {
          title: { _k: "brand.grass.dubaiProcurement.steps[3].title", en: "Site Installation & 3D Gap Alignment" },
          text: { _k: "brand.grass.dubaiProcurement.steps[3].text", en: "Tune micro-adjustment screws uniformly across Vionaro fronts and verify quiet soft-close damping." },
        },
      ],
    },
    alternativeSlugs: ['blum', 'hettich', 'hafele'],
    relatedServices: ['furniture', 'procurement', 'interior-design'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { _k: "brand.grass.faq[0].q", en: "Do you sell Grass hardware in single retail pieces, or project procurement?" },
        a: { _k: "brand.grass.faq[0].a", en: "We do not operate a retail hardware counter. As a turnkey build and bespoke joinery firm, we source authentic factory hardware schedules per project or fabricate entire kitchens and closets cleanly around Grass systems." },
      },
      {
        q: { _k: "brand.grass.faq[1].q", en: "What makes Grass Vionaro V8 drawer walls special compared to standard systems?" },
        a: { _k: "brand.grass.faq[1].a", en: "Vionaro V8 uses an ultra-thin 8 mm solid welded steel drawer side with pure architectural geometry and zero visible plastic trim caps—maximizing usable drawer capacity." },
      },
      {
        q: { _k: "brand.grass.faq[2].q", en: "Can Grass Tiomos & Dynapro support heavy timber veneer or porcelain-clad fronts?" },
        a: { _k: "brand.grass.faq[2].a", en: "Yes — 70 kg Dynapro runners and heavy-duty Tiomos cup configurations handle tall timber or stone-laminated panels reliably when calculated to weight spec." },
      },
    ],
  },
}

export default { ...brandsMap, ...batchFh3a }

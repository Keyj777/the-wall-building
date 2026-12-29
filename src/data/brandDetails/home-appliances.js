// Detailed 4-language editorial data for Home Appliances published brands (Stage 1: Gaggenau; Stage 3: Miele..Liebherr; Stage 4: Siemens..Fisher & Paykel)
import batchHa3a from './batches/ha-3a.js'
import batchHa4a from './batches/ha-4a.js'

const brandsMap = {
  gaggenau: {
    id: 'brand-gaggenau',
    slug: 'gaggenau',
    code: '25',
    name: 'Gaggenau',
    aliases: ['Gaggenau', 'Гаггенау', 'جاجيناو', 'غاغيناو'],
    publicationStatus: 'published',
    category: 'home-appliances',
    categories: ['home-appliances'],
    founded: '1683',
    country: { _k: "brand.gaggenau.country", en: "Germany" },
    origin: { _k: "brand.gaggenau.origin", en: "Black Forest / Munich, Germany · Heritage since 1683" },
    leadTime: { _k: "brand.gaggenau.leadTime", en: "8–14 weeks GCC 230V/50Hz 400 & 200 Series supply & fit-out" },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: { _k: "brand.gaggenau.seo", en: {"title":"Gaggenau Built-In Kitchen Appliances (GCC Spec) in Dubai | The Wall Building","description":"Architectural specification, cavity ventilation planning and GCC-certified installation of Gaggenau 400 Series, 200 Series, EB 333 ovens and wine columns in Dubai."} },
    heroTitle: { _k: "brand.gaggenau.heroTitle", en: "Gaggenau — architectural culinary appliances (GCC Spec) in Dubai" },
    heroText: { _k: "brand.gaggenau.heroText", en: "We supply genuine 230V/50Hz GCC-rated Series 400, Series 200 and EB 333 units—aligning cavity heat dissipation, water filtration lines and downdraft exhausts seamlessly inside villa kitchens." },
    history: {
      heading: { _k: "brand.gaggenau.history.heading", en: "Since 1683: German ironworks heritage & culinary mastery" },
      lead: { _k: "brand.gaggenau.history.lead", en: "Dating back to a 1683 Black Forest hammer and nail forge, Gaggenau pioneered signature blue-enamel oven interiors and flush stainless architectural craftsmanship including the hand-assembled 90 cm EB 333." },
      body: { _k: "brand.gaggenau.history.body", en: "Inside modern handleless villas in Dubai, Series 400 ovens sit flush in solid walnut or stone-clad towers opening smoothly at one TFT touch, while Series 400 Vario cooktops and climate wine columns integrate cleanly—provided kitchen plinth ventilation shafts (200+ cm²) and pure water filters sit safely mapped behind cabinets." },
    },
    collections: [
      {
        code: '01',
        name: { _k: "brand.gaggenau.collections[0].name", en: "400 Series & Iconic 90cm EB 333 Oven" },
        focus: { _k: "brand.gaggenau.collections[0].focus", en: "Handleless auto-open doors, signature blue enamel & sous-vide" },
        description: { _k: "brand.gaggenau.collections[0].description", en: "Flagship fixed-water combi-steam ovens, warming vacuum drawers and monolithic culinary columns with stainless or solid glass finish." },
      },
      {
        code: '02',
        name: { _k: "brand.gaggenau.collections[1].name", en: "Vario 400 Cooktops & Downdraft Extraction" },
        focus: { _k: "brand.gaggenau.collections[1].focus", en: "Full-surface induction zones, teppanyaki grills & flush downdrafts" },
        description: { _k: "brand.gaggenau.collections[1].description", en: "Precision culinary islands assembled cleanly across full-zone induction and stainless knob fronts mounted through stone edges." },
      },
      {
        code: '03',
        name: { _k: "brand.gaggenau.collections[2].name", en: "Modular Cooling, Wine Climate & Espresso Columns" },
        focus: { _k: "brand.gaggenau.collections[2].focus", en: "Dual/triple humidity wine columns, stainless interiors & Push-to-Open" },
        description: { _k: "brand.gaggenau.collections[2].description", en: "Floor-integrated cooling walls incorporating dark anodized trim, ice makers and glare-free warm museum showcase lighting." },
      },
    ],
    materialsAndTech: {
      heading: { _k: "brand.gaggenau.materialsAndTech.heading", en: "Cavity Ventilation, DEWA Wiring & GCC Specs" },
      intro: { _k: "brand.gaggenau.materialsAndTech.intro", en: "Correct cabinet plinth vents, GCC 50 Hz compressor sizing and water sediment conditioning safeguard flagship appliance life." },
      specs: [
        {
          label: { _k: "brand.gaggenau.materialsAndTech.specs[0].label", en: "Verified GCC 50 Hz Appliance SKUs" },
          value: { _k: "brand.gaggenau.materialsAndTech.specs[0].value", en: "Zero grey-market US 60 Hz SKUs; every cooling column carries tropical/subtropical SN-T ambient capability." },
        },
        {
          label: { _k: "brand.gaggenau.materialsAndTech.specs[1].label", en: "200 cm² Cabinet Plinth Airflow Channels" },
          value: { _k: "brand.gaggenau.materialsAndTech.specs[1].value", en: "Ensure uninterrupted toe-kick intake and top canopy relief slots cleanly so fridge compressors never run hot." },
        },
        {
          label: { _k: "brand.gaggenau.materialsAndTech.specs[2].label", en: "Direct Water Supply & Floor Drain Routing" },
          value: { _k: "brand.gaggenau.materialsAndTech.specs[2].value", en: "Route shut-off valves and scale-reduction cartridges cleanly inside adjacent accessible lower cabinets." },
        },
        {
          label: { _k: "brand.gaggenau.materialsAndTech.specs[3].label", en: "Flush Cutouts & Dedicated DEWA Isolators" },
          value: { _k: "brand.gaggenau.materialsAndTech.specs[3].value", en: "Mill flush perimeter rebates accurately in stone islands alongside clearly labeled 20A/32A wall isolators." },
        },
      ],
    },
    applications: {
      heading: { _k: "brand.gaggenau.applications.heading", en: "Culinary suites integrated across Dubai villas" },
      intro: { _k: "brand.gaggenau.applications.intro", en: "Fusing precision German appliances smoothly inside Boffi, Bulthaup or our own bespoke architectural millwork." },
      spaces: [
        {
          title: { _k: "brand.gaggenau.applications.spaces[0].title", en: "Monolithic Show Kitchen Walls" },
          text: { _k: "brand.gaggenau.applications.spaces[0].text", en: "Handleless combi-steam ovens, espresso walls and warming drawers grouped cleanly in balanced columns." },
        },
        {
          title: { _k: "brand.gaggenau.applications.spaces[1].title", en: "Live Entertaining Cooking Islands" },
          text: { _k: "brand.gaggenau.applications.spaces[1].text", en: "Table-integrated extraction removes overhead rangehood bulk, leaving sea and skyline sightlines unbroken." },
        },
        {
          title: { _k: "brand.gaggenau.applications.spaces[2].title", en: "Bespoke Wine Cellars & Lounge Bars" },
          text: { _k: "brand.gaggenau.applications.spaces[2].text", en: "Low-vibration triple-climate oak-shelved wine towers presenting collections calmly through UV glass." },
        },
      ],
    },
    dubaiProcurement: {
      heading: { _k: "brand.gaggenau.dubaiProcurement.heading", en: "End-to-end GCC sourcing, MEP & commissioning" },
      intro: { _k: "brand.gaggenau.dubaiProcurement.intro", en: "Bridging kitchen cabinetry milling tolerances cleanly with GCC-verified supply, electrical/plumbing hookup and operational testing." },
      inclusions: [
        { _k: "brand.gaggenau.dubaiProcurement.inclusions[0]", en: "GCC voltage & DEWA breaker load audit" },
        { _k: "brand.gaggenau.dubaiProcurement.inclusions[1]", en: "Kitchen cabinetry cavity & vent blueprints" },
        { _k: "brand.gaggenau.dubaiProcurement.inclusions[2]", en: "Verified sourcing, export crating & Dubai storage" },
        { _k: "brand.gaggenau.dubaiProcurement.inclusions[3]", en: "Flush fitting, seam sealing & appliance commissioning" },
      ],
      steps: [
        {
          title: { _k: "brand.gaggenau.dubaiProcurement.steps[0].title", en: "Utility Rough-In & Ventilation Sizing" },
          text: { _k: "brand.gaggenau.dubaiProcurement.steps[0].text", en: "Issue exact recessed back-pocket power/drain positions outside rear appliance depth limits before tiling." },
        },
        {
          title: { _k: "brand.gaggenau.dubaiProcurement.steps[1].title", en: "GCC-Spec Procurement & Pre-Fit Check" },
          text: { _k: "brand.gaggenau.dubaiProcurement.steps[1].text", en: "Order appliances alongside dedicated stainless joiner trim kits, downdraft duct reducers and water kits." },
        },
        {
          title: { _k: "brand.gaggenau.dubaiProcurement.steps[2].title", en: "Stone Countertop Milling Coordination" },
          text: { _k: "brand.gaggenau.dubaiProcurement.steps[2].text", en: "Supply physical cooktop templates to stone CNC workshops cleanly before final slab edge routing." },
        },
        {
          title: { _k: "brand.gaggenau.dubaiProcurement.steps[3].title", en: "Installation, Flush Aligning & Start-Up Test" },
          text: { _k: "brand.gaggenau.dubaiProcurement.steps[3].text", en: "Level stainless hinges cleanly with surrounding doors, purge steam/ice water loops and test every burner." },
        },
      ],
    },
    alternativeSlugs: ['boffi', 'bulthaup', 'valcucine'],
    relatedServices: ['procurement', 'engineering-systems', 'furniture'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { _k: "brand.gaggenau.faq[0].q", en: "Is The Wall Building an official Gaggenau retailer?" },
        a: { _k: "brand.gaggenau.faq[0].a", en: "No. We operate independently as a full-cycle construction, MEP engineering and procurement firm without claiming official retail dealership—coordinating GCC-spec sourcing, rough-ins and turnkey fit-out cleanly." },
      },
      {
        q: { _k: "brand.gaggenau.faq[1].q", en: "Can Gaggenau Vario induction and downdraft units sit 100% flush with stone?" },
        a: { _k: "brand.gaggenau.faq[1].a", en: "Yes — flush-mount Vario and full-surface induction SKUs nest neatly inside CNC-milled perimeter steps sealed in high-temp silicone flush with the countertop plane." },
      },
      {
        q: { _k: "brand.gaggenau.faq[2].q", en: "What plumbing is required for fixed-water Gaggenau combi-steam ovens?" },
        a: { _k: "brand.gaggenau.faq[2].a", en: "Provide a cold supply isolation tap, scale-softening filter cartridge in an adjacent cabinet and dedicated high-temp (95°C) waste trap plumbing behind the cabinet spine." },
      },
    ],
  },
  ...batchHa3a,
  ...batchHa4a,
}

export default brandsMap

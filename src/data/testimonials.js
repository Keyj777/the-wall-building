/**
 * Geographic filter registry for the redesigned Testimonials section.
 * Empty categories (count === 0) are hidden automatically at render time.
 * Adding new countries (Czechia, Poland, etc.) requires data entries only.
 */
export const testimonialFilters = [
  {
    id: 'all',
    label: { _k: "core.testimonials.testimonialFilters[0].label", en: "All" },
  },
  {
    id: 'dubai',
    label: { _k: "core.testimonials.testimonialFilters[1].label", en: "Dubai" },
    countryCode: 'ae',
  },
  {
    id: 'abu-dhabi',
    label: { _k: "core.testimonials.testimonialFilters[2].label", en: "Abu Dhabi" },
    countryCode: 'ae',
  },
  {
    id: 'ch',
    label: { _k: "core.testimonials.testimonialFilters[3].label", en: "Switzerland" },
    countryCode: 'ch',
  },
  {
    id: 'es',
    label: { _k: "core.testimonials.testimonialFilters[4].label", en: "Spain" },
    countryCode: 'es',
  },
  {
    id: 'cz',
    label: { _k: "core.testimonials.testimonialFilters[5].label", en: "Czechia" },
    countryCode: 'cz',
  },
  {
    id: 'pl',
    label: { _k: "core.testimonials.testimonialFilters[6].label", en: "Poland" },
    countryCode: 'pl',
  },
  {
    id: 'other',
    label: { _k: "core.testimonials.testimonialFilters[7].label", en: "Other Locations" },
  },
]

/**
 * Confirmed client testimonials for production release (populate strictly
 * with verified client entries, permissions and real non-stock photos).
 */
export const verifiedTestimonials = []

/**
 * Existing published testimonials preserved untouched until client
 * confirmation and approval of section replacement (not auto-labeled verified).
 */
export const legacyTestimonials = [
  {
    quote: { _k: "core.testimonials.legacyTestimonials[0].quote", en: "They built our house near Málaga for almost a year. Twice the timeline shifted because of weather, but they warned us in advance — and they stayed within budget, which mattered most to me." },
    name: { _k: "core.testimonials.legacyTestimonials[0].name", en: "Olena Kravets" },
    role: { _k: "core.testimonials.legacyTestimonials[0].role", en: "House, Marbella" },
    photo: null,
  },
  {
    quote: { _k: "core.testimonials.legacyTestimonials[1].quote", en: "What I liked most was the Monday report with photos from the site. I could see where the money went and didn’t have to call the foreman every day." },
    name: { _k: "core.testimonials.legacyTestimonials[1].name", en: "Andrii Melnyk" },
    role: { _k: "core.testimonials.legacyTestimonials[1].role", en: "Company office, Madrid" },
    photo: null,
  },
  {
    quote: { _k: "core.testimonials.legacyTestimonials[2].quote", en: "I’ve worked with contractors for years, so I have something to compare to. At least here I didn’t have to redo anything after them, and small issues were solved on the spot." },
    name: { _k: "core.testimonials.legacyTestimonials[2].name", en: "Iryna Hordiienko" },
    role: { _k: "core.testimonials.legacyTestimonials[2].role", en: "Developer" },
    photo: null,
  },
  {
    quote: { _k: "core.testimonials.legacyTestimonials[3].quote", en: "My husband and I live in the UK and managed the project remotely. I was nervous about the distance at first, but biweekly video calls from the site sorted that out." },
    name: { _k: "core.testimonials.legacyTestimonials[3].name", en: "Kathryn Moore" },
    role: { _k: "core.testimonials.legacyTestimonials[3].role", en: "Villa, Costa del Sol" },
    photo: null,
  },
  {
    quote: { _k: "core.testimonials.legacyTestimonials[4].quote", en: "The flat renovation took three months, exactly as planned from the start. The one thing: the designer pushed for pricier bathroom tile, and she was right to." },
    name: { _k: "core.testimonials.legacyTestimonials[4].name", en: "Marco Rossi" },
    role: { _k: "core.testimonials.legacyTestimonials[4].role", en: "Apartment, Málaga" },
    photo: null,
  },
  {
    quote: { _k: "core.testimonials.legacyTestimonials[5].quote", en: "They handled the furniture procurement themselves — delivered and placed everything on schedule, no size mix-ups. For a leased showroom, that timing mattered a lot." },
    name: { _k: "core.testimonials.legacyTestimonials[5].name", en: "Nataliia Orlova" },
    role: { _k: "core.testimonials.legacyTestimonials[5].role", en: "Showroom, Madrid" },
    photo: null,
  },
  {
    quote: { _k: "core.testimonials.legacyTestimonials[6].quote", en: "I hired supervision separately since I already had my own builders. They came weekly and caught a waterproofing issue before the screed was even poured." },
    name: { _k: "core.testimonials.legacyTestimonials[6].name", en: "Sophie Bennett" },
    role: { _k: "core.testimonials.legacyTestimonials[6].role", en: "House, Marbella" },
    photo: null,
  },
  {
    quote: { _k: "core.testimonials.legacyTestimonials[7].quote", en: "We opened the restaurant six months ahead of the tourist season, as planned. The lighting was done as its own scenario, and it really shows in guests’ evening photos." },
    name: { _k: "core.testimonials.legacyTestimonials[7].name", en: "Javier Muñoz" },
    role: { _k: "core.testimonials.legacyTestimonials[7].role", en: "Restaurant, Málaga" },
    photo: null,
  },
  {
    quote: { _k: "core.testimonials.legacyTestimonials[8].quote", en: "We handed the clinic over in two phases so the first half was already seeing patients while the second was finished. Awkward for the crew, but we didn’t lose a single month of work." },
    name: { _k: "core.testimonials.legacyTestimonials[8].name", en: "Oleh Prykhodko" },
    role: { _k: "core.testimonials.legacyTestimonials[8].role", en: "Clinic, Valencia" },
    photo: null,
  },
  {
    quote: { _k: "core.testimonials.legacyTestimonials[9].quote", en: "What I feared most was “surprise” add-on charges — I’d heard stories from friends. The estimate never moved, except for one whim of mine: underfloor heating." },
    name: { _k: "core.testimonials.legacyTestimonials[9].name", en: "Diana Clarke" },
    role: { _k: "core.testimonials.legacyTestimonials[9].role", en: "Apartment, Málaga" },
    photo: null,
  },
  {
    quote: { _k: "core.testimonials.legacyTestimonials[10].quote", en: "They built our 40-seat office in three months while we were still in the old space. We moved over a weekend, and the team was working from the new office by Monday." },
    name: { _k: "core.testimonials.legacyTestimonials[10].name", en: "Ryan Foster" },
    role: { _k: "core.testimonials.legacyTestimonials[10].role", en: "Office, Barcelona" },
    photo: null,
  },
  {
    quote: { _k: "core.testimonials.legacyTestimonials[11].quote", en: "We redid the facade and roof on an old building downtown — with buildings like that there’s always a risk of finding something unexpected inside the walls. They found it, told us, and quoted it separately instead of quietly folding it into the bill." },
    name: { _k: "core.testimonials.legacyTestimonials[11].name", en: "Vsevolod Ishchenko" },
    role: { _k: "core.testimonials.legacyTestimonials[11].role", en: "Renovation, Seville" },
    photo: null,
  },
]

export const testimonials = legacyTestimonials

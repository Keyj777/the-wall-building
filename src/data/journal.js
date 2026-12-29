export const journalCategories = [
  { id: 'all', label: { _k: "core.journal.journalCategories[0].label", en: "All" } },
  { id: 'process', label: { _k: "core.journal.journalCategories[1].label", en: "Process" } },
  { id: 'design', label: { _k: "core.journal.journalCategories[2].label", en: "Design" } },
  { id: 'construction', label: { _k: "core.journal.journalCategories[3].label", en: "Construction" } },
]

const CAT = {
  process: { _k: "core.journal.posts[0].category", en: "Process" },
  design: { _k: "core.journal.posts[1].category", en: "Design" },
  construction: { _k: "core.journal.posts[2].category", en: "Construction" },
}

export const posts = [
  {
    slug: 'budget-without-surprises',
    cat: 'process',
    category: CAT.process,
    title: { _k: "core.journal.posts[0].title", en: "Why the final bill doubles — and how to avoid it" },
    excerpt: { _k: "core.journal.posts[0].excerpt", en: "Where “we’ll-add-it-later” charges come from, and why we don’t work that way." },
    date: '2026-05-12',
    read: 6,
    cover: '/img/hero-build.jpg',
    body: [
      { _k: "core.journal.posts[0].body[0]", en: "The classic story: you agree on one number, and by the end of the build it has doubled. Usually it’s not malice — just an estimate nobody really worked out up front, with a “we’ll figure it out as we go”." },
      { _k: "core.journal.posts[0].body[1]", en: "We can’t work like that. Before we start, we go through every line: materials, quantities, suppliers. Yes, the prep takes longer. But then you see what you’re paying for, instead of watching a number grow on its own." },
      { _k: "core.journal.posts[0].body[2]", en: "If something does change — say you want a different stone — we show the difference before buying, not after. A small thing, but budgets leak exactly on small things like this." },
    ],
  },
  {
    slug: 'light-in-interior',
    cat: 'design',
    category: CAT.design,
    title: { _k: "core.journal.posts[1].title", en: "Light matters more than furniture. Really" },
    excerpt: { _k: "core.journal.posts[1].excerpt", en: "Why lighting should be planned before plastering, not after the wallpaper is up." },
    date: '2026-04-02',
    read: 5,
    cover: '/img/int-6.jpg',
    body: [
      { _k: "core.journal.posts[1].body[0]", en: "You can buy expensive furniture and nice tiles, and the room will still look cheap. Often it’s the light: a single ceiling fixture flattens even a good interior." },
      { _k: "core.journal.posts[1].body[1]", en: "So we plan lighting scenes during rough works, while we can run the wiring and hidden light wherever it’s needed. Later it’s too late — nobody wants to chase a finished wall." },
      { _k: "core.journal.posts[1].body[2]", en: "A few scenes per room — task, evening, accent — and the space lives differently morning and night. It costs pennies next to decor, with a bigger effect." },
    ],
  },
  {
    slug: 'tech-supervision-why',
    cat: 'construction',
    category: CAT.construction,
    title: { _k: "core.journal.posts[2].title", en: "Why pay for supervision if you have a foreman" },
    excerpt: { _k: "core.journal.posts[2].excerpt", en: "A short take on where builders usually cut corners — and why you don’t see it right away." },
    date: '2026-02-20',
    read: 4,
    cover: '/img/hero-construction.jpg',
    body: [
      { _k: "core.journal.posts[2].body[0]", en: "Supervision is someone on your side who checks that what got built is exactly what’s in the project, exactly how. Not “fine overall”, but for real." },
      { _k: "core.journal.posts[2].body[1]", en: "Corners get cut almost always on what you can’t see: waterproofing, rebar, engineering joints. While it works, no questions. It surfaces in a year or two, when redoing costs the most." },
      { _k: "core.journal.posts[2].body[2]", en: "Our job is to catch these while they’re still cheap to fix. In our experience, supervision pays for itself on the first serious project." },
    ],
  },
  {
    slug: 'materials-that-age-well',
    cat: 'design',
    category: CAT.design,
    title: { _k: "core.journal.posts[3].title", en: "Materials that get better with age" },
    excerpt: { _k: "core.journal.posts[3].excerpt", en: "Why pricier is sometimes cheaper, if you count over ten years." },
    date: '2026-03-18',
    read: 5,
    cover: '/img/int-4.jpg',
    body: [
      { _k: "core.journal.posts[3].body[0]", en: "Some materials look perfect on handover day and awful a year later. Others are the opposite — stone, solid wood, brass — they gain character over time instead of wearing out." },
      { _k: "core.journal.posts[3].body[1]", en: "We’re for the second kind. Yes, it costs more up front. But once you count how many times you’ll redo the cheap option, the picture changes." },
      { _k: "core.journal.posts[3].body[2]", en: "So at the meeting we honestly show how a material will behave in five years — not just a pretty render." },
    ],
  },
  {
    slug: 'timeline-of-a-house',
    cat: 'construction',
    category: CAT.construction,
    title: { _k: "core.journal.posts[4].title", en: "How long a house actually takes to build" },
    excerpt: { _k: "core.journal.posts[4].excerpt", en: "Spoiler: not “in six months”. We break the real timeline down by stage." },
    date: '2026-01-28',
    read: 7,
    cover: '/img/hero-house.jpg',
    body: [
      { _k: "core.journal.posts[4].body[0]", en: "Most people expect a house “in one summer”. In practice one summer is, at best, a shell with a roof — and not always that." },
      { _k: "core.journal.posts[4].body[1]", en: "First the project and permits — a month or two that’s easy to underestimate. Then groundworks, structure, engineering, finishing. Each stage depends on the previous one; you can’t skip ahead." },
      { _k: "core.journal.posts[4].body[2]", en: "In total, a normal private house is 10–14 months of active work. An honest schedule won’t speed up the build, but it will save your nerves: you know what’s happening now and what’s next." },
    ],
  },
  {
    slug: 'one-contact-principle',
    cat: 'process',
    category: CAT.process,
    title: { _k: "core.journal.posts[5].title", en: "One phone number instead of five" },
    excerpt: { _k: "core.journal.posts[5].excerpt", en: "What goes wrong when several contractors are responsible for one site." },
    date: '2025-12-10',
    read: 4,
    cover: '/img/office-prohub.jpg',
    body: [
      { _k: "core.journal.posts[5].body[0]", en: "When there are five separate crews on site, nobody is actually responsible. The electricians point at the plasterers, they point at the suppliers, and you’re in the middle trying to figure out who’s to blame." },
      { _k: "core.journal.posts[5].body[1]", en: "We work differently: one manager, one schedule, one budget. Everything goes through them, not through a twenty-person group chat." },
      { _k: "core.journal.posts[5].body[2]", en: "It’s not only about convenience. Where the grey zones between contractors disappear, so does the money that usually falls into them." },
    ],
  },
]

export const getPost = (slug) => posts.find((p) => p.slug === slug)

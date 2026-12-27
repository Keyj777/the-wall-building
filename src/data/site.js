import { normalizeI18nLang } from '../lib/locale.js'

// Translatable strings are { uk, en, ru, ar } leaves resolved via useLocale().loc().
// Plain values (slugs, phone, images, numbers) stay as-is.

export const brand = {
  name: 'The Wall Building',
  since: 2012,
}

export const nav = [
  { to: '/about', key: 'about' },
  { to: '/services', key: 'services' },
  { to: '/procurement', key: 'procurement' },
  { to: '/projects', key: 'projects' },
  { to: '/team', key: 'team' },
  { to: '/journal', key: 'journal' },
  { to: '/estimate', key: 'estimate' },
  { to: '/contacts', key: 'contacts' },
]

export const contact = {
  phone: '+971 58 532 0771',
  whatsappNumber: '971585320771',
  email: 'info@thewallbuilding.com',
  addressUrl: 'https://www.google.com/maps/search/?api=1&query=I-Rise+Tower,+Barsha+Heights,+Dubai,+UAE',
  address: {
    uk: 'Office 3303, I-Rise Tower,\nBarsha Heights, Dubai, UAE',
    en: 'Office 3303, I-Rise Tower,\nBarsha Heights, Dubai, UAE',
    ru: 'Office 3303, I-Rise Tower,\nBarsha Heights, Dubai, UAE',
    ar: 'Office 3303, I-Rise Tower,\nBarsha Heights, Dubai, UAE',
  },
  hours: {
    uk: 'Пн–Пт, 10:00–20:00 · Сб, 10:00–18:00 · Нд — вихідний',
    en: 'Mon–Fri, 10:00–20:00 · Sat, 10:00–18:00 · Sun — closed',
    ru: 'Пн–Пт, 10:00–20:00 · Сб, 10:00–18:00 · Вс — выходной',
    ar: 'الإثنين – الجمعة، 10:00–20:00 · السبت، 10:00–18:00 · الأحد — عطلة',
  },
  socials: [
    { label: 'Telegram', short: 'TG', href: 'https://t.me/The_Wall_Building' },
    { label: 'WhatsApp', short: 'WA', href: 'https://wa.me/971585320771' },
  ],
}

const WHATSAPP_DEFAULTS = {
  uk: 'Вітаю! Хочу обговорити проєкт будівництва чи інтерʼєру в Дубаї з The Wall Building.',
  en: 'Hello! I would like to discuss a construction or interior fit-out project in Dubai with The Wall Building.',
  ru: 'Здравствуйте! Хочу обсудить проект строительства или дизайна в Дубае с The Wall Building.',
  ar: 'مرحباً، أرغب في مناقشة مشروع بناء أو تجديد أو تصميم داخلي في دبي مع شركة The Wall Building.',
}

export function getWhatsappUrl(lang = 'en', customText = '') {
  const code = normalizeI18nLang(lang)
  const text = customText || WHATSAPP_DEFAULTS[code] || WHATSAPP_DEFAULTS.en
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(text)}`
}

export const stats = [
  { value: 13, suffix: '', label: { uk: 'років на ринку', en: 'years in business', ru: 'лет на рынке', ar: 'عاماً من الخبرة الهندسية' } },
  { value: 700, suffix: '+', label: { uk: 'завершених обʼєктів', en: 'projects delivered', ru: 'завершённых объектов', ar: 'مشروعاً مُسلَّماً بالكامل' } },
  { value: 480, suffix: 'k', label: { uk: 'м² збудовано', en: 'm² built', ru: 'м² построено', ar: 'م² تم بناؤها وتنفيذها' } },
  { value: 64, suffix: '', label: { uk: 'людей у команді', en: 'people on the team', ru: 'человек в команде', ar: 'متخصصاً ومهندساً في الفريق' } },
]

export const clients = [
  'NOVATEK', 'ARRICANO', 'KOVALSKA', 'DIM GROUP', 'INTERGAL', 'SAGA', 'GREENOL', 'RIVERSIDE',
]

export const home = {
  hero: {
    kicker: {
      uk: 'Будівельна студія повного циклу · Дубай',
      en: 'Full-cycle construction studio · Dubai',
      ru: 'Строительная студия полного цикла · Дубай',
      ar: 'استوديو بناء وتصميم متكامل الخدمات · دبي',
    },
    title: {
      uk: ['Організація, управління', 'та нагляд за будівництвом'],
      en: ['Planning, management', 'and supervision of construction'],
      ru: ['Организация, управление', 'и надзор за строительством'],
      ar: ['تخطيط وإدارة المشاريع', 'والإشراف الهندسي على البناء'],
    },
    text: {
      uk: 'Будуємо житло й комерцію під ключ — і самі контролюємо якість, щоб вам не доводилось перевіряти за нами.',
      en: 'We build homes and commercial spaces turnkey — and check the quality ourselves, so you don’t have to.',
      ru: 'Строим жильё и коммерцию под ключ — и сами контролируем качество, чтобы вам не приходилось перепроверять за нами.',
      ar: 'نبني الفلل والوحدات السكنية والمشاريع التجارية تسليم على المفتاح، ونتولى ضبط الجودة بأنفسنا بأعلى المعايير.',
    },
    image: '/img/hero-palm-villa-1920-v1.webp',
    alt: {
      uk: 'Розкішна вілла на Palm Jumeirah у сутінках із панорамним басейном та видом на Dubai Marina',
      en: 'Palm Jumeirah luxury villa at twilight with infinity pool and Dubai Marina skyline',
      ru: 'Роскошная вилла на Palm Jumeirah в сумерках с панорамным бассейном и видом на Dubai Marina',
      ar: 'فيلا فاخرة في نخلة جميرا بدبي عند الغسق مع مسبح إنفينيتي وإطلالة على دبي مارينا',
    },
  },
  aboutTeaser: {
    kicker: { uk: 'Про студію', en: 'About the studio', ru: 'О студии', ar: 'عن الاستوديو' },
    title: {
      uk: 'Будуємо так, щоб не соромно було повернутись через 10 років',
      en: 'We build so it still holds up ten years later',
      ru: 'Строим так, чтобы не было стыдно вернуться через 10 лет',
      ar: 'نبني بجودة واستدامة تدومان لسنوات طويلة دون تنازلات',
    },
    text: {
      uk: 'The Wall Building — це інженери, архітектори й будівельники, які ведуть обʼєкт від першого ескізу до ключів. За бюджет, строки та якість відповідаємо ми, а не «субпідрядник субпідрядника».',
      en: 'The Wall Building is engineers, architects and builders who carry a project from the first sketch to the keys. The budget, the deadlines and the quality are on us — not on “the subcontractor’s subcontractor”.',
      ru: 'The Wall Building — это инженеры, архитекторы и строители, которые ведут объект от первого эскиза до ключей. За бюджет, сроки и качество отвечаем мы, а не «субподрядчик субподрядчика».',
      ar: 'تضم The Wall Building مهندسين ومعماريين ومقاولين يديرون المشروع من المخطط الأولي حتى تسليم المفاتيح؛ ونحن المسؤولون مباشرة عن الميزانية والجدول الزمني وجودة التنفيذ.',
    },
    image: '/img/int-1.jpg',
  },
}

export const cta = {
  kicker: { uk: 'Є проєкт на думці?', en: 'Got a project in mind?', ru: 'Есть проект на примете?', ar: 'هل تخططون لمشروع جديد؟' },
  title: { uk: 'Розкажіть, що плануєте', en: 'Tell us what you’re planning', ru: 'Расскажите, что планируете', ar: 'شاركونا رؤية مشروعكم القادم' },
  text: {
    uk: 'Залиште заявку — передзвонимо протягом робочого дня, без довгих анкет і навʼязливих менеджерів.',
    en: 'Leave a request — we’ll call back within a business day. No long forms, no pushy sales.',
    ru: 'Оставьте заявку — перезвоним в течение рабочего дня, без длинных анкет и навязчивых менеджеров.',
    ar: 'أرسلوا طلبكم وسنتواصل معكم خلال يوم عمل واحد لمناقشة المشروع بكل وضوح ومهنية ودون التزامات معقدة.',
  },
}

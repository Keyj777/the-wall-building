export const brandCategories = [
  {
    id: 'all',
    label: { uk: 'Усі напрями', en: 'All categories', ru: 'Все направления', ar: 'جميع التخصصات' },
  },
  {
    id: 'furniture',
    label: { uk: 'Меблі та інтерʼєри', en: 'Furniture & Living', ru: 'Мебель и интерьеры', ar: 'الأثاث والديكور الداخلي' },
  },
  {
    id: 'wellness-bath',
    label: { uk: 'Сантехніка та wellness', en: 'Bathrooms & Wellness', ru: 'Сантехника и wellness', ar: 'الحمامات والسبا المنزلي' },
  },
  {
    id: 'lighting',
    label: { uk: 'Архітектурне світло', en: 'Architectural Lighting', ru: 'Архитектурный свет', ar: 'الإضاءة المعمارية' },
  },
  {
    id: 'joinery-hardware',
    label: { uk: 'Фурнітура та столярка', en: 'Hardware & Joinery', ru: 'Фурнитура и кухни', ar: 'المفصلات والنجارة المعمارية' },
  },
]

export const brandsCatalog = {
  seo: {
    uk: {
      title: 'Бренди та матеріали — комплектація вілл у Дубаї під ключ',
      description: 'Підбір, специфікація, закупівля, логістика в ОАЕ та монтаж інтерʼєрних і інженерних рішень Minotti, Fendi Casa, Gessi, Flos, Blum, Hettich і Häfele у Дубаї.',
    },
    en: {
      title: 'Brands & Materials — Luxury Villa Procurement & Fit-Out in Dubai',
      description: 'Turnkey architectural specification, sourcing, UAE logistics and installation of Minotti, Fendi Casa, Gessi, Flos, Blum, Hettich and Häfele systems for Dubai estates.',
    },
    ru: {
      title: 'Бренды и материалы — комплектация вилл в Дубае под ключ',
      description: 'Подбор, спецификация, закупка, логистика в ОАЭ и профессиональный монтаж решений Minotti, Fendi Casa, Gessi, Flos, Blum, Hettich и Häfele для вилл и резиденций в Дубае.',
    },
    ar: {
      title: 'العلامات التجارية والمواد — توريد وتأثيث الفلل في دبي تسليم على المفتاح',
      description: 'إعداد المواصفات الفنية، التوريد المباشر من أوروبا، الشحن والتخليص الجمركي في الإمارات، والتركيب الاحترافي لمنتجات Minotti وFendi Casa وGessi وFlos وBlum وHettich وHäfele في دبي.',
    },
  },
  hero: {
    kicker: { uk: 'Каталог комплектації', en: 'Procurement catalog', ru: 'Каталог комплектации', ar: 'دليل العلامات والمواد' },
    title: {
      uk: 'Бренди та матеріали для проєктів у Дубаї',
      en: 'Brands & materials for Dubai residences',
      ru: 'Бренды и материалы для объектов в Дубае',
      ar: 'العلامات العالمية والمواد لمشاريع الفلل والقصور في دبي',
    },
    text: {
      uk: 'Беремо на себе весь цикл: від інженерного підбору за специфікацією та закупівлі в Європі до митного оформлення в ОАЕ, зберігання і чистового монтажу на обʼєкті.',
      en: 'End-to-end execution under one contract: from architectural specification and European sourcing to UAE customs clearance, climate-controlled storage and site installation.',
      ru: 'Берём на себя полный цикл: от подбора по ведомостям и закупки в Европе до растаможки в ОАЭ, хранения до готовности площадки и чистового монтажа на вилле.',
      ar: 'نتولى الدورة الكاملة ضمن عقد واحد: من التدقيق الهندسي والمواصفات الفنية والشراء من المصانع الأوروبية، إلى التخليص الجمركي في الإمارات والتخزين المكيّف والتركيب النهائي بالموقع.',
    },
    image: '/img/palm-jumeirah-11.jpg',
    imagePosition: '50% 45%',
  },
  pillars: [
    {
      num: '01',
      title: { uk: 'Специфікація без помилок', en: 'Technical spec alignment', ru: 'Спецификация без ошибок', ar: 'مطابقة فنية بلا أخطاء' },
      text: {
        uk: 'Звіряємо габарити, оздоблення, електричні виводи, вбудовані вузли й вузли примикання ще на стадії робочих креслень.',
        en: 'Dimensions, upholstery grades, MEP rough-ins, concealed bodies and tolerances are checked directly against construction drawings.',
        ru: 'Сверяем габариты, отделки, электрические выводы и закладные узлы ещё на этапе рабочей документации до заказа.',
        ar: 'نطابق المقاسات وخامات التنجيد ونقاط الكهرباء والسباكة والعلب المخفية مباشرة مع المخططات التنفيذية قبل إصدار أي طلب شراء.',
      },
    },
    {
      num: '02',
      title: { uk: 'Закупівля та консолідація', en: 'Sourcing & consolidation', ru: 'Закупка и консолидация', ar: 'التوريد وتوحيد الشحنات' },
      text: {
        uk: 'Формуємо єдину відомість закупівлі, контролюємо виробничі строки та обʼєднуємо позиції різних фабрик в один графік постачання.',
        en: 'Unified procurement schedules across furniture, sanitaryware, lighting and hardware, with factory milestone tracking and Consolidated freight.',
        ru: 'Формируем единую ведомость комплектации, контролируем сроки фабрик и объединяем позиции разных категорий в согласованный график.',
        ar: 'نوحد جداول المشتريات للأثاث والإضاءة والصحيات والإكسسوارات مع متابعة خطوط الإنتاج الأوروبية وتوحيد الشحن الدولي.',
      },
    },
    {
      num: '03',
      title: { uk: 'Логістика й митниця ОАЕ', en: 'UAE freight & warehousing', ru: 'Доставка и хранение в ОАЕ', ar: 'الشحن والجمارك في الإمارات' },
      text: {
        uk: 'Страхування, морська та авіадоставка в Дубай, проходження митниці й зберігання на складі з клімат-контролем до готовності обʼєкта.',
        en: 'Insured sea/air freight into Dubai, full customs handling and climate-controlled buffer warehousing synced with fit-out readiness.',
        ru: 'Страхование, морская и авиадоставка в Дубай, таможенная очистка и хранение на складе с климат-контролем до готовности отделки.',
        ar: 'شحن بحري وجوي مؤمَّن إلى دبي مع تخليص جمركي متكامل وتخزين في مستودعات مبردة وخالية من الغبار لحين جاهزية التشطيب.',
      },
    },
    {
      num: '04',
      title: { uk: 'Інженерний та чистовий монтаж', en: 'MEP integration & handover', ru: 'Инженерный и чистовой монтаж', ar: 'التركيب الهندسي والتسليم' },
      text: {
        uk: 'Власні бригади встановлюють вбудовані системи, світло, меблі та фурнітуру, налаштовують сценарії й здають обʼєкт під ключ.',
        en: 'In-house specialists execute recessed hardware rough-in, commissioning, assembly and white-glove placement under one warranty.',
        ru: 'Собственные команды выполняют монтаж встраиваемых систем, света, мебели и фурнитуры, настраивают узлы и сдают объект под ключ.',
        ar: 'تتولى فرقنا الهندسية تركيب التأسيسات المخفية والإضاءة الذكية والأثاث والمطابخ مع الفحص النهائي وضمان شامل على التنفيذ.',
      },
    },
  ],
  complianceNote: {
    uk: 'The Wall Building — незалежна будівельно-інжинірингова студія повного циклу. Ми підбираємо, закуповуємо за проєктною специфікацією, доставляємо та встановлюємо оригінальну продукцію європейських виробників на обʼєктах замовників у Дубаї та не заявляємо про статус ексклюзивного дилера або офіційного представництва.',
    en: 'The Wall Building is an independent full-cycle construction, fit-out and procurement contractor. We specify, source, import and install authentic European products to your project schedule in Dubai without claiming unverified official dealership or franchise status.',
    ru: 'The Wall Building — независимая строительно-инжиниринговая компания полного цикла. Мы подбираем по проекту, закупаем, доставляем и монтируем оригинальную продукцию европейских производителей на объектах в Дубае, не заявляя о статусе официального дилера или эксклюзивного представительства.',
    ar: 'شركة The Wall Building هي مقاول هندسي واستوديو تصميم وبناء مستقل متكامل الخدمات. نقوم بتحديد المواصفات، والشراء، والاستيراد، والتركيب لمنتجات أصلية من المصانع الأوروبية حسب جدول مشروعكم في دبي، دون الادعاء بأي صفة وكالة حصرية أو تمثيل تجاري غير معتمد.',
  },
  visualDisclaimer: {
    uk: 'Візуалізації та інтерʼєрні кадри демонструють стилістичний напрям і інженерну інтеграцію в резиденціях проєктів The Wall Building та не є каталожними фотографіями серійної продукції фабрик.',
    en: 'Architectural visualizations and project interiors illustrate stylistic direction and spatial integration by The Wall Building rather than an official manufacturer product catalog.',
    ru: 'Визуализации и интерьерные сцены иллюстрируют архитектурную эстетику и инженерную интеграцию в проектах The Wall Building и не выдаются за оригинальные каталожные фото продукции брендов.',
    ar: 'تعرض اللقطات المعمارية والمشاهد الداخلية التوجه التصميمي والتكامل الهندسي في مشاريع The Wall Building ولا تمثل صوراً كتالوجية رسمية صادرة عن المصانع.',
  },
}

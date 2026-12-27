/**
 * Localized FAQ data (12 items) with structured paragraphs, internal links,
 * international service geography block, and matching Schema.org FAQPage JSON-LD builder.
 *
 * Paragraph segment format:
 *   string | { text: string, to?: string, href?: string }
 */

export const faq = [
  {
    id: 'cost',
    q: {
      ru: 'Сколько стоит строительство или ремонт под ключ?',
      en: 'How much does turnkey construction or renovation cost?',
      uk: 'Скільки коштує будівництво або ремонт під ключ?',
    },
    paragraphs: {
      ru: [
        ['Стоимость зависит от площади объекта, сложности проекта, выбранных материалов и уровня отделки. Мы подготавливаем индивидуальную детализированную смету с учётом ваших пожеланий и бюджета.'],
        ['Для предварительной оценки стоимости вы можете воспользоваться нашим ', { text: 'онлайн-калькулятором', to: '/estimate' }, '.'],
      ],
      en: [
        ['The cost depends on the property area, architectural complexity, selected materials, and finish level. We prepare an individual, itemised estimate tailored to your requirements and budget.'],
        ['For a preliminary cost estimate, you can use our ', { text: 'online calculator', to: '/estimate' }, '.'],
      ],
      uk: [
        ['Вартість залежить від площі обʼєкта, складності проєкту, обраних матеріалів і рівня оздоблення. Ми готуємо індивідуальний деталізований кошторис з урахуванням ваших побажань і бюджету.'],
        ['Для попередньої оцінки вартості ви можете скористатися нашим ', { text: 'онлайн-калькулятором', to: '/estimate' }, '.'],
      ],
    },
  },
  {
    id: 'services',
    q: {
      ru: 'Какие услуги вы предоставляете?',
      en: 'What services do you provide?',
      uk: 'Які послуги ви надаєте?',
    },
    paragraphs: {
      ru: [
        [
          'Мы сопровождаем ',
          { text: 'проекты полного цикла', to: '/services' },
          ' — от разработки архитектурной концепции и ',
          { text: 'дизайна интерьера', to: '/services/interior-design' },
          ' до ',
          { text: 'строительства, ремонта', to: '/services/turnkey-construction' },
          ', ',
          { text: 'инженерных работ', to: '/services/engineering' },
          ', ',
          { text: 'комплектации мебелью', to: '/services/furniture' },
          ' и финальной сдачи объекта.',
        ],
      ],
      en: [
        [
          'We deliver ',
          { text: 'full-cycle projects', to: '/services' },
          ' — from architectural concept and ',
          { text: 'interior design', to: '/services/interior-design' },
          ' to ',
          { text: 'construction and renovation', to: '/services/turnkey-construction' },
          ', ',
          { text: 'engineering works', to: '/services/engineering' },
          ', ',
          { text: 'furniture fit-out', to: '/services/furniture' },
          ', and final project handover.',
        ],
      ],
      uk: [
        [
          'Ми супроводжуємо ',
          { text: 'проєкти повного циклу', to: '/services' },
          ' — від розробки архітектурної концепції та ',
          { text: 'дизайну інтерʼєру', to: '/services/interior-design' },
          ' до ',
          { text: 'будівництва, ремонту', to: '/services/turnkey-construction' },
          ', ',
          { text: 'інженерних робіт', to: '/services/engineering' },
          ', ',
          { text: 'комплектації меблями', to: '/services/furniture' },
          ' та фінальної здачі обʼєкта.',
        ],
      ],
    },
  },
  {
    id: 'single-service',
    q: {
      ru: 'Можно ли заказать отдельную услугу?',
      en: 'Can I order a single service?',
      uk: 'Чи можна замовити окрему послугу?',
    },
    paragraphs: {
      ru: [
        ['Да. Вы можете заказать как комплексную реализацию проекта, так и отдельные услуги, включая проектирование, дизайн интерьера, ремонт, меблирование и управление строительными работами.'],
      ],
      en: [
        ['Yes. You can commission full turnkey delivery or choose individual services — including architectural planning, interior design, renovation, furnishing, and construction project management.'],
      ],
      uk: [
        ['Так. Ви можете замовити як комплексну реалізацію проєкту, так і окремі послуги — включно з проєктуванням, дизайном інтерʼєру, ремонтом, меблюванням та управлінням будівельними роботами.'],
      ],
    },
  },
  {
    id: 'geography',
    q: {
      ru: 'Работаете ли вы за пределами Дубая?',
      en: 'Do you work outside Dubai?',
      uk: 'Чи працюєте ви за межами Дубая?',
    },
    paragraphs: {
      ru: [
        ['Да. THE WALL BUILDING реализует проекты в Объединённых Арабских Эмиратах и Европе. Мы работаем с частной и коммерческой недвижимостью, включая квартиры, виллы, пентхаусы, загородные резиденции и коммерческие пространства.'],
      ],
      en: [
        ['Yes. THE WALL BUILDING delivers projects across the United Arab Emirates and Europe. We work with residential and commercial properties — including apartments, villas, penthouses, country residences, and commercial spaces.'],
      ],
      uk: [
        ['Так. THE WALL BUILDING реалізує проєкти в Обʼєднаних Арабських Еміратах та Європі. Ми працюємо з приватною та комерційною нерухомістю, включно з квартирами, віллами, пентхаусами, заміськими резиденціями та комерційними просторами.'],
      ],
    },
    geography: {
      heading: {
        ru: 'География нашей работы',
        en: 'Our geography',
        uk: 'Географія нашої роботи',
      },
      countries: [
        {
          code: 'ae',
          name: {
            ru: 'Объединённые Арабские Эмираты',
            en: 'United Arab Emirates',
            uk: 'Обʼєднані Арабські Емірати',
          },
          cities: [
            { name: { ru: 'Дубай', en: 'Dubai', uk: 'Дубай' } },
            { name: { ru: 'Абу-Даби', en: 'Abu Dhabi', uk: 'Абу-Дабі' } },
            { name: { ru: 'Шарджа', en: 'Sharjah', uk: 'Шарджа' } },
            { name: { ru: 'Рас-эль-Хайма', en: 'Ras Al Khaimah', uk: 'Рас-ель-Хайма' } },
            { name: { ru: 'Аджман', en: 'Ajman', uk: 'Аджман' } },
            { name: { ru: 'Фуджейра', en: 'Fujairah', uk: 'Фуджейра' } },
            { name: { ru: 'Умм-эль-Кайвайн', en: 'Umm Al Quwain', uk: 'Умм-ель-Кайвайн' } },
          ],
        },
        {
          code: 'es',
          name: {
            ru: 'Испания',
            en: 'Spain',
            uk: 'Іспанія',
          },
          cities: [
            { name: { ru: 'Марбелья', en: 'Marbella', uk: 'Марбелья' }, districts: 'Golden Mile, Sierra Blanca, Nueva Andalucía, Puerto Banús' },
            { name: { ru: 'Бенахавис', en: 'Benahavís', uk: 'Бенахавіс' }, districts: 'La Zagaleta, El Madroñal' },
            { name: { ru: 'Эстепона', en: 'Estepona', uk: 'Естепона' }, districts: 'New Golden Mile' },
            { name: { ru: 'Сотогранде', en: 'Sotogrande', uk: 'Сотогранде' } },
            { name: { ru: 'Малага', en: 'Málaga', uk: 'Малага' } },
          ],
        },
        {
          code: 'ch',
          wide: true,
          name: {
            ru: 'Швейцария',
            en: 'Switzerland',
            uk: 'Швейцарія',
          },
          cities: [
            { name: { ru: 'Цюрих', en: 'Zurich', uk: 'Цюрих' }, districts: 'Zürichberg, Küsnacht, Zollikon' },
            { name: { ru: 'Женева', en: 'Geneva', uk: 'Женева' }, districts: 'Cologny, Vandœuvres, Collonge-Bellerive' },
            { name: { ru: 'Лозанна', en: 'Lausanne', uk: 'Лозанна' }, districts: 'Ouchy, Pully, Lutry' },
            { name: { ru: 'Лугано', en: 'Lugano', uk: 'Лугано' }, districts: 'Castagnola, Collina d’Oro, Paradiso' },
            { name: { ru: 'Монтрё', en: 'Montreux', uk: 'Монтре' }, districts: 'Montreux, Clarens' },
            { name: { ru: 'Санкт-Мориц', en: 'St. Moritz', uk: 'Санкт-Моріц' }, districts: 'St. Moritz, Suvretta' },
            { name: { ru: 'Гштад', en: 'Gstaad', uk: 'Гштад' }, districts: 'Gstaad, Saanen' },
            { name: { ru: 'Вербье', en: 'Verbier', uk: 'Вербʼє' } },
            { name: { ru: 'Церматт', en: 'Zermatt', uk: 'Церматт' } },
            { name: { ru: 'Люцерн', en: 'Lucerne', uk: 'Люцерн' }, districts: 'Meggen, Weggis' },
          ],
        },
        {
          code: 'cz',
          name: {
            ru: 'Чехия',
            en: 'Czech Republic',
            uk: 'Чехія',
          },
          cities: [
            { name: { ru: 'Прага', en: 'Prague', uk: 'Прага' } },
          ],
        },
        {
          code: 'pl',
          name: {
            ru: 'Польша',
            en: 'Poland',
            uk: 'Польща',
          },
          cities: [
            { name: { ru: 'Варшава', en: 'Warsaw', uk: 'Варшава' } },
            { name: { ru: 'Краков', en: 'Kraków', uk: 'Краків' } },
            { name: { ru: 'Вроцлав', en: 'Wrocław', uk: 'Вроцлав' } },
            { name: { ru: 'Гданьск', en: 'Gdańsk', uk: 'Гданськ' } },
          ],
        },
      ],
      note: {
        ru: 'Возможность реализации проектов в других странах и городах рассматривается индивидуально.',
        en: 'Projects in other countries and cities are considered on an individual basis.',
        uk: 'Можливість реалізації проєктів в інших країнах і містах розглядається індивідуально.',
      },
    },
  },
  {
    id: 'timeline',
    q: {
      ru: 'Сколько времени занимает реализация проекта?',
      en: 'How long does a project take to complete?',
      uk: 'Скільки часу займає реалізація проєкту?',
    },
    paragraphs: {
      ru: [
        ['Сроки зависят от масштаба объекта, сложности технических решений, необходимых согласований и сроков поставки материалов.'],
        ['Перед началом работ мы формируем подробный календарный график с основными этапами реализации проекта.'],
      ],
      en: [
        ['Timelines depend on the scale of the property, complexity of engineering solutions, required approvals, and material delivery lead times.'],
        ['Before work begins, we establish a detailed project schedule mapping out every key delivery stage.'],
      ],
      uk: [
        ['Терміни залежать від масштабу обʼєкта, складності технічних рішень, необхідних погоджень і строків постачання матеріалів.'],
        ['Перед початком робіт ми формуємо детальний календарний графік з основними етапами реалізації проєкту.'],
      ],
    },
  },
  {
    id: 'warranty',
    q: {
      ru: 'Предоставляете ли вы гарантию на выполненные работы?',
      en: 'Do you provide a warranty on completed works?',
      uk: 'Чи надаєте ви гарантію на виконані роботи?',
    },
    paragraphs: {
      ru: [
        ['Да. Гарантийные обязательства, сроки и условия обслуживания фиксируются в договоре и зависят от категории выполненных работ, установленного оборудования и используемых материалов.'],
      ],
      en: [
        ['Yes. Warranty coverage, durations, and aftercare terms are specified in the contract and depend on the scope of construction works, installed equipment, and materials used.'],
      ],
      uk: [
        ['Так. Гарантійні зобовʼязання, строки та умови обслуговування фіксуються в договорі й залежать від категорії виконаних робіт, встановленого обладнання та використаних матеріалів.'],
      ],
    },
  },
  {
    id: 'remote',
    q: {
      ru: 'Можно ли реализовать проект дистанционно?',
      en: 'Can a project be managed remotely?',
      uk: 'Чи можна реалізувати проєкт дистанційно?',
    },
    paragraphs: {
      ru: [
        ['Да. Вы можете находиться в любой точке мира.'],
        ['Мы организуем дистанционное согласование проектных решений, предоставляем фото- и видеоотчёты, контролируем выполнение работ и информируем вас о ходе реализации проекта на каждом этапе.'],
      ],
      en: [
        ['Yes. You can be located anywhere in the world.'],
        ['We coordinate remote approvals for design and technical decisions, provide regular photo and video reports, supervise on-site execution, and keep you updated throughout every stage.'],
      ],
      uk: [
        ['Так. Ви можете перебувати в будь-якій точці світу.'],
        ['Ми організовуємо дистанційне погодження проєктних рішень, надаємо фото- та відеозвіти, контролюємо виконання робіт і інформуємо вас про перебіг реалізації проєкту на кожному етапі.'],
      ],
    },
  },
  {
    id: 'ready-design',
    q: {
      ru: 'Работаете ли вы с готовыми дизайн-проектами?',
      en: 'Do you work with existing design projects?',
      uk: 'Чи працюєте ви з готовими дизайн-проєктами?',
    },
    paragraphs: {
      ru: [
        ['Да. Мы реализуем проекты, разработанные сторонними архитекторами и дизайнерами.'],
        ['Перед началом работ наши специалисты изучают техническую документацию, оценивают возможность реализации решений и при необходимости предлагают варианты оптимизации бюджета и строительных процессов.'],
      ],
      en: [
        ['Yes. We execute projects prepared by external architects and interior designers.'],
        ['Before commencing site works, our specialists review the technical documentation, verify buildability, and propose budget and construction optimisations where beneficial.'],
      ],
      uk: [
        ['Так. Ми реалізуємо проєкти, розроблені сторонніми архітекторами та дизайнерами.'],
        ['Перед початком робіт наші спеціалісти вивчають технічну документацію, оцінюють можливість реалізації рішень і за потреби пропонують варіанти оптимізації бюджету та будівельних процесів.'],
      ],
    },
  },
  {
    id: 'permits',
    q: {
      ru: 'Помогаете ли вы с согласованиями и разрешениями?',
      en: 'Do you assist with approvals and permits?',
      uk: 'Чи допомагаєте ви з погодженнями та дозволами?',
    },
    paragraphs: {
      ru: [
        ['Да. Мы сопровождаем процесс подготовки необходимой технической документации и получения согласований с застройщиками, управляющими компаниями и профильными инстанциями в рамках проекта.'],
        ['Объём сопровождения определяется индивидуально с учётом расположения объекта и местных требований.'],
      ],
      en: [
        ['Yes. We assist with preparing technical documentation and securing approvals from master developers, building management, and relevant authorities within your project scope.'],
        ['The exact scope of permitting support is defined individually based on property location and local regulations.'],
      ],
      uk: [
        ['Так. Ми супроводжуємо процес підготовки необхідної технічної документації та отримання погоджень із забудовниками, керуючими компаніями й профільними інстанціями в межах проєкту.'],
        ['Обсяг супроводу визначається індивідуально з урахуванням розташування обʼєкта та місцевих вимог.'],
      ],
    },
  },
  {
    id: 'procurement',
    q: {
      ru: 'Занимаетесь ли вы подбором и поставкой мебели?',
      en: 'Do you handle furniture sourcing and supply?',
      uk: 'Чи займаєтесь ви підбором і постачанням меблів?',
    },
    paragraphs: {
      ru: [
        ['Да. Мы предоставляем услуги полной комплектации объектов мебелью, освещением, сантехникой, отделочными материалами, фурнитурой и предметами интерьера.'],
        ['Благодаря доступу к европейским фабрикам и поставщикам мы можем предложить индивидуальные условия закупки и специальные цены на продукцию премиальных брендов в рамках направления ', { text: 'Brands & Materials', to: '/services/procurement' }, '.'],
        ['Мы сопровождаем процесс от подбора и согласования продукции до организации поставки, ', { text: 'установки мебели', to: '/services/furniture' }, ' и финальной комплектации объекта.'],
      ],
      en: [
        ['Yes. We deliver complete FF&E procurement — sourcing furniture, lighting, sanitaryware, architectural finishes, hardware, and interior decor.'],
        ['With direct access to European factories and suppliers, we arrange bespoke purchasing terms and preferred pricing on luxury brands via our ', { text: 'Brands & Materials', to: '/services/procurement' }, ' procurement service.'],
        ['We oversee every step from product specification and approval to logistics, ', { text: 'custom furniture installation', to: '/services/furniture' }, ', and final styling.'],
      ],
      uk: [
        ['Так. Ми надаємо послуги повної комплектації обʼєктів меблями, освітленням, сантехнікою, оздоблювальними матеріалами, фурнітурою та предметами інтерʼєру.'],
        ['Завдяки доступу до європейських фабрик і постачальників ми можемо запропонувати індивідуальні умови закупівлі та спеціальні ціни на продукцію преміальних брендів у напрямі ', { text: 'Brands & Materials', to: '/services/procurement' }, '.'],
        ['Ми супроводжуємо процес від підбору та погодження продукції до організації постачання, ', { text: 'встановлення меблів', to: '/services/furniture' }, ' та фінальної комплектації обʼєкта.'],
      ],
    },
  },
  {
    id: 'budget',
    q: {
      ru: 'Как контролируется бюджет проекта?',
      en: 'How is the project budget controlled?',
      uk: 'Як контролюється бюджет проєкту?',
    },
    paragraphs: {
      ru: [
        ['Перед началом реализации мы подготавливаем детализированную смету с разбивкой по категориям работ, материалов и оборудования.'],
        ['Все дополнительные работы и изменения бюджета предварительно согласовываются с заказчиком. Такой подход позволяет сохранять прозрачность расходов на протяжении всего проекта.'],
      ],
      en: [
        ['Before project execution starts, we prepare an itemised budget broken down across all categories of work, materials, and equipment.'],
        ['Any additional scope or budget variations are agreed in advance with the client — ensuring complete financial transparency throughout delivery.'],
      ],
      uk: [
        ['Перед початком реалізації ми готуємо деталізований кошторис із розбивкою за категоріями робіт, матеріалів і обладнання.'],
        ['Усі додаткові роботи та зміни бюджету попередньо погоджуються із замовником. Такий підхід дозволяє зберігати прозорість витрат протягом усього проєкту.'],
      ],
    },
  },
  {
    id: 'start',
    q: {
      ru: 'С чего начать сотрудничество?',
      en: 'How do we get started?',
      uk: 'З чого почати співпрацю?',
    },
    paragraphs: {
      ru: [
        ['Оставьте ', { text: 'заявку на сайте', to: '/contacts' }, ' или свяжитесь с нами через ', { text: 'WhatsApp', href: 'https://wa.me/971585320771' }, '.'],
        ['Мы обсудим ваш проект, расположение объекта, пожелания, предполагаемый бюджет и сроки реализации, после чего определим дальнейшие этапы сотрудничества и подготовим индивидуальное предложение.'],
      ],
      en: [
        ['Leave a ', { text: 'request on our website', to: '/contacts' }, ' or message us via ', { text: 'WhatsApp', href: 'https://wa.me/971585320771' }, '.'],
        ['We will discuss your project scope, property location, preferences, indicative budget, and timeline — then define the next steps and prepare a tailored proposal.'],
      ],
      uk: [
        ['Залиште ', { text: 'заявку на сайті', to: '/contacts' }, ' або звʼяжіться з нами через ', { text: 'WhatsApp', href: 'https://wa.me/971585320771' }, '.'],
        ['Ми обговоримо ваш проєкт, розташування обʼєкта, побажання, орієнтовний бюджет і терміни реалізації, після чого визначимо подальші етапи співпраці та підготуємо індивідуальну пропозицію.'],
      ],
    },
  },
]

const resolveLocale = (lang) => {
  const code = String(lang || 'uk').toLowerCase()
  if (code.startsWith('en')) return 'en'
  if (code.startsWith('ru')) return 'ru'
  return 'uk'
}

const paragraphsToText = (paragraphs = []) =>
  paragraphs
    .map((parts) => parts.map((part) => (typeof part === 'string' ? part : part.text)).join(''))
    .join(' ')

const itemToPlainAnswer = (item, lng) => {
  const paragraphsText = paragraphsToText(item.paragraphs[lng] || item.paragraphs.uk)
  if (!item.geography) return paragraphsText

  const geo = item.geography
  const heading = geo.heading[lng] || geo.heading.uk
  const countriesText = geo.countries
    .map((c) => {
      const countryName = c.name[lng] || c.name.uk
      const citiesText = c.cities
        .map((city) => {
          const cityName = city.name[lng] || city.name.uk
          return city.districts ? `${cityName} (${city.districts})` : cityName
        })
        .join(', ')
      return `${countryName}: ${citiesText}`
    })
    .join('; ')
  const note = geo.note[lng] || geo.note.uk

  return `${paragraphsText} ${heading}: ${countriesText}. ${note}`
}

/**
 * Generates Schema.org FAQPage node matching the exact visible FAQ items for the given language.
 */
export const buildFaqPageNode = (lang) => {
  const lng = resolveLocale(lang)
  return {
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.q[lng] || item.q.uk,
      acceptedAnswer: {
        '@type': 'Answer',
        text: itemToPlainAnswer(item, lng),
      },
    })),
  }
}

export const buildFaqJsonLd = (lang) => ({
  '@context': 'https://schema.org',
  ...buildFaqPageNode(lang),
})

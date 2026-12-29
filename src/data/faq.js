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
      ar: 'كم تبلغ تكلفة البناء أو التجديد تسليم على المفتاح؟',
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
      ar: [
        ['تعتمد التكلفة على مساحة العقار، ومدى تعقيد الأعمال المعمارية والهندسية، والمواد المختارة ومستوى التشطيبات. نُعدّ لكم مقايسة تفصيلية ومخصصة بالكامل وفق متطلباتكم وميزانيتكم.'],
        ['وللحصول على تقدير مبدئي سريع للتكلفة، يمكنكم استخدام ', { text: 'حاسبة التكلفة التقديرية عبر الإنترنت', to: '/estimate' }, '.'],
      ],
    },
  },
  {
    id: 'services',
    q: {
      ru: 'Какие услуги вы предоставляете?',
      en: 'What services do you provide?',
      uk: 'Які послуги ви надаєте?',
      ar: 'ما هي الخدمات التي تقدمونها في The Wall Building؟',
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
      ar: [
        [
          'نقدم ',
          { text: 'مشاريع متكاملة الخدمات', to: '/services' },
          ' — بدءاً من إعداد التصور المعماري و',
          { text: 'التصميم الداخلي', to: '/services/interior-design' },
          '، مروراً بأعمال ',
          { text: 'البناء والتجديد الشامل', to: '/services/turnkey-construction' },
          ' و',
          { text: 'الأنظمة الهندسية والمنازل الذكية', to: '/services/engineering' },
          '، وصولاً إلى ',
          { text: 'تصنيع وتوريد الأثاث', to: '/services/furniture' },
          ' والتسليم النهائي على المفتاح.',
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
      ar: 'هل يمكن التعاقد على خدمة واحدة فقط بشكل منفصل؟',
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
      ar: [
        ['نعم، بكل تأكيد. يمكنكم طلب التنفيذ المتكامل على المفتاح أو التعاقد على خدمة محددة فقط، مثل التصميم الداخلي أو الإشراف الهندسي المستقل أو التجديد أو التأثيث وتوريد المواد.'],
      ],
    },
  },
  {
    id: 'geography',
    q: {
      ru: 'Работаете ли вы за пределами Дубая?',
      en: 'Do you work outside Dubai?',
      uk: 'Чи працюєте ви за межами Дубая?',
      ar: 'هل تنفذون مشاريع خارج إمارة دبي؟',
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
      ar: [
        ['نعم، تنفذ شركة THE WALL BUILDING مشاريعها في جميع أنحاء دولة الإمارات العربية المتحدة وفي عدة دول أوروبية، وتشمل العقارات السكنية الفاخرة من فلل وبنتهاوس وشقق، إلى جانب المكاتب والمساحات التجارية.'],
      ],
    },
    geography: {
      heading: {
        ru: 'География нашей работы',
        en: 'Our geography',
        uk: 'Географія нашої роботи',
        ar: 'نطاق عملنا الجغرافي',
      },
      countries: [
        {
          code: 'ae',
          name: {
            ru: 'Объединённые Арабские Эмираты',
            en: 'United Arab Emirates',
            uk: 'Обʼєднані Арабські Емірати',
            ar: 'الإمارات العربية المتحدة',
          },
          cities: [
            { name: { ru: 'Дубай', en: 'Dubai', uk: 'Дубай', ar: 'دبي' } },
            { name: { ru: 'Абу-Даби', en: 'Abu Dhabi', uk: 'Абу-Дабі', ar: 'أبوظبي' } },
            { name: { ru: 'Шарджа', en: 'Sharjah', uk: 'Шарджа', ar: 'الشارقة' } },
            { name: { ru: 'Рас-эль-Хайма', en: 'Ras Al Khaimah', uk: 'Рас-ель-Хайма', ar: 'رأس الخيمة' } },
            { name: { ru: 'Аджман', en: 'Ajman', uk: 'Аджман', ar: 'عجمان' } },
            { name: { ru: 'Фуджейра', en: 'Fujairah', uk: 'Фуджейра', ar: 'الفجيرة' } },
            { name: { ru: 'Умм-эль-Кайвайн', en: 'Umm Al Quwain', uk: 'Умм-ель-Кайвайн', ar: 'أم القيوين' } },
          ],
        },
        {
          code: 'es',
          name: {
            ru: 'Испания',
            en: 'Spain',
            uk: 'Іспанія',
            ar: 'إسبانيا',
          },
          cities: [
            { name: { ru: 'Марбелья', en: 'Marbella', uk: 'Марбелья', ar: 'ماربيا' }, districts: 'Golden Mile, Sierra Blanca, Nueva Andalucía, Puerto Banús' },
            { name: { ru: 'Бенахавис', en: 'Benahavís', uk: 'Бенахавіс', ar: 'بينهافيس' }, districts: 'La Zagaleta, El Madroñal' },
            { name: { ru: 'Эстепона', en: 'Estepona', uk: 'Естепона', ar: 'إيستيبونا' }, districts: 'New Golden Mile' },
            { name: { ru: 'Сотогранде', en: 'Sotogrande', uk: 'Сотогранде', ar: 'سوتوغراند' } },
            { name: { ru: 'Малага', en: 'Málaga', uk: 'Малага', ar: 'ملقة' } },
          ],
        },
        {
          code: 'ch',
          wide: true,
          name: {
            ru: 'Швейцария',
            en: 'Switzerland',
            uk: 'Швейцарія',
            ar: 'سويسرا',
          },
          cities: [
            { name: { ru: 'Цюрих', en: 'Zurich', uk: 'Цюрих', ar: 'زيورخ' }, districts: 'Zürichberg, Küsnacht, Zollikon' },
            { name: { ru: 'Женева', en: 'Geneva', uk: 'Женева', ar: 'جنيف' }, districts: 'Cologny, Vandœuvres, Collonge-Bellerive' },
            { name: { ru: 'Лозанна', en: 'Lausanne', uk: 'Лозанна', ar: 'لوزان' }, districts: 'Ouchy, Pully, Lutry' },
            { name: { ru: 'Лугано', en: 'Lugano', uk: 'Лугано', ar: 'لوغانو' }, districts: 'Castagnola, Collina d’Oro, Paradiso' },
            { name: { ru: 'Монтрё', en: 'Montreux', uk: 'Монтре', ar: 'مونترو' }, districts: 'Montreux, Clarens' },
            { name: { ru: 'Санкт-Мориц', en: 'St. Moritz', uk: 'Санкт-Моріц', ar: 'سانت موريتز' }, districts: 'St. Moritz, Suvretta' },
            { name: { ru: 'Гштад', en: 'Gstaad', uk: 'Гштад', ar: 'غشتاد' }, districts: 'Gstaad, Saanen' },
            { name: { ru: 'Вербье', en: 'Verbier', uk: 'Вербʼє', ar: 'فيربييه' } },
            { name: { ru: 'Церматт', en: 'Zermatt', uk: 'Церматт', ar: 'زيرمات' } },
            { name: { ru: 'Люцерн', en: 'Lucerne', uk: 'Люцерн', ar: 'لوسيرن' }, districts: 'Meggen, Weggis' },
          ],
        },
        {
          code: 'cz',
          name: {
            ru: 'Чехия',
            en: 'Czech Republic',
            uk: 'Чехія',
            ar: 'جمهورية التشيك',
          },
          cities: [
            { name: { ru: 'Прага', en: 'Prague', uk: 'Прага', ar: 'براغ' } },
          ],
        },
        {
          code: 'pl',
          name: {
            ru: 'Польша',
            en: 'Poland',
            uk: 'Польща',
            ar: 'بولندا',
          },
          cities: [
            { name: { ru: 'Варшава', en: 'Warsaw', uk: 'Варшава', ar: 'وارسو' } },
            { name: { ru: 'Краков', en: 'Kraków', uk: 'Краків', ar: 'كراكوف' } },
            { name: { ru: 'Вроцлав', en: 'Wrocław', uk: 'Вроцлав', ar: 'فروتسواف' } },
            { name: { ru: 'Гданьск', en: 'Gdańsk', uk: 'Гданськ', ar: 'غدانسك' } },
          ],
        },
      ],
      note: {
        ru: 'Возможность реализации проектов в других странах и городах рассматривается индивидуально.',
        en: 'Projects in other countries and cities are considered on an individual basis.',
        uk: 'Можливість реалізації проєктів в інших країнах і містах розглядається індивідуально.',
        ar: 'تُدرس إمكانية تنفيذ المشاريع في دول ومدن أخرى بشكل فردي وفق طبيعة المشروع.',
      },
    },
  },
  {
    id: 'timeline',
    q: {
      ru: 'Сколько времени занимает реализация проекта?',
      en: 'How long does a project take to complete?',
      uk: 'Скільки часу займає реалізація проєкту?',
      ar: 'كم تستغرق مدة تنفيذ المشروع وتسليمه؟',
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
      ar: [
        ['تعتمد المدة الزمنية على مساحة العقار، وتعقيد المتطلبات الهندسية، والموافقات الرسمية المطلوبة، ومواعيد توريد المواد من المصانع.'],
        ['قبل مباشرة العمل نضع جدولاً زمنياً تفصيلياً يوضح كافة المراحل الرئيسية وتواريخ الاستلام المرحلي.'],
      ],
    },
  },
  {
    id: 'warranty',
    q: {
      ru: 'Предоставляете ли вы гарантию на выполненные работы?',
      en: 'Do you provide a warranty on completed works?',
      uk: 'Чи надаєте ви гарантію на виконані роботи?',
      ar: 'هل تقدمون ضماناً على الأعمال المنفذة؟',
    },
    paragraphs: {
      ru: [
        ['Да. Гарантийные обязательства, сроки и условия обслуживания фиксируются в договоре, зависят от категории выполненных работ, установленного оборудования и подробно описаны в разделе ', { text: 'Гарантии', to: '/guarantees' }, '.'],
      ],
      en: [
        ['Yes. Warranty coverage, durations, and aftercare terms are specified in the contract depending on construction scope, equipment, and material specifications — see our ', { text: 'Guarantees & UAE compliance', to: '/guarantees' }, ' page for details.'],
      ],
      uk: [
        ['Так. Гарантійні зобовʼязання, строки та умови обслуговування фіксуються в договорі, залежать від категорії робіт і обладнання та детально викладені у розділі ', { text: 'Гарантії', to: '/guarantees' }, '.'],
      ],
      ar: [
        ['نعم. يتم توثيق التزامات الضمان ومدد التغطية وشروط الصيانة بوضوح في العقد الرسمي، مع استعراض كافة الشروط والاعتمادات في صفحة ', { text: 'الضمانات والجودة', to: '/guarantees' }, '.'],
      ],
    },
  },
  {
    id: 'remote',
    q: {
      ru: 'Можно ли реализовать проект дистанционно?',
      en: 'Can a project be managed remotely?',
      uk: 'Чи можна реалізувати проєкт дистанційно?',
      ar: 'هل يمكن متابعة وتنفيذ المشروع عن بُعد إذا كنت خارج الدولة؟',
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
      ar: [
        ['نعم، يمكنكم إدارة المشروع وتنفيذه بسلاسة من أي مكان في العالم.'],
        ['ننظم اعتماد المخططات والعينات عن بُعد، ونزودكم بتقارير دورية بالصور والفيديو وجولات ميدانية مباشرة لمتابعة كل مرحلة من مراحل التنفيذ خطوة بخطوة.'],
      ],
    },
  },
  {
    id: 'ready-design',
    q: {
      ru: 'Работаете ли вы с готовыми дизайн-проектами?',
      en: 'Do you work with existing design projects?',
      uk: 'Чи працюєте ви з готовими дизайн-проєктами?',
      ar: 'هل تنفذون مشاريع وفق تصاميم جاهزة أعدّها مكتب تصميم آخر؟',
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
      ar: [
        ['نعم، نقوم بتنفيذ المشاريع المصممة من قِبل مكاتب معمارية أو استوديوهات تصميم خارجية بكل دقة.'],
        ['قبل البدء يراجع مهندسونا الرسومات الفنية بالكامل للتحقق من القابلية التنفيذية والتنسيق الهندسي واقتراح حلول تحسّن التكلفة وكفاءة التنفيذ عند الحاجة.'],
      ],
    },
  },
  {
    id: 'permits',
    q: {
      ru: 'Помогаете ли вы с согласованиями и разрешениями?',
      en: 'Do you assist with approvals and permits?',
      uk: 'Чи допомагаєте ви з погодженнями та дозволами?',
      ar: 'هل تساعدون في استخراج الموافقات والتصاريح الهندسية الرسمية؟',
    },
    paragraphs: {
      ru: [
        ['Да. В рамках услуги ', { text: 'Управление строительством', to: '/services/project-management' }, ' мы сопровождаем подготовку технической документации и получение разрешений (NOC) в Dubai Municipality (DM), Trakhees, DDA, DEWA, Civil Defence, а также у застройщиков Emaar и Nakheel.'],
        ['Объём сопровождения определяется индивидуально с учётом локации объекта и регламентов конкретной свободной зоны или комьюнити.'],
      ],
      en: [
        ['Yes. As part of our ', { text: 'Construction Management', to: '/services/project-management' }, ' scope, we coordinate technical drawings and NOC approvals across Dubai Municipality (DM), Trakhees, DDA, DEWA, Civil Defence, as well as master developers such as Emaar and Nakheel.'],
        ['The exact scope of permitting support is defined individually based on community regulations and authority jurisdiction.'],
      ],
      uk: [
        ['Так. У межах послуги ', { text: 'Управління проєктом', to: '/services/project-management' }, ' ми супроводжуємо підготовку технічної документації та отримання дозволів (NOC) у Dubai Municipality (DM), Trakhees, DDA, DEWA, Civil Defence, а також у девелоперів Emaar та Nakheel.'],
        ['Обсяг супроводу визначається індивідуально з урахуванням розташування обʼєкта та регламентів комʼюніті.'],
      ],
      ar: [
        ['نعم. ضمن خدمة ', { text: 'إدارة المشاريع الهندسية', to: '/services/project-management' }, ' نواكب إعداد المخططات واستخراج تصاريح عدم الممانعة (NOC) والموافقات من بلدية دبي (DM) وتراخيس وهيئة تطوير دبي (DDA) وDEWA والدفاع المدني ومطورين رئيسيين مثل إعمار ونخيل.'],
        ['ويُحدد نطاق الدعم الرسمي لكل مشروع وفق موقع العقار واللوائح التنظيمية للمجتمع السكني أو الجهة المشرفة.'],
      ],
    },
  },
  {
    id: 'procurement',
    q: {
      ru: 'Занимаетесь ли вы подбором и поставкой мебели?',
      en: 'Do you handle furniture sourcing and supply?',
      uk: 'Чи займаєтесь ви підбором і постачанням меблів?',
      ar: 'هل تتولون اختيار وتوريد الأثاث ومواد التشطيب والإضاءة؟',
    },
    paragraphs: {
      ru: [
        ['Да. Мы предоставляем услуги полной комплектации объектов мебелью, освещением, сантехникой, отделочными материалами, фурнитурой и предметами интерьера.'],
        ['Благодаря доступу к европейским фабрикам и поставщикам мы можем предложить индивидуальные условия закупки и специальные цены на продукцию премиальных брендов в рамках направления ', { text: 'Комплектация', to: '/procurement' }, ' и ', { text: 'Бренды и фабрики', to: '/brands' }, '.'],
        ['Мы сопровождаем процесс от подбора и согласования продукции до организации поставки, ', { text: 'установки мебели', to: '/services/furniture' }, ' и финальной комплектации объекта.'],
      ],
      en: [
        ['Yes. We deliver complete FF&E procurement — sourcing furniture, lighting, sanitaryware, architectural finishes, hardware, and interior decor.'],
        ['With direct access to European factories and suppliers, we arrange bespoke purchasing terms and preferred pricing via our ', { text: 'Procurement catalog', to: '/procurement' }, ' and ', { text: 'Brands & Factories', to: '/brands' }, '.'],
        ['We oversee every step from product specification and approval to logistics, ', { text: 'custom furniture installation', to: '/services/furniture' }, ', and final styling.'],
      ],
      uk: [
        ['Так. Ми надаємо послуги повної комплектації обʼєктів меблями, освітленням, сантехнікою, оздоблювальними матеріалами, фурнітурою та предметами інтерʼєру.'],
        ['Завдяки доступу до європейських фабрик і постачальників ми можемо запропонувати індивідуальні умови закупівлі та спеціальні ціни на продукцію преміальних брендів у напрямі ', { text: 'Комплектація', to: '/procurement' }, ' та ', { text: 'Бренди і фабрики', to: '/brands' }, '.'],
        ['Ми супроводжуємо процес від підбору та погодження продукції до організації постачання, ', { text: 'встановлення меблів', to: '/services/furniture' }, ' та фінальної комплектації обʼєкта.'],
      ],
      ar: [
        ['نعم، نوفر خدمة تأثيث وتجهيز متكاملة (FF&E) تشمل الأثاث، والإضاءة المعمارية، والأدوات الصحية، ومواد التشطيب، والإكسسوارات، وقطع الديكور.'],
        ['وبفضل شبكتنا المباشرة مع المصانع والموردين الأوروبيين، نتيح شروط شراء تفضيلية على أرقى الدور العالمية ضمن قسم ', { text: 'التوريد والتجهيز', to: '/procurement' }, ' ودليل ', { text: 'العلامات والمصانع', to: '/brands' }, '.'],
        ['ونشرف على المسار كاملاً من المواصفات والاعتماد وحتى الشحن والتخليص الجمركي و', { text: 'تركيب الأثاث', to: '/services/furniture' }, ' والتنسيق النهائي بالموقع.'],
      ],
    },
  },
  {
    id: 'budget',
    q: {
      ru: 'Как контролируется бюджет проекта?',
      en: 'How is the project budget controlled?',
      uk: 'Як контролюється бюджет проєкту?',
      ar: 'كيف يتم ضبط ميزانية المشروع والرقابة على التكاليف؟',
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
      ar: [
        ['نُعد قبل انطلاق التنفيذ ميزانية تفصيلية مفنّدة تغطي كافة بنود الأعمال الإنشائية والمواد والتجهيزات الميكانيكية.'],
        ['ولا يتم تنفيذ أي أعمال إضافية أو تعديلات مالية إلا بعد موافقة المالك المسبقة، مما يضمن وضوحاً مالياً تاماً من البداية حتى التسليم.'],
      ],
    },
  },
  {
    id: 'start',
    q: {
      ru: 'С чего начать сотрудничество?',
      en: 'How do we get started?',
      uk: 'З чого почати співпрацю?',
      ar: 'من أين نبدأ خطوات التعاون لتنفيذ مشروعنا؟',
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
      ar: [
        ['أرسلوا ', { text: 'طلباً عبر الموقع', to: '/contacts' }, ' أو تواصلوا معنا مباشرة عبر ', { text: 'واتساب (WhatsApp)', href: 'https://wa.me/971585320771' }, '.'],
        ['سنناقش معكم تفاصيل العقار وموقعه وتطلعاتكم والميزانية التقديرية والجدول الزمني، ثم نحدد خطة العمل ونقدم لكم عرضاً فنياً ومالياً مخصصاً.'],
      ],
    },
  },
]

const resolveLocale = (lang) => {
  const code = String(lang || 'uk').toLowerCase()
  if (code.startsWith('ar')) return 'ar'
  if (code.startsWith('en')) return 'en'
  if (code.startsWith('ru')) return 'ru'
  return 'uk'
}

const paragraphsToText = (paragraphs = []) =>
  paragraphs
    .map((parts) => parts.map((part) => (typeof part === 'string' ? part : part.text)).join(''))
    .join(' ')

const itemToPlainAnswer = (item, lng) => {
  if (Array.isArray(item.paragraphs?.[lng]) || Array.isArray(item.paragraphs?.uk)) {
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
          .join(lng === 'ar' ? '، ' : ', ')
        return `${countryName}: ${citiesText}`
      })
      .join(lng === 'ar' ? '؛ ' : '; ')
    const note = geo.note[lng] || geo.note.uk

    return `${paragraphsText} ${heading}: ${countriesText}. ${note}`
  }

  // Supports simple { q, a } custom FAQ items passed by BrandDetail.
  if (item.a && typeof item.a === 'object') {
    return item.a[lng] || item.a.en || item.a.uk || ''
  }
  return ''
}

/**
 * Generates Schema.org FAQPage node matching visible FAQ items for the given language.
 */
export const buildFaqPageNode = (lang, items = faq) => {
  const lng = resolveLocale(lang)
  return {
    '@type': 'FAQPage',
    inLanguage: lng,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q?.[lng] || item.q?.uk || '',
      acceptedAnswer: {
        '@type': 'Answer',
        text: itemToPlainAnswer(item, lng),
      },
    })),
  }
}

export const buildFaqJsonLd = (lang, items = faq) => ({
  '@context': 'https://schema.org',
  ...buildFaqPageNode(lang, items),
})

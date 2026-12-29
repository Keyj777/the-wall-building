/**
 * Localized commercial SEO enrichment (Phase 03) for all 7 service pillars across uk, en, ru, ar.
 * Each service targets a distinct commercial intent (zero cross-page cannibalization), incorporates
 * verified Dubai/UAE & European delivery terminology, contextual cross-links, and Schema-ready FAQs.
 */

export const serviceSeoContent = {
  'project-management': {
    seoTitle: {
      uk: 'Управління будівництвом у Дубаї · PMC',
      en: 'Construction Management & Owner’s Rep Dubai',
      ru: 'Управление строительством в Дубае · PMC',
      ar: 'إدارة مشاريع البناء وممثل المالك في دبي',
    },
    seoDescription: {
      uk: 'Професійне управління будівництвом і функції представника замовника в Дубаї: тендери підрядників, аудит кошторисів BOQ, графік і погодження NOC.',
      en: 'Construction project management and owner’s representative services in Dubai: contractor tendering, BOQ cost governance, schedule control and DM/Trakhees NOCs.',
      ru: 'Управление строительством и функции технического заказчика в Дубае: тендеры подрядчиков, аудит смет BOQ, контроль сроков и согласования DM / Trakhees.',
      ar: 'إدارة مشاريع البناء وخدمات ممثل المالك في دبي: طرح المناقصات وتدقيق الكميات BOQ ومراقبة الميزانية واستخراج موافقات البلدية وتراخيس.',
    },
    scopeHeading: {
      uk: 'Формати управління проєктом в ОАЕ та Європі',
      en: 'How construction governance protects your investment',
      ru: 'Задачи управления строительством в Дубае и Европе',
      ar: 'محاور إدارة المشاريع والتمثيل الهندسي في دبي',
    },
    scopes: [
      {
        title: {
          uk: 'Представник замовника (Owner’s Representative)',
          en: 'Owner’s Representative & BOQ Tender Audit',
          ru: 'Функции технического заказчика и аудит BOQ',
          ar: 'ممثل المالك وتدقيق المناقصات وجداول الكميات',
        },
        text: {
          uk: 'Незалежно представляємо інтереси власника в ОАЕ та Європі: перевіряємо тендерні пропозиції, виявляємо завищені позиції в BOQ і контролюємо виконання договірних зобовʼязань на кожному етапі.',
          en: 'We act as your dedicated owner’s representative across Dubai and European sites — benchmarking contractor bids, auditing BOQ quantities, preventing hidden variations and protecting milestone payments.',
          ru: 'Независимо защищаем интересы инвестора: проводим тендер среди лицензированных подрядчиков, проверяем расценки и объёмы в BOQ, исключаем скрытые допработы и контролируем поэтапные оплаты.',
          ar: 'نمثل المالك بشكل مستقل أمام المقاولين والموردين عبر مقارنة عروض المناقصات ومراجعة جداول الكميات (BOQ) وضمان الالتزام بشروط العقود ومنع التكاليف المفاجئة.',
        },
      },
      {
        title: {
          uk: 'Узгодження і дозволи (DM, Trakhees, DDA, Emaar)',
          en: 'Authority & Master-Developer Approvals',
          ru: 'Согласования DM, Trakhees, DDA, Emaar и Nakheel',
          ar: 'التنسيق الرسمي وموافقات بلدية دبي وتراخيس والمطورين',
        },
        text: {
          uk: 'Координуємо інженерну документацію та отримання NOC у Dubai Municipality, Trakhees, DDA, DEWA, UAE Civil Defence, а також у керуючих компаній Palm Jumeirah і Emirates Hills.',
          en: 'Our coordinators align drawings and statutory submissions across Dubai Municipality (DM), Trakhees, DDA, DEWA and master developers including Nakheel and Emaar Community Management.',
          ru: 'Организуем подготовку комплектов чертежей и получение разрешений (NOC) в Dubai Municipality, Trakhees, DDA, DEWA, Civil Defence, а также у застройщиков Nakheel и Emaar.',
          ar: 'نتابع تقديم المخططات واستخراج تصاريح عدم الممانعة (NOC) من بلدية دبي وتراخيس وهيئة تطوير دبي وDEWA والدفاع المدني ومطوري نخيل وإعمار.',
        },
      },
      {
        title: {
          uk: 'Синхронізація інженерії, оздоблення й комплектації',
          en: 'Unified Schedule Across Build, MEP & Procurement',
          ru: 'Единый график строительства, ОВК и поставок',
          ar: 'توحيد الجدول الزمني بين البناء والأنظمة والتأثيث',
        },
        text: {
          uk: 'Увʼязуємо будівельників, інженерів, виробництво меблів і європейські поставки так, щоб фінішні роботи й монтаж обладнання не простоювали через затримки суміжників.',
          en: 'We integrate civil works, MEP rough-ins and international factory deliveries into one master critical path — eliminating costly site idle time during fit-out and installation.',
          ru: 'Увязываем общестрой, инженерные сети и международные поставки в единый календарный план, чтобы не допускать простоев на стыке отделки и чистового монтажа.',
          ar: 'ندمج الأعمال الإنشائية مع التمديدات الكهروميكانيكية وشحنات المصانع الأوروبية في مسار زمني موحد لتفادي أي تأخير عند التسليم.',
        },
      },
    ],
    crossLinks: [
      { to: '/services/supervision', label: { uk: 'Технічний нагляд і приймання', en: 'Technical supervision & snagging', ru: 'Технический надзор и приёмка', ar: 'الإشراف الفني وفحص الاستلام' } },
      { to: '/guarantees', label: { uk: 'Гарантії та регламенти ОАЕ', en: 'Warranty & UAE code compliance', ru: 'Гарантии и регламенты Дубая', ar: 'الضمانات واشتراطات بلدية دبي' } },
      { to: '/estimate', label: { uk: 'Калькулятор вартості', en: 'Project cost calculator', ru: 'Калькулятор стоимости', ar: 'حاسبة التكلفة التقديرية' } },
    ],
    faq: [
      {
        id: 'pm-owner-rep',
        q: {
          uk: 'Чим управління проєктом відрізняється від генерального підряду?',
          en: 'How does construction management differ from turnkey contracting?',
          ru: 'Чем управление строительством отличается от генподряда?',
          ar: 'ما الفرق بين إدارة المشروع الهندسية والمقاولة الشاملة على المفتاح؟',
        },
        a: {
          uk: 'При управлінні проєктом ми виступаємо на боці замовника як PMC / представник власника: ведемо тендер, бюджет, графік і контролюємо сторонніх або наших підрядників з повною фінансовою прозорістю.',
          en: 'In construction management we act strictly on your side as PMC / Owner’s Representative — organizing contractor tenders, auditing BOQs, verifying quality and managing milestones across all specialized subcontractors.',
          ru: 'В формате PMC / технического заказчика мы работаем на вашей стороне: проводим тендер, проверяем сметы BOQ, контролируем график и качество подрядчиков, тогда как при генподряде сами выполняем строительные работы.',
          ar: 'في خدمة إدارة المشاريع (PMC) نعمل كذراعكم الفني وممثل المالك لمراجعة العقود وطرح المناقصات ومراقبة المقاولين والالتزام بالميزانية، بينما في المقاولة على المفتاح تتولى فرقنا التنفيذ الكامل.',
        },
      },
      {
        id: 'pm-remote',
        q: {
          uk: 'Чи підходить ця послуга для інвесторів, які живуть за кордоном?',
          en: 'Can international investors manage a Dubai build or fit-out remotely?',
          ru: 'Подходит ли управление проектом для удалённых владельцев недвижимости в Дубае?',
          ar: 'هل تناسب خدمة إدارة المشاريع المستثمرين المقيمين خارج الإمارات؟',
        },
        a: {
          uk: 'Так. Більшість наших клієнтів керують проєктами в Дубаї дистанційно з Європи чи Британії, отримуючи щотижневі фото-, відео- та фінансові звіти й погоджуючи рішення онлайн.',
          en: 'Yes. Many of our villa and penthouse owners manage projects from London, Switzerland or Europe via weekly progress dossiers, budget variance trackers and scheduled video site walkthroughs.',
          ru: 'Да. Значительная часть наших клиентов находится в Европе или Великобритании и ведёт объекты в Дубае удалённо: мы отправляем еженедельные фото/видеоотчёты, акты приёмки и сводки бюджета.',
          ar: 'نعم، معظم ملاك العقارات يديرون مشاريعهم في دبي عن بُعد عبر تقارير أسبوعية مصورة بالفيديو ومراجعة مالية شفافة لكافة الدفعات والاعتمادات.',
        },
      },
      {
        id: 'pm-start',
        q: {
          uk: 'На якому етапі краще підключити команду управління?',
          en: 'At what stage should we engage your project management team?',
          ru: 'На каком этапе лучше подключать команду управления проектом?',
          ar: 'في أي مرحلة يُفضل التعاقد مع فريق إدارة المشاريع؟',
        },
        a: {
          uk: 'Оптимально — ще до затвердження проєкту чи підписання контракту з підрядником, щоб завчасно усунути помилки в кресленнях, кошторисі BOQ і строках постачання матеріалів.',
          en: 'Ideally before signing contractor agreements or locking MEP layouts, so our engineers can eliminate scope gaps in the BOQ and sequence authority NOCs smoothly.',
          ru: 'Оптимально подключаться до подписания договора с подрядчиком или до начала черновых работ — так мы сразу исключаем пробелы в рабочей документации, BOQ и графике разрешений.',
          ar: 'يُفضل إشراك فريقنا قبل توقيع عقود التنفيذ أو اعتماد المخططات النهائية لتفادي أي ثغرات في جداول الكميات وتنسيق موافقات التراخيص مبكراً.',
        },
      },
    ],
  },

  'turnkey-construction': {
    seoTitle: {
      uk: 'Будівництво та ремонт вілл під ключ у Дубаї',
      en: 'Villa Construction & Renovation Contractors Dubai',
      ru: 'Строительство и ремонт вилл и квартир в Дубае',
      ar: 'شركات مقاولات وبناء وتجديد الفلل في دبي',
    },
    seoDescription: {
      uk: 'Будівництво вілл з нуля, капітальний ремонт і реконструкція вілл, квартир та пентхаусів у Дубаї під ключ: Palm Jumeirah, Emirates Hills, Dubai Hills, гарантія 5 років.',
      en: 'Turnkey villa construction, structural extensions, luxury villa renovation and apartment remodeling in Dubai (Palm Jumeirah, Emirates Hills, Dubai Hills) with a 5-year warranty.',
      ru: 'Строительство вилл с нуля, капитальный ремонт и расширение вилл, квартир и пентхаусов в Дубае под ключ: Palm Jumeirah, Emirates Hills, Dubai Hills. Гарантия 5 лет.',
      ar: 'شركة مقاولات متكاملة لبناء وتجديد وترميم الفلل والشقق والبنتهاوس في دبي على المفتاح (نخلة جميرا، تلال الإمارات، دبي هيلز) مع ضمان 5 سنوات.',
    },
    scopeHeading: {
      uk: 'Основні напрями будівництва й реконструкції в Дубаї',
      en: 'Turnkey villa build, remodeling & apartment renovation in Dubai',
      ru: 'Направления строительства, ремонта вилл и квартир',
      ar: 'تخصصات البناء وتجديد الفلل والشقق في دبي',
    },
    scopes: [
      {
        title: {
          uk: 'Будівництво приватних вілл з нуля (G+1 / G+2)',
          en: 'Ground-Up Custom Villa Construction & Shell-to-Turnkey',
          ru: 'Строительство частных вилл под ключ в ОАЭ и Европе',
          ar: 'بناء الفلل السكنية الفاخرة من الهيكل حتى المفتاح',
        },
        text: {
          uk: 'Повний цикл зведення резиденцій на приватних ділянках: земляні роботи, моноліт, фасади з натурального каменю і панорамного скла, басейни та ландшафтна архітектура.',
          en: 'End-to-end villa construction for private plots across Emirates Hills, Dubai Hills, District One and Europe — spanning foundations, structural frame, architectural facades, pools and turnkey fit-out.',
          ru: 'Полный строительный цикл для частных участков: фундаментные и монолитные работы, фасадные системы из камня и панорамного остекления, бассейны и полная внутренняя отделка.',
          ar: 'تنفيذ الفلل الخاصة على الأراضي في تلال الإمارات ودبي هيلز وديستريكت ون، بدءاً من الأساسات والهيكل الخرساني والواجهات المعمارية والمسبح وحتى التسليم النهائي.',
        },
      },
      {
        title: {
          uk: 'Реновація, добудова та перепланування вілл',
          en: 'Villa Renovation, Extensions & Structural Remodeling',
          ru: 'Капитальный ремонт и расширение вилл (Palm Jumeirah / Dubai Hills)',
          ar: 'ترميم وتجديد وتوسعة الفلل القائمة بالكامل',
        },
        text: {
          uk: 'Комплексна модернізація готових вілл у Palm Jumeirah, Arabian Ranches і Emirates Hills: демонтаж, посилення конструкцій, прибудови, збільшення скління й оновлення басейнів.',
          en: 'Full structural transformation of existing villas across Palm Jumeirah, Al Barari and Dubai Hills — wall removals, G+1 extensions, enlarged glazing spans, roofing and MEP replacement.',
          ru: 'Комплексное обновление существующих вилл в Palm Jumeirah, Dubai Hills и Al Barari: перепланировка, пристройки (extensions), усиление проёмов под панорамное остекление и замена сетей.',
          ar: 'تحديث شامل للفلل القائمة في نخلة جميرا والبراري ودبي هيلز يشمل إزالة الجدران وتوسعة المساحات وتركيب واجهات زجاجية واسعة وتحديث البنية الهندسية.',
        },
      },
      {
        title: {
          uk: 'Ремонт преміальних квартир та пентхаусів під ключ',
          en: 'Luxury Apartment & Penthouse Renovation in Dubai',
          ru: 'Ремонт апартаментов и пентхаусов под ключ',
          ar: 'تجديد الشقق السكنية الفاخرة والبنتهاوس في دبي',
        },
        text: {
          uk: 'Акустичне та інтерʼєрне оздоблення резиденцій у Dubai Marina, Downtown Dubai і Bluewaters з урахуванням правил керуючих компаній, узгоджень Emaar / Nakheel і жорстких лімітів шуму.',
          en: 'Tailored remodeling for Dubai Marina, Downtown Dubai and JBR penthouses — compliant with tower management logistics, acoustic standards, Emaar ECM NOCs and fine stone installation.',
          ru: 'Ремонт квартир и пентхаусов в жилых башнях Dubai Marina и Downtown Dubai с соблюдением регламентов управляющих компаний, звукоизоляции и аккуратной укладкой слэбов и паркета.',
          ar: 'تجديد الشقق والبنتهاوس في دبي مارينا ووسط مدينة دبي وفق لوائح إدارات الأبراج وعزل الصوت وتشطيبات الرخام والخشب بأعلى جودة.',
        },
      },
    ],
    crossLinks: [
      { to: '/services/interior-design', label: { uk: 'Дизайн інтерʼєру і fit-out', en: 'Interior design & architectural fit-out', ru: 'Дизайн интерьера и fit-out', ar: 'التصميم الداخلي والفت أوت' } },
      { to: '/services/engineering', label: { uk: 'Інженерні системи й DEWA', en: 'MEP engineering & smart home', ru: 'Инженерные системы ОВК и DEWA', ar: 'الأنظمة الهندسية وتكييف DEWA' } },
      { to: '/estimate', label: { uk: 'Розрахувати бюджет ремонту', en: 'Calculate build or renovation cost', ru: 'Рассчитать стоимость строительства', ar: 'حاسبة ميزانية البناء والتجديد' } },
    ],
    faq: [
      {
        id: 'tc-renovation-time',
        q: {
          uk: 'Скільки триває капітальний ремонт вілли або квартири в Дубаї?',
          en: 'How long does villa or apartment renovation take in Dubai?',
          ru: 'Сколько времени занимает капитальный ремонт виллы или апартаментов в Дубае?',
          ar: 'كم تستغرق مدة تجديد الفيلا أو الشقة بالكامل في دبي؟',
        },
        a: {
          uk: 'Ремонт апартаментів зазвичай займає 10–16 тижнів, повна реконструкція вілли з прибудовою і переплануванням — 5–9 місяців з урахуванням отримання дозволів DM, Trakhees або Emaar ECM.',
          en: 'Full apartment renovations typically run 10–16 weeks, while structural villa remodeling with extensions and facade upgrades takes 5–9 months including DM/Trakhees/master-developer NOCs.',
          ru: 'Ремонт апартаментов занимает в среднем 10–16 недель, а комплексная реконструкция виллы с перепланировкой, фасадами и заменой инженерии — 5–9 месяцев включая этапы согласований.',
          ar: 'يستغرق تجديد الشقق عادة من 10 إلى 16 أسبوعاً، بينما يمتد التجديد الهيكلي وتوسعة الفلل من 5 إلى 9 أشهر شاملاً استخراج الموافقات الرسمية وتحديث الأنظمة.',
        },
      },
      {
        id: 'tc-noc',
        q: {
          uk: 'Чи берете ви на себе дозволи на перепланування та прибудови вілл?',
          en: 'Do you handle villa extension and interior remodeling NOCs in Dubai?',
          ru: 'Оформляете ли вы разрешения на перепланировку и расширение вилл в Дубае?',
          ar: 'هل تتولون استخراج تصاريح التوسعة والتعديل المعماري للفلل؟',
        },
        a: {
          uk: 'Так, наші інженери готують креслення й супроводжують отримання NOC у забудовників (Nakheel, Emaar, Meraas) та державних органів (Dubai Municipality, Trakhees, DDA) перед стартом робіт.',
          en: 'Yes. We prepare structural and MEP drawings and manage approval submissions with Nakheel, Emaar ECM, Meraas, Trakhees, DDA and Dubai Municipality prior to demolition.',
          ru: 'Да. Мы готовим необходимые чертежи и сопровождаем подачу на NOC к застройщикам (Nakheel, Emaar, Meraas) и регуляторам (DM, Trakhees, DDA) до начала демонтажных работ.',
          ar: 'نعم، يعد مهندسونا الرسومات التنفيذية ونتولى تقديم طلبات التصاريح لدى إعمار ونخيل وبلدية دبي وتراخيس وسلطة دبي للتطوير قبل مباشرة الهدم.',
        },
      },
      {
        id: 'tc-cost',
        q: {
          uk: 'Як формується фіксована ціна ремонту або будівництва?',
          en: 'How is the fixed construction or renovation contract price agreed?',
          ru: 'Как фиксируется итоговая смета на строительство или ремонт?',
          ar: 'كيف يتم تثبيت السعر التعاقدي دون زيادات غير متوقعة؟',
        },
        a: {
          uk: 'До підписання контракту ми розробляємо детальну відомість обсягів (BOQ) з фіксацією кожного виду робіт та оздоблювальних матеріалів — це виключає непередбачені доплати у процесі.',
          en: 'Prior to contract signing we compile an itemised BOQ locking unit rates, material allowances and milestone schedules — giving full clarity before site mobilization.',
          ru: 'До старта работ составляется детальная ведомость объёмов работ (BOQ) с привязкой к спецификациям материалов. Ориентир по бюджету доступен в нашем онлайн-калькуляторе.',
          ar: 'يُعد قبل توقيع العقد جدول كميات تفصيلي (BOQ) يحدد أسعار البنود والمواد ومراحل الدفع بدقة تامة لضمان الشفافية المالية الكاملة.',
        },
      },
    ],
  },

  'interior-design': {
    seoTitle: {
      uk: 'Дизайн інтерʼєру та fit-out у Дубаї · Ремонт',
      en: 'Interior Design & Fit-Out Companies in Dubai',
      ru: 'Дизайн интерьера и fit-out под ключ в Дубае',
      ar: 'شركات تصميم داخلي وديكور وفت أوت في دبي',
    },
    seoDescription: {
      uk: 'Преміальна студія дизайну інтерʼєру та реалізації fit-out у Дубаї: інтерʼєри вілл, апартаментів, офісів і ресторанів, 3D-візуалізація, креслення та авторський нагляд.',
      en: 'Luxury interior design and architectural fit-out contractors in Dubai for private villas, penthouses and commercial offices: space planning, 3D concepts, drawings & build.',
      ru: 'Дизайн интерьера и fit-out реализация под ключ в Дубае: резиденции, пентхаусы и коммерческие офисы. Концепция, 3D-визуализация, рабочие чертежи и авторский надзор.',
      ar: 'شركة تصميم داخلي وتنفيذ فت أوت فاخرة في دبي للفلل والشقق والمكاتب: مخططات هندسية، تصورات 3D، رسومات تنفيذية وإشراف ميداني متكامل.',
    },
    scopeHeading: {
      uk: 'Житловий та комерційний дизайн інтерʼєрів',
      en: 'Residential interior architecture & commercial office fit-out',
      ru: 'Жилой дизайн интерьеров и коммерческий fit-out',
      ar: 'التصميم الداخلي السكني وتنفيذ المكاتب والمساحات التجارية',
    },
    scopes: [
      {
        title: {
          uk: 'Авторські інтерʼєри вілл, апартаментів і пентхаусів',
          en: 'Luxury Villa & Residence Interior Design',
          ru: 'Интерьеры вилл, резиденций и пентхаусов',
          ar: 'التصميم الداخلي للفلل الفاخرة والشقق السكنية',
        },
        text: {
          uk: 'Проєктуємо простори в балансі з інженерією, природним каменем, декоративними панелями та сценаріями освітлення — усе закладено в робочі креслення без сюрпризів на будмайданчику.',
          en: 'We craft calm architectural interiors integrating stone bookmatching, concealed lighting coves, bespoke joinery and acoustic comfort — engineered directly for real site buildability.',
          ru: 'Создаём целостную архитектуру интерьера: увязываем натуральный камень, сложный свет, стеновые панели и скрытые узлы ОВК с реальными размерами объекта.',
          ar: 'نصمم مساحات سكنية فاخرة تدمج الرخام الطبيعي وإضاءة الأسقف المخفية والنجارة المصممة حسب الطلب في مخططات هندسية قابلة للتنفيذ بدقة.',
        },
      },
      {
        title: {
          uk: 'Офісний і комерційний fit-out під ключ',
          en: 'Commercial & Office Fit-Out Solutions in Dubai',
          ru: 'Комерційний та офісний fit-out у Дубаї',
          ar: 'تصميم وتنفيذ ديكورات المكاتب والمشاريع التجارية',
        },
        text: {
          uk: 'Проєктування та fit-out оздоблення для офісів, шоурумів і бутик-готелів у Дубаї та Європі: ергономічне зонування, акустичні перегородки, пожежна безпека та узгодження з керуючою компанією будівлі.',
          en: 'Design-build fit-out for executive offices, showrooms and boutique hospitality spaces across Dubai and Europe — covering space planning, acoustic glazing, IT infrastructure and authority/building approvals.',
          ru: 'Дизайн и отделка офисов, бутиков и шоурумов в Дубае и Европе: эргономика, звукоизоляционные перегородки, слаботочные системы и полное соблюдение регламентов здания.',
          ar: 'تصميم وتنفيذ المكاتب الإدارية والفنادق البوتيكية وصالات العرض في دبي وأوروبا وفق متطلبات المباني وعزل الصوت وتجهيزات التقنية الحديثة.',
        },
      },
      {
        title: {
          uk: 'Дизайн + реалізація та комплектація в одному вікні',
          en: 'Design-Build Execution & Specification Control',
          ru: 'От концепции и слэбов до меблировки под ключ',
          ar: 'تنفيذ متكامل من التصميم حتى توريد المفروشات',
        },
        text: {
          uk: 'На відміну від суто декораторських бюро, ми реалізуємо затверджену концепцію власними силами й комплектуємо обʼєкт через каталог із 25 категорій європейських виробників.',
          en: 'Unlike stand-alone styling agencies, our engineers build what we draw and specify genuine European collections straight through our 25-category procurement division.',
          ru: 'В отличие от разрозненных дизайн-студий, мы сразу подбираем реальные артикулы материалов, света и мебели из каталога 196 фабрик и доводим объект до сдачи своими бригадами.',
          ar: 'نختلف عن مكاتب التصميم التقليدية بقدرتنا على تنفيذ المخطط بفرقنا وتوريد كافة المواد والإضاءة والأثاث الأوروبي ضمن جدول موحد.',
        },
      },
    ],
    crossLinks: [
      { to: '/services/turnkey-construction', label: { uk: 'Будівництво та ремонт під ключ', en: 'Turnkey build & renovation', ru: 'Строительство и ремонт под ключ', ar: 'البناء والتجديد الشامل' } },
      { to: '/procurement', label: { uk: 'Каталог комплектації · 25 категорій', en: 'Explore 25 sourcing categories', ru: 'Каталог комплектации · 25 категорий', ar: 'تصفح كتالوج التوريد (25 فئة)' } },
      { to: '/services/furniture', label: { uk: 'Столярка та меблі на замовлення', en: 'Bespoke furniture & joinery', ru: 'Мебель и столярка на заказ', ar: 'تصنيع الأثاث والنجارة حسب الطلب' } },
    ],
    faq: [
      {
        id: 'id-single',
        q: {
          uk: 'Чи можна замовити окремо дизайн-проєкт або одразу дизайн із ремонтом fit-out?',
          en: 'Can I commission an interior design concept separately or as full design-and-fit-out?',
          ru: 'Можно ли заказать отдельно дизайн-проект или сразу дизайн с реализацией fit-out?',
          ar: 'هل يمكن طلب التصميم الداخلي منفرداً أم مع التنفيذ الكامل (فت أوت)؟',
        },
        a: {
          uk: 'Доступні обидва формати: можете замовити повний комплект креслень і візуалізацій окремо або передати нам цикл дизайн + fit-out під єдиний договір.',
          en: 'Both models are available: commission full 3D visualisations and working MEP/joinery drawings as a stand-alone scope, or appoint us for seamless design-and-fit-out execution.',
          ru: 'Возможны оба варианта: мы подготавливаем полный дизайн-проект с рабочей документацией отдельно либо ведём полный цикл от идеи до сдачи объекта с ремонтом и меблировкой.',
          ar: 'يتوفر الخياران معاً؛ سواء التعاقد على ملف التصميم والرسومات التنفيذية فقط، أو إسناد دورة التصميم والتنفيذ والتأثيث إلينا بالكامل.',
        },
      },
      {
        id: 'id-office',
        q: {
          uk: 'Чи виконуєте ви дизайн та ремонт комерційних офісів у Дубаї?',
          en: 'Do you execute commercial and office fit-out projects in Dubai?',
          ru: 'Делаете ли вы fit-out офисов и коммерческих помещений в Дубае?',
          ar: 'هل تنفذون أعمال تصميم وتجهيز المكاتب والمساحات التجارية في دبي؟',
        },
        a: {
          uk: 'Так. Реалізуємо офісні простори, шоуруми й бутик-готелі: від планування й акустики до погоджень з управляючими компаніями бізнес-центрів та інженерних служб.',
          en: 'Yes — we deliver corporate offices, hospitality interiors and retail showrooms, managing space planning, acoustic partitioning, MEP coordination and building management approvals.',
          ru: 'Да. Мы проектируем и реализуем офисы, отели и шоурумы в Дубае и Европе с прохождением согласований управляющих компаний бизнес-центров и технических служб.',
          ar: 'نعم، نصمم وننفذ المكاتب الإدارية والفنادق البوتيكية وصالات العرض مع استكمال كافة موافقات إدارات المباني والجهات المعنية.',
        },
      },
      {
        id: 'id-procure',
        q: {
          uk: 'Чи включено підбір реальних матеріалів та меблів у дизайн-проєкт?',
          en: 'Are actual European furniture and finish specifications included in the design?',
          ru: 'Закладываете ли вы в дизайн-проект реальные материалы и бренды мебели?',
          ar: 'هل يشمل التصميم الداخلي تحديد موديلات الأثاث وخامات التشطيب الفعلية؟',
        },
        a: {
          uk: 'Так. На стадії концепту та специфікацій ми відразу підбираємо реальний камінь, сантехніку, світло й меблі під затверджений бюджет без неіснуючих позицій із рендерів.',
          en: 'Yes. Every render is backed by verifiable stone, lighting, sanitaryware and furniture codes mapped to budget and UAE lead times rather than abstract 3D placeholders.',
          ru: 'Да. Мы сразу формируем реальную спецификацию камня, сантехники, освещения и мебели с актуальными сроками поставки в ОАЭ и стоимостью, чтобы бюджет совпадал с 3D-рендерами.',
          ar: 'نعم، تُربط كافة المخططات والمنظورات ثلاثية الأبعاد بأكواد خامات وأثاث وإنارة حقيقية قابلة للتوريد وبما يناسب الميزانية المرصودة.',
        },
      },
    ],
  },

  engineering: {
    seoTitle: {
      uk: 'Інженерні системи ОВК, DEWA і розумний дім',
      en: 'MEP Engineering, HVAC & Smart Home Dubai',
      ru: 'Инженерные системы, ОВК, DEWA и умный дом в Дубае',
      ar: 'الأعمال الكهروميكانيكية MEP والتكييف والمنازل الذكية في دبي',
    },
    seoDescription: {
      uk: 'Проєктування та монтаж інженерних мереж у Дубаї та Європі: ОВК і чилери, підвищення потужності DEWA, водопідготовка, електрика та автоматизація smart home.',
      en: 'MEP design and installation for luxury villas in Dubai: HVAC & chilled-water systems, DEWA electrical upgrades, water filtration, architectural lighting control & smart home.',
      ru: 'Инженерные решения для вилл и апартаментов в Дубае: кондиционирование и чиллеры, увеличение мощности DEWA, водоподготовка, электрика, сценарии света и умный дом.',
      ar: 'تصميم وتنفيذ الأنظمة الهندسية والميكانيكية والكهربائية للفلل في دبي: التكييف المركزي، ترقية أحمال DEWA، تنقية المياه، وأنظمة المنزل الذكي.',
    },
    scopeHeading: {
      uk: 'Інженерна надійність для клімату ОАЕ та Європи',
      en: 'Precision MEP systems engineered for Gulf heat & luxury residences',
      ru: 'Инженерные разделы для вилл и коммерческих объектов',
      ar: 'الأنظمة الهندسية المتطورة لبيئة الإمارات الساحلية',
    },
    scopes: [
      {
        title: {
          uk: 'Кондиціювання (HVAC), чилери і контроль вологості',
          en: 'Desert-Climate HVAC, Chilled Water & Acoustic Ducting',
          ru: 'ОВК, чиллеры, приточная вентиляция и шумоглушение',
          ar: 'أنظمة التكييف المركزي وعزل الضوضاء ومعالجة الرطوبة',
        },
        text: {
          uk: 'Розраховуємо теплове навантаження під панорамне скління, монтуємо тихі лінійні решітки, осушення свіжого повітря і антикорозійний захист зовнішніх блоків у прибережних районах.',
          en: 'Sized specifically for floor-to-ceiling Gulf glazing: low-noise slot diffusers, fresh-air dehumidification (ERV) and coastal salt-resistant condenser protection across beachfront estates.',
          ru: 'Подбираем мощность и распределение потоков для панорамного остекления: бесшумные щелевые диффузоры, осушение приточного воздуха и антикоррозийная защита на первой линии у моря.',
          ar: 'تصميم أحمال التبريد للواجهات الزجاجية الواسعة مع ناشرات هواء صامتة ومعالجة الرطوبة وحماية الوحدات الخارجية من ملوحة الساحل.',
        },
      },
      {
        title: {
          uk: 'Електрика, щитові та збільшення навантаження DEWA',
          en: 'Electrical Engineering, Lighting Control & DEWA Upgrades',
          ru: 'Электроснабжение, сценарии света и техусловия DEWA',
          ar: 'الشبكات الكهربائية والتحكم بالإضاءة واعتماد DEWA',
        },
        text: {
          uk: 'Готуємо навантажувальні схеми для погодження DEWA, встановлюємо інженерні щити під потужну кухню, сауну чи басейн і налаштовуємо димування світлових сцен.',
          en: 'Load scheduling for DEWA approvals, main distribution upgrades for kitchens, heated pools and spa zones, plus precision architectural lighting dimming circuits.',
          ru: 'Оформляем расчёты нагрузки для DEWA под мощные кухни, хамамы и подогрев бассейнов, проектируем силовые щиты и настраиваем плавное диммирование сценариев освещения.',
          ar: 'إعداد حسابات الأحمال الكهربائية لاعتماد DEWA عند إضافة مطابخ أو مسابح أو أنظمة سبا، مع توزيع أنظمة الإنارة القابلة للتعتيم.',
        },
      },
      {
        title: {
          uk: 'Автоматизація розумного дому і водопостачання',
          en: 'Smart Home Automation & Water Filtration',
          ru: 'Системы умного дома и многоступенчатая водоочистка',
          ar: 'أتمتة المنازل الذكية ومحطات تنقية المياه',
        },
        text: {
          uk: 'Інтегруємо управління кліматом, шторами, освітленням і безпекою в єдиний інтерфейс розумного дому, а також встановлюємо фільтрацію води й підвищення тиску.',
          en: 'Seamless integration of climate zoning, motorized drapery, lighting scenes and security, paired with quiet booster pumps and multi-stage villa water purification.',
          ru: 'Объединяем управление климатом, шторами, освещением и безопасностью в надёжный единый интерфейс, монтируем малошумные насосные группы и фильтрацию воды.',
          ar: 'دمج التحكم بالتكييف والستائر والإضاءة والأمن في واجهة ذكية موحدة مع محطات تنقية المياه وضخها بصمت تام.',
        },
      },
    ],
    crossLinks: [
      { to: '/services/turnkey-construction', label: { uk: 'Будівництво та ремонт вілл', en: 'Turnkey villa construction & fit-out', ru: 'Строительство и ремонт вилл', ar: 'بناء وتجديد الفلل بالكامل' } },
      { to: '/services/supervision', label: { uk: 'Приймання прихованої інженерії', en: 'MEP testing & snagging supervision', ru: 'Технадзор скрытых инженерных работ', ar: 'التفتيش على التمديدات المخفية' } },
      { to: '/procurement/smart-home', label: { uk: 'Бренди автоматизації та світла', en: 'Smart home & architectural lighting catalog', ru: 'Каталог автоматизации и систем', ar: 'كتالوج الأتمتة والأنظمة الذكية' } },
    ],
    faq: [
      {
        id: 'eng-dewa',
        q: {
          uk: 'Чи допомагаєте ви зі збільшенням електричної потужності DEWA при реконструкції вілли?',
          en: 'Can you manage DEWA electrical load upgrade applications during a villa renovation?',
          ru: 'Помогаете ли вы с увеличением электрической мощности DEWA при ремонте виллы?',
          ar: 'هل تتولون طلبات ترقية الأحمال الكهربائية لدى DEWA عند تجديد الفلل؟',
        },
        a: {
          uk: 'Так. Наші MEP-інженери виконують перерахунок навантаження та супроводжують технічне погодження зі зміною щитового обладнання відповідно до вимог DEWA.',
          en: 'Yes. Our MEP engineers produce the updated load schedule, balance phase allocations and submit compliant distribution schematics for DEWA inspection and approval.',
          ru: 'Да. Инженеры просчитывают баланс нагрузок, модернизируют распределительный щит и сопровождают подачу технической заявки на согласование в DEWA.',
          ar: 'نعم، يعد مهندسونا جداول الأحمال المحدثة ومخططات اللوحات الكهربائية المعتمدة ويتابعون إجراءات الاعتماد والفحص لدى هيئة كهرباء ومياه دبي (DEWA).',
        },
      },
      {
        id: 'eng-salt',
        q: {
          uk: 'Чим відрізняється інженерія вілл у Palm Jumeirah або на узбережжі?',
          en: 'What MEP precautions are required for beachfront villas like Palm Jumeirah?',
          ru: 'Какие инженерные решения критичны для вилл у моря на Palm Jumeirah?',
          ar: 'ما هي الاحتياطات الهندسية اللازمة للفلل الساحلية مثل نخلة جميرا؟',
        },
        a: {
          uk: 'Для прибережної зони обовʼязкові антикорозійні покриття теплообмінників, морська нержавіюча сталь для зовнішнього обладнання, якісне осушення повітря й герметизація вуличних трас.',
          en: 'Coastal humidity and salt mist require anti-corrosive condenser fin coatings, marine-grade outdoor enclosures, treated fresh-air dehumidification and airtight chilled-water insulation.',
          ru: 'На побережье критична антикоррозийная защита теплообменников (epoxy/marine coating), герметичная изоляция трасс от конденсата, осушение притока и шкафы уличной автоматики IP65.',
          ar: 'تتطلب البيئة البحرية عوازل مكثفات مضادة للتآكل، وخزائن خارجية مقاومة للرطوبة والملوحة، وأنظمة سحب الرطوبة من الهواء النقي.',
        },
      },
      {
        id: 'eng-smart',
        q: {
          uk: 'Які системи розумного дому ви проєктуєте й налаштовуєте?',
          en: 'Which smart-home protocols and systems do you integrate?',
          ru: 'Какие платформы умного дома вы проектируете и пусконалаживаете?',
          ar: 'ما هي أنظمة المنزل الذكي التي تقومون بتركيبها وبرمجتها؟',
        },
        a: {
          uk: 'Проєктуємо на базі надійних професійних стандартів автоматизації (зокрема KNX та сучасні протоколи керування світлом), щоб система стабільно працювала й легко обслуговувалась.',
          en: 'We design around proven open-standard residential automation architectures including KNX and architectural dimming controls — ensuring reliability and straightforward servicing.',
          ru: 'Мы закладываем проверенные профессиональные стандарты (включая KNX и современные системы управления светом), устойчивые к высоким нагрузкам и удобные в дальнейшем обслуживании.',
          ar: 'نعتمد الأنظمة الهندسية المفتوحة عالية الموثوقية مثل KNX وأنظمة التحكم الحديثة بالإضاءة لسهولة الصيانة والتوسع المستقبلي.',
        },
      },
    ],
  },

  supervision: {
    seoTitle: {
      uk: 'Технагляд і приймання нерухомості в Дубаї',
      en: 'Construction Supervision & Property Snagging Dubai',
      ru: 'Технический надзор и приёмка квартир в Дубае',
      ar: 'الإشراف الهندسي وفحص استلام الفلل والشقق في دبي',
    },
    seoDescription: {
      uk: 'Незалежний технічний нагляд за будівництвом і ремонтом у Дубаї: аудит кошторисів, прихованих робіт, контроль матеріалів і детальна інспекція (snagging) перед купівлею або здачею.',
      en: 'Independent technical construction supervision and property snagging inspections in Dubai: hidden MEP verification, contractor invoice audits & detailed snagging reports.',
      ru: 'Независимый технический и авторский надзор в Дубае: контроль подрядчиков, приёмка скрытых инженерных работ, проверка актов и детальный снаггинг (snagging) перед сдачей.',
      ar: 'إشراف هندسي مستقل على البناء وفحص استلام العقارات (Snagging) في دبي: تدقيق الأعمال المخفية والمستخلصات وإصدار تقارير الملاحظات الفنية.',
    },
    scopeHeading: {
      uk: 'Аудит якості робіт, інженерії та бюджету',
      en: 'Independent quality supervision & pre-handover property snagging',
      ru: 'Контроль подрядчиков, скрытых работ и снаггинг в Дубае',
      ar: 'الرقابة الفنية المستقلة وفحص الاستلام النهائي',
    },
    scopes: [
      {
        title: {
          uk: 'Технічний нагляд на будмайданчику та прийомка прихованих етапів',
          en: 'Site Inspections & Hidden Works Sign-Off',
          ru: 'Инспекции стройки и фотофиксация скрытых работ',
          ar: 'الجولات الهندسية واستلام الأعمال المخفية',
        },
        text: {
          uk: 'Приймаємо гідроізоляцію мокрих зон, траси ОВК, опресування труб і електромонтаж до закриття стель та плитки — з детальними дефектними актами й строками усунення.',
          en: 'Before walls or gypsum ceilings close, our engineers test waterproofing flood levels, plumbing pressure, electrical earthing and screed flatness — logging defects with strict rectification deadlines.',
          ru: 'До зашивки потолков и укладки камня проверяем гидроизоляцию, опрессовку систем, уклоны, закладные и перепады стяжки, фиксируя отклонения в журнале с фотофиксацией.',
          ar: 'قبل إغلاق الأسقف الجبسية أو تركيب الرخام، نختبر العزل المائي وضغط الأنابيب واستواء الأرضيات وتمديدات الكهرباء بتقارير موثقة بالصور.',
        },
      },
      {
        title: {
          uk: 'Снаггинг-інспекція (Snagging) вілл та квартир перед купівлею чи здачею',
          en: 'Developer Handover & Pre-Handover Property Snagging Dubai',
          ru: 'Приёмка квартиры или виллы от застройщика (Snagging)',
          ar: 'فحص استلام الفلل والشقق من المطورين (Snagging)',
        },
        text: {
          uk: 'Професійно перевіряємо нову або відремонтовану нерухомість у Дубаї: геометрію стін, герметичність вікон, інженерні вузли, сантехніку й оздоблення, формуючи чіткий Snagging Report з фото для забудовника або підрядника.',
          en: 'Comprehensive engineering inspection of finishes, hollow tiles, glazing seals, plumbing pressure, HVAC airflow and electrical safety compiled into a photo-indexed Snagging Report prior to handover.',
          ru: 'Проводим детальную приёмку: проверяем геометрию, отсутствие пустот под камнем и плиткой, герметичность витражей, вентиляцию, электрику и выдаём фотоотчёт замечаний для застройщика или подрядчика.',
          ar: 'فحص هندسي شامل للتشطيبات واستواء الأسطح وعزل النوافذ وضغط السباكة والتكييف والكهرباء في تقرير رسمي مصور يُقدَّم للمطور أو المقاول قبل الاستلام.',
        },
      },
      {
        title: {
          uk: 'Перевірка актів і захист від перевитрат',
          en: 'Quantity & Interim Payment Verification',
          ru: 'Контроль актов КС / IPC и защита от переплат',
          ar: 'تدقيق المستخلصات المالية ومطابقة الكميات الفعلية',
        },
        text: {
          uk: 'Зіставляємо виставлені рахунки підрядника з реальними обсягами й сертифікатами поставлених матеріалів, блокуючи оплату невиконаних чи неякісних позицій.',
          en: 'We reconcile every contractor invoice against physically completed work and approved material submittals before authorizing milestone disbursements.',
          ru: 'Сверяем фактический объём выполненных работ и марки привезённых на площадку материалов со сметой перед каждым траншем оплаты подрядчику.',
          ar: 'نراجع فواتير المقاولين ومستخلصات الدفعات مقابل الإنجاز الفعلي على أرض الواقع وشهادات المواد الموردة قبل اعتماد الصرف المالي.',
        },
      },
    ],
    crossLinks: [
      { to: '/services/project-management', label: { uk: 'Управління проєктом і тендери', en: 'Project management & tender governance', ru: 'Управление проектом и тендеры', ar: 'إدارة المشروع وطرح المناقصات' } },
      { to: '/guarantees', label: { uk: 'Норми DM, Trakhees і гарантія', en: 'Dubai Municipality / Trakhees standards', ru: 'Стандарты качества и гарантии', ar: 'معايير بلدية دبي والضمانات' } },
      { to: '/contacts', label: { uk: 'Замовити технагляд або snagging', en: 'Book site supervision or snagging', ru: 'Заказать технадзор / приёмку', ar: 'حجز فحص استلام أو إشراف فني' } },
    ],
    faq: [
      {
        id: 'sup-separate',
        q: {
          uk: 'Чи можна замовити технагляд або приймання нерухомості, якщо у нас вже є інший підрядник?',
          en: 'Can I book independent supervision or snagging if another contractor is executing the build?',
          ru: 'Можно ли нанять вас только для технадзора, если строит другой подрядчик?',
          ar: 'هل يمكن التعاقد على الإشراف الفني المستقل إذا كان التنفيذ مع مقاول آخر؟',
        },
        a: {
          uk: 'Так. Незалежний аудит сторонніх бригад або приймання від забудовника — одна з наших найзатребуваніших послуг у Дубаї та Європі.',
          en: 'Yes. Acting as an independent check on external contractors or developer handovers is a core standalone service we provide across the UAE and Europe.',
          ru: 'Да. Независимая проверка сторонних строительных бригад и приёмка квартир/вилл у застройщиков Дубая — одна из ключевых отдельных услуг студии.',
          ar: 'نعم بالتأكيد، يمثل التدقيق المستقل على أداء المقاولين الخارجيين وفحص العقارات قبل استلامها من المطورين إحدى خدماتنا المستقلة الأساسية.',
        },
      },
      {
        id: 'sup-report',
        q: {
          uk: 'Що саме входить у звіт після інспекції (Snagging Report)?',
          en: 'What is included in your property snagging inspection report?',
          ru: 'Что входит в отчёт после приёмки (Snagging Report)?',
          ar: 'ماذا يتضمن تقرير فحص استلام العقار (Snagging Report)؟',
        },
        a: {
          uk: 'Ви отримуєте структурований фотозвіт із фіксацією кожного дефекту по кімнатах, результатами технічних замірів, посиланнями на допуски та чітким переліком вимог на виправлення.',
          en: 'A structured photo-indexed report covering architectural finishes, glazing seals, plumbing flow, HVAC balance and electrical safety compliance room by room.',
          ru: 'Структурированный отчёт с фотографиями каждого выявленного дефекта по помещениям, техническими замерами геометрии/инженерии и перечнем предписаний для устранения.',
          ar: 'تقرير مفصل ومصنف بالصور لكل غرفة يشمل جودة التشطيبات والألمنيوم والزجاج وتوازن التكييف وفحوصات الكهرباء والسباكة.',
        },
      },
      {
        id: 'sup-recheck',
        q: {
          uk: 'Чи перевіряєте ви усунення зауважень підрядником?',
          en: 'Do you conduct follow-up de-snagging inspections after repairs?',
          ru: 'Делаете ли вы повторную проверку после устранения замечаний?',
          ar: 'هل تجرون إعادة فحص للتأكد من إصلاح جميع الملاحظات؟',
        },
        a: {
          uk: 'Так, фінальне приймання включає повторний виїзд інженера на обʼєкт і контроль закриття кожного пункту з початкового дефектного листа.',
          en: 'Yes — our de-snagging revisit verifies every single logged item has been rectified to agreed standards before final sign-off.',
          ru: 'Да. После того как подрядчик или застройщик отчитывается об исправлении, наш инженер повторно проверяет каждый пункт по чек-листу.',
          ar: 'نعم، تتضمن الخدمة جولة إعادة تدقيق ميدانية للتحقق من معالجة كافة الملاحظات المسجلة قبل التوقيع النهائي على الاستلام.',
        },
      },
    ],
  },

  furniture: {
    seoTitle: {
      uk: 'Меблі на замовлення та столярка в Дубаї',
      en: 'Bespoke Furniture & Custom Joinery Dubai',
      ru: 'Мебель на заказ и столярное производство в Дубае',
      ar: 'تفصيل أثاث فاخر ونجارة معمارية حسب الطلب في دبي',
    },
    seoDescription: {
      uk: 'Власне виробництво корпусних і мʼяких меблів на замовлення в Дубаї: кухні, гардеробні, стінові панелі шпон, індивідуальні дивани й монтаж під дизайн-проєкт.',
      en: 'In-house bespoke furniture and architectural joinery workshop serving Dubai residences: made-to-measure kitchens, walk-in wardrobes, wall panelling and custom seating.',
      ru: 'Производство корпусной и мягкой мебели на заказ под ключ в Дубае: кухни, гардеробные, шпонированные стеновые панели, нестандартные столы и диваны с монтажом.',
      ar: 'مصنع وورشة تفصيل الأثاث والنجارة المعمارية حسب الطلب في دبي: مطابخ، غرف ملابس، تكسيات خشبية، وأثاث منجد مخصص بمواصفات المشروع.',
    },
    scopeHeading: {
      uk: 'Індивідуальне столярне й меблеве виробництво',
      en: 'Architectural joinery vs catalog procurement: precision made-to-measure craft',
      ru: 'Что мы производим в собственном мебельном цехе',
      ar: 'الأثاث المصمم خصيصاً وأعمال النجارة المعمارية',
    },
    scopes: [
      {
        title: {
          uk: 'Корпусні меблі, кухні й гардеробні на всю висоту стель',
          en: 'Made-to-Measure Kitchens, Dressing Rooms & Cabinetry',
          ru: 'Индивидуальные кухни, гардеробные и шкафы до потолка',
          ar: 'تفصيل المطابخ وغرف الملابس والخزائن الممتدة للسقف',
        },
        text: {
          uk: 'Проєктуємо та виготовляємо конструкції з точною підгонкою під ніші конкретної вілли з європейською фурнітурою, шпоном і прихованим LED-підсвічуванням.',
          en: 'Built around the exact wall geometry of your villa with European hinges/runners, fluted oak or walnut veneers, leather-lined drawers and recessed LED illumination.',
          ru: 'Изготавливаем системы хранения с точной подгонкой под проёмы после замера объекта, комплектуем европейской фурнитурой и интегрированной LED-подсветкой.',
          ar: 'تصنيع خزائن ومطابخ بمقاسات مطابقة تماماً لأبعاد الموقع مع مفصلات أوروبية فاخرة وإضاءة داخلية مخفية وتلبيسات جلدية وخشبية.',
        },
      },
      {
        title: {
          uk: 'Стінові панелі, приховані двері та архітектурна столярка',
          en: 'Veneer Wall Panelling, Flush Doors & Millwork',
          ru: 'Буазери, двери скрытого монтажа и стеновые панели',
          ar: 'التكسيات الخشبية الجدارية والأبواب المخفية',
        },
        text: {
          uk: 'Виконуємо оздоблення стін натуральним шпоном із латунними та камʼяними вставками, високі дверні блоки без лиштви й акустичні панелі кабінетів.',
          en: 'Bookmatched timber boiserie, brass/stone inlays, full-height frameless pivot doors and acoustic library panels matched harmoniously across living suites.',
          ru: 'Создаём единые интерьерные плоскости из шпона дуба и ореха с латунью, высокие скрытые двери под потолок и декоративные рейки/панели в кабинеты и гостиные.',
          ar: 'تنفيذ تجليدات الجدران بالقشرة الطبيعية المطعّمة بالنحاس والرخام، مع أبواب محورية عالية مخفية الحلق وتكسيات عازلة للصوت.',
        },
      },
      {
        title: {
          uk: 'Мʼякі меблі на замовлення й нестандартні форми',
          en: 'Custom Upholstered Seating & Statement Pieces',
          ru: 'Диваны, изголовья и мягкие панели по эскизам',
          ar: 'تفصيل الأرائك والأسرّة والقطع المنجدة المخصصة',
        },
        text: {
          uk: 'Відшиваємо радіусні дивани, ліжка, стінові мʼякі панелі в тканинах і нубуку за лекалами дизайн-проєкту для нестандартних планувань вілл і пентхаусів.',
          en: 'Curved lounge islands, oversized master bed headboards and tailored banquette seating upholstered in fire-retardant Italian bouclé, linen or full-grain leather.',
          ru: 'Создаём радиусные диваны, мягкие изголовья до потолка и встроенные банкетки в нубуке, букле или коже для сложных эркеров и просторных гостиных.',
          ar: 'تفصيل أرائك منحنية ولوحات رأس أسرّة ممتدة وجلسات مخصصة بأرقى أقمشة البوكليه والكتان والجلود الطبيعية المقاومة للحريق.',
        },
      },
    ],
    crossLinks: [
      { to: '/services/procurement', label: { uk: 'Комплектація та фабричні бренди', en: 'Need factory brands? See Furnishing & Procurement', ru: 'Комплектация серийными фабриками', ar: 'التوريد من المصانع العالمية (FF&E)' } },
      { to: '/procurement/kitchens', label: { uk: 'Категорія «Кухні» в каталозі', en: 'Explore Kitchens catalog', ru: 'Категория «Кухни» в каталоге', ar: 'تصفح فئة المطابخ في الكتالوج' } },
      { to: '/procurement/premium-furniture', label: { uk: '34 бренди преміальних меблів', en: '34 Premium Furniture houses', ru: '34 бренда премиальной мебели', ar: 'دليل 34 دار أثاث فاخرة' } },
    ],
    faq: [
      {
        id: 'furn-vs-proc',
        q: {
          uk: 'Коли краще власне виробництво меблів, а коли комплектація фабриками з Європи?',
          en: 'When should we choose custom workshop joinery versus European brand procurement?',
          ru: 'Когда лучше изготовить мебель на заказ, а когда выбрать брендовые фабрики в «Комплектации»?',
          ar: 'متى نختار تفصيل الأثاث محلياً ومتى نختار التوريد من المصانع الأوروبية؟',
        },
        a: {
          uk: 'Вбудовану столярку, стінові панелі й нестандартні гардеробні часто швидше й точніше виготовити у нас на замовлення під стіни обʼєкта, а знакові дивани, крісла та світло поставити з Європи через «Комплектацію».',
          en: 'Architectural cabinetry, wall panelling and awkward ceiling heights are often faster and cleaner built made-to-measure after laser survey, whereas signature Italian sofas and lighting ship best via our Procurement division.',
          ru: 'Встроенные панели, нестандартные ниши и кухни по сложной геометрии выгоднее делать в нашем цехе с точной подгонкой, а культовые диваны и светильники европейских домов заказывать напрямую через «Комплектацию».',
          ar: 'النجارة الجدارية والخزائن المدمجة والزوايا الخاصة تُفصَّل بأعلى دقة في ورشنا لتفادي الفواصل، بينما يتم استيراد القطع الأيقونية والأرائك والإضاءة من المصانع الأوروبية عبر قسم التوريد.',
        },
      },
      {
        id: 'furn-moisture',
        q: {
          uk: 'Чи витримують ваші деревʼяні меблі клімат Дубая та вологість?',
          en: 'Are your custom joinery materials engineered for UAE climate and humidity?',
          ru: 'Выдерживает ли ваша мебель климат ОАЭ и перепады влажности?',
          ar: 'هل تتحمل الأخشاب والدهانات المصنعة لدينا رطوبة وحرارة مناخ دبي؟',
        },
        a: {
          uk: 'Так. Використовуємо вологостійкі основи (marine-grade plywood / MDF високої щільності) та стабілізований шпон із поліуретановими/акриловими лаками.',
          en: 'Yes — we fabricate using moisture-resistant core substrates, marine-grade bathroom carcasses and sealed multi-coat veneers built for Gulf HVAC conditions.',
          ru: 'Да. Мы применяем влагостойкие плитные основы повышенной плотности, клеевые составы под жаркий климат и многослойные износостойкие лаки для ванных, кухонь и гостиных.',
          ar: 'نعم، نستخدم ألواحاً مقاومة للرطوبة وعالية الكثافة وقشرة خشبية معالجة بطبقات حماية متعددة تلائم أنظمة التكييف والبيئة الساحلية بالإمارات.',
        },
      },
      {
        id: 'furn-leadtime',
        q: {
          uk: 'Який термін виготовлення корпусних меблів на замовлення?',
          en: 'What is the production lead time for bespoke joinery and custom furniture?',
          ru: 'Сколько времени занимает производство мебели по индивидуальным чертежам?',
          ar: 'كم تستغرق مدة تصنيع وتركيب الأثاث المصمم حسب الطلب؟',
        },
        a: {
          uk: 'У середньому від 4 до 8 тижнів після точного заміру обʼєкта та затвердження зразків шпону, латуні й фурнітури.',
          en: 'Typically 4–8 weeks from final site measurement and physical finish sample sign-off, depending on veneer finishing and stone/metal integration complexity.',
          ru: 'В среднем 4–8 недель от момента финального замера помещений и согласования выкрасов шпона/эмали до чистового монтажа на объекте.',
          ar: 'تستغرق عادة من 4 إلى 8 أسابيع بعد الرفع المساحي الدقيق بالموقع واعتماد عينات الخشب والمعادن والرخام وحتى إتمام التركيب.',
        },
      },
    ],
  },

  procurement: {
    seoTitle: {
      uk: 'Меблювання під ключ і комплектація FF&E Дубай',
      en: 'Turnkey Furnishing & FF&E Procurement Dubai',
      ru: 'Меблировка под ключ и комплектация FF&E в Дубае',
      ar: 'تأثيث الفلل على المفتاح وتوريد الأثاث FF&E في دبي',
    },
    seoDescription: {
      uk: 'Меблювання вілл і квартир під ключ та комплектація FF&E/OS&E у Дубаї: прямі поставки італійських меблів, світла, сантехніки з 25 категорій і 196 фабрик під ключ.',
      en: 'Turnkey villa & apartment furnishing packages and FF&E / OS&E procurement in Dubai: direct sourcing of Italian luxury furniture, lighting & stone across 25 categories & 196 brands.',
      ru: 'Меблировка вилл и квартир под ключ и комплектация FF&E / OS&E в Дубае: поставки итальянской мебели, света и сантехники (25 категорий, 196 брендов), логистика, таможня и монтаж.',
      ar: 'خدمات تأثيث الفلل والشقق على المفتاح وتوريد مشاريع الفنادق FF&E في دبي: استيراد الأثاث الإيطالي الفاخر والإضاءة والصحيات عبر 25 فئة و196 علامة مع التخليص والتركيب.',
    },
    scopeHeading: {
      uk: 'Повний цикл меблювання, комплектації та логістики в ОАЕ',
      en: 'Turnkey furnishing packages, luxury sourcing & commercial FF&E supply',
      ru: 'Меблировка вилл, поставки итальянской мебели и B2B FF&E',
      ar: 'حلول التأثيث الشامل وتوريد العلامات العالمية في دبي',
    },
    scopes: [
      {
        title: {
          uk: 'Меблювання вілл та апартаментів «під ключ» (Turnkey Furnishing)',
          en: 'Turnkey Villa & Apartment Furnishing Packages',
          ru: 'Готовые пакеты меблировки вилл и инвестиционных квартир',
          ar: 'تأثيث الفلل والشقق بالكامل تسليم على المفتاح',
        },
        text: {
          uk: 'Комплексне меблювання готової нерухомості в Дубаї та Європі для комфортного проживання або здачі в оренду: концепт, підбір меблів, текстилю, декору, світла, доставка й фінальне розставляння.',
          en: 'Move-in-ready residential and investor apartment or villa furnishing in Dubai — covering furniture layout, drapery, artwork, outdoor lounge sets, delivery, assembly and white-glove styling.',
          ru: 'Полная комплектация готовых вилл и апартаментов для жизни или сдачи в аренду: расстановка мебели, подбор штор, текстиля, ковров, декора, сборка и клининг после монтажа.',
          ar: 'تجهيز وتأثيث الفلل والشقق الاستثمارية لتصبح جاهزة للسكن الفوري: تنسيق الأثاث، والستائر، واللوحات، وأطقم الحدائق، والشحن والتجميع والتنسيق الكامل.',
        },
      },
      {
        title: {
          uk: 'Прямі поставки преміальних європейських фабрик (196 брендів)',
          en: 'Luxury Italian & European Brands Procurement (25 Categories)',
          ru: 'Прямые поставки итало-европейских фабрик из каталога',
          ar: 'توريد الأثاث الإيطالي والأوروبي الفاخر (196 مصنعاً)',
        },
        text: {
          uk: 'Незалежний підрядник для закупівлі меблів, світла, сантехніки, фурнітури й каменю напряму у виробників Італії, Німеччини й Іспанії без заяв про непідтверджене дилерство.',
          en: 'As an independent design-build & procurement contractor, we source genuine collections directly from 196 global houses across Italy, Germany and Switzerland via our catalog.',
          ru: 'Как независимый подрядчик комплектации, мы подбираем и закупаем оригинальные коллекции 196 фабрик (итальянская мебель, свет, сантехника, кухни) под спецификацию вашего объекта.',
          ar: 'كمقاول مستقل للتوريد والتجهيز، نوفر المجموعات الأصلية من 196 داراً عالمية في إيطاليا وألمانيا وسويسرا ضمن كتالوج من 25 فئة متخصصة.',
        },
      },
      {
        title: {
          uk: 'Логістика, митне очищення в ОАЕ та комплектація обʼєктів FF&E',
          en: 'Logistics, Customs Clearance & Commercial FF&E Delivery',
          ru: 'Комплектация отелей и офисов FF&E, логистика и таможня ОАЭ',
          ar: 'توريد مشاريع الفنادق والمكاتب FF&E والتخليص الجمركي في دبي',
        },
        text: {
          uk: 'Організовуємо міжнародне доставляння, страхування, митне очищення в ОАЕ, координацію тимчасового зберігання до готовності ремонту та монтаж для житлових і готельних/офісних проєктів.',
          en: 'Coordinated international freight, insurance, UAE customs clearance, temporary storage coordination ahead of site readiness, and final installation for residences, offices and boutique hospitality.',
          ru: 'Организуем международную доставку, страховку, таможенную очистку в ОАЭ, координацию временного хранения до готовности объекта и приёмку FF&E для вилл, офисов и отелей.',
          ar: 'تنسيق الشحن الدولي والتأمين والتخليص الجمركي في الإمارات، وترتيب التخزين الموقت لحين جاهزية الموقع، والتركيب النهائي للفلل والمكاتب والفنادق.',
        },
      },
    ],
    crossLinks: [
      { to: '/procurement', label: { uk: 'Відкрити каталог комплектації (25 категорій)', en: 'Open interactive Procurement catalog', ru: 'Открыть каталог (25 категорий)', ar: 'فتح كتالوج التوريد (25 فئة)' } },
      { to: '/procurement/premium-furniture', label: { uk: 'Преміальні меблі (34 фабрики)', en: 'Browse 34 Premium Furniture houses', ru: 'Премиальная мебель (34 бренда)', ar: 'فئة الأثاث الفاخر (34 علامة)' } },
      { to: '/services/furniture', label: { uk: 'Власне виробництво на замовлення', en: 'Custom workshop joinery', ru: 'Собственное производство мебели', ar: 'تفصيل الأثاث حسب الطلب' } },
    ],
    faq: [
      {
        id: 'proc-terms',
        q: {
          uk: 'Які строки поставки італійських меблів та комплектації в Дубай?',
          en: 'What are typical production and freight timelines for European furniture into Dubai?',
          ru: 'Сколько времени занимает закупка и доставка мебели из Европы в Дубай?',
          ar: 'كم تستغرق مدة استيراد وشحن الأثاث الإيطالي والأوروبي إلى دبي؟',
        },
        a: {
          uk: 'Термін виробництва на фабриках Італії та Німеччини зазвичай становить 8–14 тижнів, морська доставка в ОАЕ й розмитнення — 4–5 тижнів; позиції з наявності можемо доставити швидше.',
          en: 'European factory production typically runs 8–14 weeks plus 4–5 weeks for insured sea freight and Dubai customs clearance; stocked or express packages can arrive significantly faster by air or local sourcing.',
          ru: 'Производство заказных коллекций на фабриках занимает 8–14 недель, морская контейнерная доставка и таможня в ОАЭ — около 4–5 недель; позиции из наличия и авиапоставки приезжают заметно быстрее.',
          ar: 'يستغرق التصنيع في المصانع الإيطالية والأوروبية عادة من 8 إلى 14 أسبوعاً، يليها الشحن البحري والتخليص الجمركي في دبي خلال 4 إلى 5 أسابيع، مع توفر خيارات الشحن الجوي العاجل.',
        },
      },
      {
        id: 'proc-status',
        q: {
          uk: 'Як оформлюються закупівлі у світових виробників — чи ви є офіційним дилером?',
          en: 'How does The Wall Building source European brands — are you an official dealer?',
          ru: 'Вы выступаете как официальный дилер брендов или независимый комплектатор?',
          ar: 'كيف تتم عملية الشراء من المصانع العالمية، وهل أنتم وكيل رسمي؟',
        },
        a: {
          uk: 'Ми не заявляємо статус офіційного дилера брендів: ми виступаємо незалежною будівельно-комплектуючою студією, що підбирає та постачає оригінальну продукцію напряму під проєкт із повним монтажем і гарантією на роботи.',
          en: 'We do not claim official dealership status. We act as an independent turnkey construction and procurement contractor, specifying and importing genuine products directly for your residence or commercial build.',
          ru: 'Мы не заявляем статус официального дилера производителей. Мы работаем как независимый подрядчик комплектации: выкупаем оригинальные изделия по спецификации проекта, везём, растамаживаем и монтируем под ключ.',
          ar: 'لا ندّعي صفة الوكيل الرسمي لأي علامة تجارية؛ نحن مقاول مستقل للتنفيذ والتوريد يتولى التوصيف والشراء المباشر للمنتجات الأصلية وشحنها وتركيبها لصالح مشروعكم.',
        },
      },
      {
        id: 'proc-spec',
        q: {
          uk: 'Чи можна надіслати вже готову відомість (BOQ / специфікацію) на прорахунок?',
          en: 'Can we send an existing CAD schedule or XLS BOQ for a procurement quote?',
          ru: 'Можно ли прислать готовую спецификацию или смету дизайнера на расчёт?',
          ar: 'هل يمكن إرسال جدول الكميات والمواصفات الجاهز (BOQ) لتسعير التوريد؟',
        },
        a: {
          uk: 'Так. У розділі «Комплектація» і на сторінці кожного бренду є форма завантаження PDF або XLS/XLSX специфікації — наш відділ закупівлі звірить артикули й надасть зведену пропозицію.',
          en: 'Yes — simply upload your PDF, XLS/XLSX or specification sheet via our Procurement catalog or brand pages and our sourcing engineers will return an itemised cost and lead-time schedule.',
          ru: 'Да. Вы можете загрузить готовую ведомость в форматах PDF, XLS/XLSX или Excel на странице любого бренда или в разделе «Комплектация» — мы подготовим расчёт с логистикой в Дубай.',
          ar: 'نعم، يمكنكم رفع ملف المواصفات بصيغ PDF أو Excel عبر قسم التوريد أو صفحة أي علامة تجارية وسنعد لكم تسعيراً تفصيلياً مع مدة التسليم إلى دبي.',
        },
      },
    ],
  },
}

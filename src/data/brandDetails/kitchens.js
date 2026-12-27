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
    country: { uk: 'Італія', en: 'Italy', ru: 'Италия', ar: 'إيطاليا' },
    origin: {
      uk: 'Лентате-суль-Севезо (Мілан), Італія · Засновано в 1934 р.',
      en: 'Lentate sul Seveso (Milan), Italy · Founded 1934',
      ru: 'Лентате-суль-Севезо (Милан), Италия · Основано в 1934 г.',
      ar: 'لينتاتي سول سيفيزو (ميلانو)، إيطاليا · تأسست عام 1934',
    },
    leadTime: {
      uk: '16–22 тижні (виробництво, фрахт і чистовий монтаж)',
      en: '16–22 weeks factory crafting, UAE shipping & fitting',
      ru: '16–22 недели (изготовление, доставка в ОАЭ и монтаж)',
      ar: '16–22 أسبوعاً للتصنيع والشحن والتركيب الدقيق في دبي',
    },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: {
      uk: {
        title: 'Італійські кухні Boffi у Дубаї — інженерія та монтаж під ключ | The Wall Building',
        description: 'Комплектація вілл та апартаментів у Дубаї кухнями Boffi (Xila, Cove, Salinas, K14): координація виводів води/електрики, поставка слэбів і монтаж під ключ.',
      },
      en: {
        title: 'Boffi Luxury Kitchens in Dubai — MEP Engineering & Turnkey Fit-Out',
        description: 'Specification, architectural rough-in alignment, European import and precision installation of Boffi Xila, Cove and Salinas kitchen systems in Dubai.',
      },
      ru: {
        title: 'Кухни Boffi в Дубае — проектирование инженерии, поставка и монтаж под ключ',
        description: 'Комплектация резиденций в Дубае архитектурными кухнями Boffi (Xila, Cove, Salinas, K14): увязка коммуникаций, доставка из Италии и ювелирный монтаж.',
      },
      ar: {
        title: 'توريد وتركيب مطابخ Boffi الإيطالية في دبي تسليم على المفتاح',
        description: 'تنسيق التأسيسات الميكانيكية والكهربائية وتوريد وتركيب مطابخ Boffi مثل Xila وCove وSalinas للفلل والبنتهاوس في دبي.',
      },
    },
    heroTitle: {
      uk: 'Boffi — монолітні шоу-кухні й архітектура води у Дубаї',
      en: 'Boffi — architectural show kitchens engineered in Dubai',
      ru: 'Boffi — архитектурные монолитные кухни в Дубае под ключ',
      ar: 'Boffi — مطابخ العرض المعمارية الإيطالية في دبي على المفتاح',
    },
    heroText: {
      uk: 'Беремо повний технічний супровід кухонь Boffi: точну розводку каналізації в стяжці під острів, поєднання зі слэбами каменю і бездоганний фінішний монтаж.',
      en: 'From recessed slab drainage inside island floors to stone mitre alignment and Gaggenau/Miele cavity tolerance checks, we manage Boffi kitchens under one contract.',
      ru: 'Полностью интегрируем кухни Boffi в конструктив дубайской виллы: выводим воду, электрику и вентиляцию в полу точно под остров, привозим из Италии и монтируем с ювелирным примыканием.',
      ar: 'نربط مطابخ Boffi بالهيكل الهندسي للفيلا من خلال تأسيس تصريف المياه والتهوية بدقة تحت الجزر، والشحن من إيطاليا، والتركيب الدقيق بتفاوتات ملليمترية.',
    },
    history: {
      heading: {
        uk: 'Культова школа італійської кухонної архітектури',
        en: 'Italian architectural minimalism since 1934',
        ru: 'С 1934 года: когда кухня становится скульптурой гостиной',
        ar: 'ريادة المطبخ المعماري الإيطالي منذ عام 1934',
      },
      lead: {
        uk: 'Заснована Пʼєро Боффі у 1934 році майстерня першою вивела кухню з утилітарної зони в парадний архітектурний обʼєм, створивши легендарні системи Minikitchen (1963) і безручкову Xila (1972).',
        en: 'Originating as Piero Boffi’s Brianza workshop in 1934, the company pioneered built-in kitchen modularity—introducing Joe Colombo’s MoMA-featured Minikitchen (1963) and handleless Xila (1972).',
        ru: 'С 1934 года дом Boffi превратил кухню в центр гостиной — от культового мобильного блока Minikitchen Джо Коломбо (1963) и первой кухни без ручек Xila (1972) до монолитов Захи Хадид.',
        ar: 'منذ تأسيسها عام 1934، نقلت Boffi المطبخ من حيز الخدمة إلى قلب الصالة عبر أيقونات مثل Minikitchen (1963) وأول مطبخ بدون مقابض Xila (1972).',
      },
      body: {
        uk: 'У дубайських резиденціях шоу-кухня Boffi часто відкрита на 100-метрову вітальню та терасу. Помилка на 15 мм у підведенні каналізації, розетці острова чи ніші під високі колони руйнує геометрію камʼяних фасадів. Наш інженерний департамент контролює кожен вузол ще до заливки підлогової стяжки, а також синхронізує шоу-кухню із закритою технічною кухнею (wet kitchen).',
        en: 'Across luxury estates on Palm Jumeirah and Emirates Hills, architectural stone islands require zero visible plumbing trenches, calibrated under-island downdraft ventilation and crisp cavity clearances for integrated columns. We control structural slab penetrations before tiling while synchronizing show kitchens seamlessly with heavy-duty back-of-house wet kitchens.',
        ru: 'В виллах Дубая парадная шоу-кухня Boffi не терпит видимых швов и ошибок в закладных. Наша команда закладывает в стяжку каналы притока/отвода вытяжки, герметичные выводы воды и точные размеры гипсокартонных ниш под колонные шкафы до старта черновой отделки.',
        ar: 'في فلل دبي، يتكامل مطبخ العرض المفتوح مع الصالة الفاخرة ويتطلب إخفاءً تاماً للأنابيب والتهوية السفلية ومقاسات دقيقة للخزائن الغاطسة. نشرف على كل فتحة وتمديد داخل الخرسانة والأرضيات قبل التبليط، مع تنسيق مطبخ الخدمة الخلفي.',
      },
    },
    collections: [
      {
        code: '01',
        name: { uk: 'Xila (Luigi Massoni, 1972 / сучасна версія)', en: 'Xila Handleless Kitchen System', ru: 'Xila (первая система без ручек, эволюция с 1972 г.)', ar: 'نظام Xila بدون مقابض' },
        focus: { uk: 'Фігурний алюмінієвий профіль під стільницею', en: 'Iconic recessed aluminum profile & continuous fronts', ru: 'Утопленный профиль и цельная вертикаль фасадов', ar: 'مجرى ألمنيوم غاطس وواجهات متصلة' },
        description: {
          uk: 'Легендарна безручкова геометрія з тонким металізованим швом відкриття, адаптована під сучасні лаки, метал і мармур.',
          en: 'Signature architectural restraint paired cleanly with hand-treated stainless steel, dark veneers and solid stone fronts.',
          ru: 'Чистейшая горизонталь острова без накладных ручек с точным зазором под захват ладонью.',
          ar: 'بساطة معمارية أصلية مع مجرى فتح غاطس وتشطيبات الستيل المطلي باليد والأخشاب الداكنة والرخام.',
        },
      },
      {
        code: '02',
        name: { uk: 'Cove (Zaha Hadid Design) та Salinas (Patricia Urquiola)', en: 'Cove (Zaha Hadid) & Salinas', ru: 'Cove (Zaha Hadid Design) и Salinas', ar: 'تصاميم Cove وSalinas' },
        focus: { uk: 'Монолітний скульптурний острів із каменю та металу', en: 'Sculpted cantilevered island profiles & modular metal tubing', ru: 'Текучая геометрия монолита и тактильные материалы', ar: 'جزيرة نحتية أحادية الكتلة ومعادن مطعمة' },
        description: {
          uk: 'Флагманські острівні композиції, що стирають межу між архітектурним арт-обʼєктом і ергономічною кулінарною станцією.',
          en: 'Statement islands featuring undulating chamfered Corian, natural marble slabs and lightweight structural framing.',
          ru: 'Знаковые острова, превращающие центральную зону виллы в галерейный арт-объект с продуманной эргономикой.',
          ar: 'جزر عرض استثنائية تمحو الحدود بين النحت المعماري وأداء الطهي الاحترافي.',
        },
      },
      {
        code: '03',
        name: { uk: 'Системи K14, Aprile й ванні модулі Boffi', en: 'K14, Aprile & Architectural Bath Integration', ru: 'Системы K14, Aprile и интеграция ванных зон', ar: 'أنظمة K14 وAprile وتكامل الحمامات' },
        focus: { uk: '45° запил фасадів і єдина стилістика з санвузлами', en: 'Beveled 30–45° edge detailing across kitchens & baths', ru: 'Фацетная кромка и моноблоки с ванными Boffi', ar: 'حواف مشطوفة بزاوية دقيقة وتكامل مع الحمامات' },
        description: {
          uk: 'Скошені верхні кромки фасадів та стійки з гарячекатаної сталі, Corian® та природного каменю.',
          en: 'Angled edge profiles eliminating bulky handles, crafted in durable matte metals and stone compatible with master suites.',
          ru: 'Тонкий скос верхней кромки фасада и уникальная обработка металла и каменного шпона по всей вилле.',
          ar: 'حواف علوية مشطوفة تغني عن المقابض بتشطيبات معدنية وحجرية تتناغم مع أجنحة الحمامات.',
        },
      },
    ],
    materialsAndTech: {
      heading: {
        uk: 'Інженерні вимоги та унікальні матеріали Boffi',
        en: 'Tactile finishes & GCC rough-in tolerances',
        ru: 'Материалы и инженерная подготовка в ОАЭ',
        ar: 'الخامات الدقيقة وتجهيزات البنية التحتية في الإمارات',
      },
      intro: {
        uk: 'Робота зі сталевими стільницями, лакованим шпоном, склом та природним каменем вимагає бездоганного планування витяжки, електрики та водопідготовки.',
        en: 'Solid stone monoliths, architectural stainless steel worktops and touch lacquers require pre-screed MEP coordination and GCC-rated appliances.',
        ru: 'Стальные бесшовные столешницы, травленая латунь и каменные фасады требуют высокой точности всех коммуникаций на стадии строительства.',
        ar: 'تتطلب أسطح الستيل غير الملحومة والنحاس المعالج والأحجار الطبيعية دقة هندسية كاملة للتمديدات في مرحلة البناء.',
      },
      specs: [
        {
          label: { uk: 'Підведення каналізації й живлення в острів', en: 'Slab Penetrations & Drainage', ru: 'Коммуникации острова в стяжке', ar: 'التمديدات الأرضية للجزيرة' },
          value: { uk: 'Точне трасування у стяжці з ухилом 2% під мийку, подрібнювач і витяжний канал downdraft.', en: 'Recessed screed water lines, power spurs and flat-duct downdraft exhaust coordinates mapped on site.', ru: 'Закладываем трассы воды, фильтрации и плоского канала вытяжки внутри стяжки до укладки камня.', ar: 'تمديد أنابيب المياه والكهرباء ومجرى الشفط السفلي داخل الأرضية قبل تبليط الرخام.' },
        },
        {
          label: { uk: 'Глибина ніші під колони 620–650 мм', en: 'Zero-Protrusion Column Niches', ru: 'Скрытые ниши под мебельные колонны', ar: 'تجاويف دقيقة لخزائن الأعمدة' },
          value: { uk: 'Виводимо суворі внутрішні розміри ніші в рівень зі стіною під холодильні та винні колони.', en: 'Plaster-flush pockets engineered around GCC 230V/50Hz refrigeration venting clearances.', ru: 'Точная геометрия ниш с расчётом конвекции тепла для встраиваемых холодильников в климате ОАЭ.', ar: 'أبعاد جدارية دقيقة مع مسارات تهوية مخصصة للثلاجات المدمجة ضمن حرارة دبي.' },
        },
        {
          label: { uk: 'Нержавіюча сталь, латунь і Corian®', en: 'Hand-Brushed Steel & Stone', ru: 'Сталь, окисленная латунь и слэбы', ar: 'الستيل الممشط والنحاس والأحجار' },
          value: { uk: 'Унікальні ручні обробки металів і природний камінь із просоченням від плям та кислот.', en: 'Hand-patinated steel, orbital titanium brass and sealed natural stone resisting culinary acidity.', ru: 'Матовая орбитальная шлифовка стали и защита камня от бытовых кислот и температурных перепадов.', ar: 'معالجة الستيل بالحركة الدائرية وعزل الأحجار الطبيعية ضد البقع والحرارة.' },
        },
        {
          label: { uk: 'Техніка 230V / 50Hz GCC-стандарту', en: 'GCC Power & Water Conditioning', ru: 'Увязка техники под сеть ОАЭ', ar: 'مطابقة الكهرباء والفلاتر لمعيار الإمارات' },
          value: { uk: 'Узгодження виводів трифазного навантаження та фільтрів очищення води під європейські прилади.', en: 'Coordinated DEWA isolator switches and UV/mineral water chillers directly behind wet-zone cabinetry.', ru: 'Вывод отключающих автоматов DEWA и фильтров питьевой воды за цоколем или в хозблоке.', ar: 'توزيع مفاتيح العزل المعتمدة من DEWA وأنظمة تنقية المياه خلف الوحدات المدمجة.' },
        },
      ],
    },
    applications: {
      heading: {
        uk: 'Архітектурні сценарії кухонь Boffi',
        en: 'Kitchen topologies delivered in Dubai',
        ru: 'Сценарии организации кухонь Boffi',
        ar: 'تشكيلات مطابخ Boffi المنفذة في دبي',
      },
      intro: {
        uk: 'Розділяємо парадний сценарій шоу-кухні для прийому гостей та ергономічну технічну зону приготування.',
        en: 'Choreographing open dining islands cleanly alongside discreet pocket-door culinary zones.',
        ru: 'Сочетаем скульптурную парадную шоу-кухню со скрытой рабочей кухней для шеф-повара.',
        ar: 'الفصل الأنيق بين جزيرة العرض المفتوحة للضيوف ومطبخ التحضير الخلفي المخفي.',
      },
      spaces: [
        {
          title: { uk: 'Парадна шоу-кухня у вітальні', en: 'Open-Salon Architectural Island', ru: 'Парадный монолит в гостиной', ar: 'جزيرة عرض نحتية مفتوحة بالصالة' },
          text: { uk: 'Стіл-острів із природного мармуру або металу стає точкою для сніданків і коктейлів без ознак побуту.', en: 'Minimal monolithic island housing concealed induction and retractable taps aligned with living millwork.', ru: 'Лаконичный каменный остров без видимых шкафов заподлицо со стеновыми панелями зала.', ar: 'جزيرة حجرية أنيقة تضم مواقد حثية مخفية مع جدار خزائن متساوٍ مع الديكور.' },
        },
        {
          title: { uk: 'Закрита робоча кухня за кишеньковими дверима', en: 'Back-of-House Wet Kitchen Link', ru: 'Техническая кухня (Dirty / Wet Kitchen)', ar: 'الربط مع مطبخ الخدمة الخلفي' },
          text: { uk: 'Кишенькові або приховані прохідні двері поєднують парадний зал із гарячою кухнею для персоналу.', en: 'Flush pass-through cabinetry connecting show dining directly to commercial-grade ventilation wet kitchens.', ru: 'Потайная дверь в фасаде колонн ведёт на профессиональную закрытую кухню с мощной вытяжкой.', ar: 'باب مخفي مدمج ضمن واجهة الخزائن يربط المطبخ الأمامي بمنطقة الطهي الثقيل والتهوية القوية.' },
        },
        {
          title: { uk: 'Вуличні барбекю й лаунж-кухні Boffi Open', en: 'Terrace & Rooftop Entertainment Bars', ru: 'Зоны бара и кухни на крыше пентхаусов', ar: 'مطابخ التراسات والأسطح الخارجية' },
          text: { uk: 'Стійкі до прибережної вологи сталеві модулі для критих веранд біля басейну.', en: 'Weather-sealed AISI 316 marine steel modules serving shaded rooftop cabanas and terraces.', ru: 'Атмосферостойкие стальные станции для панорамных террас в Пальм Джумейре.', ar: 'وحدات ستيل بحري مقاومة للطقس والرطوبة لخدمة تراسات المسابح والروفتوب.' },
        },
      ],
    },
    dubaiProcurement: {
      heading: {
        uk: 'Повний цикл інженерії та монтажу Boffi',
        en: 'End-to-end engineering, shipping & assembly',
        ru: 'Этапы работы с кухнями Boffi в Дубае',
        ar: 'مراحل التصميم والتوريد والتركيب لمطابخ Boffi',
      },
      intro: {
        uk: 'Беремо технічну відповідальність за креслення привʼязок, доставку, слэби стільниці та пусконаладку побутової техніки.',
        en: 'Integrated management across MEP blueprints, Italian cabinetry dispatch, countertop templating and appliance installation.',
        ru: 'От первой схемы розеток в полу до финальной юстировки зазоров и подключения встраиваемой техники.',
        ar: 'من مخططات السباكة والكهرباء الأرضية الأولى وحتى تركيب الأسطح الرخامية وضبط المفاصل وتجربة الأجهزة.',
      },
      inclusions: [
        { uk: 'Креслення точних точок води, 230V і вентиляції', en: 'Full MEP point blueprint prior to screed', ru: 'Инженерные схемы выводов воды, электрики и вытяжки', ar: 'مخططات دقيقة لنقاط المياه والكهرباء والتهوية' },
        { uk: 'Координація слэбів стільниць та побутової техніки', en: 'Appliance cavity & marble slab templating', ru: 'Увязка техники и выреза каменных/стальных столешниц', ar: 'مطابقة مقاسات الأجهزة وقص الرخام والستيل' },
        { uk: 'Імпорт в ОАЕ у спецупаковці й клімат-склад', en: 'Crating, UAE customs & buffered storage', ru: 'Морской/авиа фрахт в Дубай и закрытый склад', ar: 'التغليف المتخصص والجمارك والتخزين المبرد بدبي' },
        { uk: 'Сертифікований монтаж і герметизація вузлів', en: 'Certified fitting, stone jointing & testing', ru: 'Монтаж, стыковка камня, пуск техники и сдача', ar: 'التركيب الميزاني وربط الأسطح وتجربة الأجهزة' },
      ],
      steps: [
        {
          title: { uk: 'Інженерне проєктування та ТЗ будівельникам', en: 'MEP Blueprints & Site Rough-In', ru: 'Инженерное ТЗ на черновые выводы', ar: 'مخطط التأسيس الفني للمقاولين' },
          text: { uk: 'Видаємо креслення під підведення у плиті перекриття та ніші ще до штукатурних робіт.', en: 'Issue drainage, electrical and ductwork points clearly before wall framing closes.', ru: 'Фиксируем глубину штроб, вывод кабелей и привязку венткоробов до отделочных работ.', ar: 'تثبيت مواقع التمديدات الأرضية والجدارية ومجاري الشفط قبل اللياسة.' },
        },
        {
          title: { uk: 'Лазерний фінальний обмір і запуск на фабриці', en: 'Laser Sign-off & Italian Build', ru: 'Лазерный обмер и заказ под Миланом', ar: 'الرفع بالليزر وإطلاق التصنيع' },
          text: { uk: 'Фіксуємо фактичні розміри після стяжки й штукатурки, щоб виключити підрізки на місці.', en: 'Run 3D laser checks over finished plaster/screed prior to Italian production release.', ru: 'Проводим контрольный замер по чистовым стенам перед производством в Лентате-суль-Севезо.', ar: 'مسح ليزري ثلاثي الأبعاد بعد اللياسة والأرضيات قبل اعتماد المقاسات بالمصنع.' },
        },
        {
          title: { uk: 'Логістика і розмитнення в ОАЕ', en: 'Customs & Warehouse Buffer', ru: 'Логистика, таможня и хранение в Дубае', ar: 'الشحن إلى دبي والتخزين' },
          text: { uk: 'Привозимо корпуси й довгомірні стільниці, зберігаючи на складі до завершення робіт у будинку.', en: 'Clear Dubai port customs cleanly and hold until house dust-free finishing completes.', ru: 'Сохраняем лакированные фасады и каменные части на складе до этапа чистового монтажа.', ar: 'التخليص الجمركي وحفظ الشحنات بعيداً عن الغبار لحين جاهزية التركيب النهائي.' },
        },
        {
          title: { uk: 'Збирання, установка техніки та перевірка герметичності', en: 'Installation, Stone Jointing & Testing', ru: 'Монтаж, стык столешниц и пуск техники', ar: 'التركيب وتوصيل الأجهزة والفحص' },
          text: { uk: 'Виставляємо каркаси за лазером, стикуємо камінь/сталь, підключаємо воду та прилади.', en: 'Assemble island structures plumb, join slab countertops cleanly, fit brassware and commission appliances.', ru: 'Выставляем остров по лазерному уровню, монтируем столешницы, сантехнику и тестируем технику.', ar: 'وزن الخزائن والجزر بالليزر، وتثبيت الأسطح والخلاطات، واختبار كامل الأجهزة المدمجة.' },
        },
      ],
    },
    alternativeSlugs: ['bulthaup', 'valcucine', 'poliform'],
    relatedServices: ['procurement', 'interior-design', 'engineering-systems'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { uk: 'Чи є ви офіційним дилером Boffi в Дубаї?', en: 'Is The Wall Building an official Boffi dealer?', ru: 'Вы являетесь официальным дилером Boffi в Дубае?', ar: 'هل The Wall Building وكيل رسمي لمطابخ Boffi؟' },
        a: {
          uk: 'Ні, ми не заявляємо статус офіційного дилера. Ми виступаємо незалежним генеральним підрядником і студією комплектації: координуємо інженерію, закуповуємо оригінальні модулі за проєктом замовника та монтуємо їх під ключ.',
          en: 'No. We do not claim official factory dealership status. We act independently as a turnkey build, MEP and procurement studio organizing project specification, genuine European import and site installation.',
          ru: 'Нет. Мы не заявляем статус официального дилера — работаем как независимая инжиниринговая и строительная компания полного цикла, обеспечивая техническую привязку, закупку по проекту, доставку и профессиональный монтаж.',
          ar: 'لا ندّعي صفة الوكيل الرسمي. نعمل كشركة هندسية وبناء مستقلة متكاملة لتنسيق المواصفات وشراء القطع الأصلية لصالح مشروعكم وإدارة الشحن والتركيب في دبي.',
        },
      },
      {
        q: { uk: 'На якому етапі ремонту потрібно подавати проєкт кухні Boffi у роботу?', en: 'When should kitchen rough-ins be locked during villa construction?', ru: 'На каком этапе ремонта нужно согласовать проект кухни Boffi?', ar: 'في أي مرحلة من البناء يجب اعتماد مخطط مطبخ Boffi؟' },
        a: {
          uk: 'Технічні виводи під острів слід затвердити ще до влаштування підлогової стяжки, а точні розміри заносимо після завершення штукатурних і малярних підготовчих робіт.',
          en: 'Under-island water, drainage and floor exhaust routes must be locked prior to screed pour; final millimetre millwork manufacturing confirms right after plastering.',
          ru: 'Трассировку воды, канализации и вытяжки под остров необходимо утвердить до заливки стяжки пола, а финальный заказ на фабрику подавать по завершении оштукатуривания ниш.',
          ar: 'يجب اعتماد تمديدات المياه والصرف والتهوية للجزيرة قبل صب الأرضيات، ثم إجراء المسح الليزري النهائي بعد اللياسة وقبل التصنيع.',
        },
      },
      {
        q: { uk: 'Чи підбираєте ви одразу техніку Gaggenau чи Miele в єдиному проєкті?', en: 'Do you coordinate Gaggenau or Miele appliances directly into Boffi plans?', ru: 'Увязываете ли вы встроенную технику Gaggenau и Miele в проект кухни?', ar: 'هل يتم تنسيق ودمج أجهزة Gaggenau وMiele ضمن عقد المطبخ؟' },
        a: {
          uk: 'Так, ми комплектуємо шоу-кухню технікою GCC-специфікації (230V/50Hz), узгоджуємо вентиляційні зазори за шафами й встановлюємо всі прилади за єдиною гарантією.',
          en: 'Yes. We specify and supply GCC-voltage (230V/50Hz) integrated appliances simultaneously so ventilation ducts, transformer bays and flush fronts align without gaps.',
          ru: 'Да, подбираем и поставляем технику стандарта ОАЭ (GCC 230V/50Hz) в единой ведомости, контролируя приточно-вытяжные зазоры внутри шкафов.',
          ar: 'نعم، نوفر الأجهزة الكهربائية المدمجة وفق معيار الخليج (230V/50Hz) ضمن نفس الخطة الهندسية لضمان تطابق التهوية والفتحات.',
        },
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
    country: { uk: 'Німеччина', en: 'Germany', ru: 'Германия', ar: 'ألمانيا' },
    origin: {
      uk: 'Боденкірхен (Баварія), Німеччина · Засновано в 1949 р.',
      en: 'Bodenkirchen (Bavaria), Germany · Founded 1949',
      ru: 'Боденкирхен (Бавария), Германия · Основано в 1949 г.',
      ar: 'بودنكيرشن (بافاريا)، ألمانيا · تأسست عام 1949',
    },
    leadTime: {
      uk: '16–20 тижнів (німецьке виробництво і монтаж у Дубаї)',
      en: '16–20 weeks Bavarian engineering & Dubai installation',
      ru: '16–20 недель (производство в Баварии и сборка в Дубае)',
      ar: '16–20 أسبوعاً للتصنيع البافاري والشحن والتركيب في دبي',
    },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: {
      uk: {
        title: 'Німецькі кухні Bulthaup у Дубаї (b3, b2) — інженерія та монтаж під ключ',
        description: 'Комплектація резиденцій і пентхаусів у Дубаї архітектурними кухнями Bulthaup b3 та b2: силова стіна навантаження, фрахт і точне встановлення.',
      },
      en: {
        title: 'Bulthaup b3 & b2 Kitchen Systems in Dubai | The Wall Building',
        description: 'Engineering wall-hung multi-function framing, European procurement and turnkey fit-out of Bulthaup b3 and b2 architectural kitchens across Dubai.',
      },
      ru: {
        title: 'Немецкие кухни Bulthaup в Дубае (b3, b2) — проектирование и монтаж',
        description: 'Подбор, расчёт силовой несущей стены b3, поставка из Баварии и чистовой монтаж немецких кухонь Bulthaup в виллах и апартаментах Дубая.',
      },
      ar: {
        title: 'توريد وتركيب مطابخ Bulthaup b3 الألمانية في دبي | The Wall Building',
        description: 'الهندسة الجدارية الحاملة لأنظمة Bulthaup b3 وb2 وتوريدها من بافاريا مع التركيب الفائق الدقة للفلل في دبي.',
      },
    },
    heroTitle: {
      uk: 'Bulthaup — баварська інженерна ергономіка кухні у Дубаї',
      en: 'Bulthaup — Bavarian architectural kitchen engineering in Dubai',
      ru: 'Bulthaup — немецкая инженерная архитектура кухни в Дубае',
      ar: 'Bulthaup — الهندسة البافارية المتطورة للمطابخ في دبي',
    },
    heroText: {
      uk: 'Професійне впровадження систем Bulthaup b3 та b2 у Дубаї: розрахунок анкерних вузлів мультифункціональної стіни на бетон або блок, доставка і монтаж до часток міліметра.',
      en: 'We align Bulthaup’s b3 floating steel wall system to structural villa masonry, coordinate aluminum–veneer finishes and execute laser-precise German fit-out on site.',
      ru: 'Проектируем и устанавливаем кухни Bulthaup b3 с силовой рамой «парящей стены»: берём на себя расчёт креплений в бетон, скрытую инженерию, доставку из Германии и юстировку.',
      ar: 'ننفذ مطابخ Bulthaup b3 بنظام الجدار الفولاذي المعلق في فلل دبي، متكفلين بتصميم التثبيت الهيكلي والكهرباء المخفية والشحن من بافاريا والتركيب الدقيق.',
    },
    history: {
      heading: {
        uk: 'Ергономіка, архітектура навантажень і школа Отля Айхера',
        en: 'Since 1949: Bavarian craft meets Otl Aicher ergonomics',
        ru: 'С 1949 года: архитектура функциональности и точность Баварии',
        ar: 'منذ 1949: الدقة الهندسية البافارية وعلم بيئة العمل',
      },
      lead: {
        uk: 'Заснована Мартіном Бультхаупом у 1949 році компанія разом із мислителем Отлем Айхером перетворила кухню з набору шафок на ергономічну систему «живого простору» (System Concept 12, b3 і b2).',
        en: 'Founded by Martin Bulthaup in 1949 in Lower Bavaria, the house partnered with Bauhaus-rooted theorist Otl Aicher to redefine human-scale culinary architecture through the b3 system.',
        ru: 'С 1949 года фабрика в Нижней Баварии развивает концепцию эргономики и честных материалов. Легендарная система Bulthaup b3 перенесла весь вес кухни на единую многофункциональную стену-раму.',
        ar: 'منذ تأسيس مارتن بولتوب للمصنع عام 1949، طورت الشركة بالتعاون مع المفكر التصميمي أوتل آيشر مفاهيم الوضوح الوظيفي مثل نظام Bulthaup b3 الجداري المعلق.',
      },
      body: {
        uk: 'Для встановлення системи Bulthaup b3 критично важливо заздалегідь узгодити конструкцію «розвантажувальної» сталевої стіни з несівною цеглою чи бетоном вілли, оскільки слабкі гіпсокартонні перегородки не тримають консольне навантаження важких модулів без спеціальних каркасів. Наша інженерна команда вирішує цю задачу на етапі чорнового будівництва.',
        en: 'Installing a genuine Bulthaup b3 floating multi-function wall demands structural masonry or engineered subframe anchor calculations—standard drywall skins cannot sustain cantilevered base bays and aluminum shelving safely. Our site engineers audit wall composition and floor slab leveling months ahead of German container arrival.',
        ru: 'Уникальная система Bulthaup b3 позволяет подвесить все тумбы над полом за счёт несущей рамы, но предъявляет жёсткие требования к несущей способности стены за панелями. Мы заранее проверяем материал перегородки, монтируем закладной стальной каркас (если стена каркасная) и выводим инженерные точки за панелью.',
        ar: 'تعتمد مطابخ b3 على جدار فولاذي حامل لتحمل الأثقال وتعليق الخزائن بعيداً عن الأرضية، وهو ما يستلزم تدعيم الجدران الحاملة أو الجبسية بهياكل فولاذية مسبقة؛ وهو جزء أساسي من إشرافنا الهندسي بالموقع.',
      },
    },
    collections: [
      {
        code: '01',
        name: { uk: 'Bulthaup b3 (багатофункціональна стіна)', en: 'Bulthaup b3 Multi-Function Wall Architecture', ru: 'Bulthaup b3 (парящая архитектура стены)', ar: 'نظام Bulthaup b3 الجداري' },
        focus: { uk: 'Підвісні модулі, сталеві та алюмінієві поверхні', en: 'Structural load-bearing wall & floating aluminum–veneer fronts', ru: 'Несущая рама, парящие базы и функциональные панели', ar: 'جدار معدني حامل وخزائن معلقة' },
        description: {
          uk: 'Універсальна архітектурна система з глибиною навісних функціональних модулів для спецій, розеток, миття і техніки.',
          en: 'Signature hanging kitchen framing shifting plumbing, wiring and mechanical bays into a razor-clean functional wall spine.',
          ru: 'Флагманская система с разгрузкой пола, парящими модулями и встраиваемыми функциональными нишами.',
          ar: 'النظام الأيقوني الذي يدمج السباكة والكهرباء ورفوف التحضير داخل عمود فقري جداري أنيق ومعلق.',
        },
      },
      {
        code: '02',
        name: { uk: 'Bulthaup b2 («майстерня шеф-кухаря»)', en: 'Bulthaup b2 Kitchen Workshop & Workbench', ru: 'Bulthaup b2 (кухонная мастерская-верстак)', ar: 'مطبخ Bulthaup b2 المنفتح' },
        focus: { uk: 'Три незалежні блоки: верстак, шафа інструментів, техніка', en: 'Freestanding cabinetry chests & precision stainless workbenches', ru: 'Свободностоящие модули и верстак из дуба и стали', ar: 'طاولة عمل حرة وخزائن مجمعة للقطع' },
        description: {
          uk: 'Концепція «вільної кухні» для лофтів і відкритих пентхаусів із можливістю мобільного розміщення без кріплення до стін.',
          en: 'Curated freestanding architectural chests paired with clean-lined islands suited for open Dubai penthouses.',
          ru: 'Модульная концепция мастерской с открытыми рабочими столами-верстаками и высокими шкафами хранения.',
          ar: 'مفهوم ورشة المطبخ الحرة المناسبة لوحدات اللوفت والبنتهاوس حيث تبرز طاولة العمل والخزائن المستقلة.',
        },
      },
      {
        code: '03',
        name: { uk: 'Bulthaup b Solitaire (архітектурні предмети простору)', en: 'Bulthaup b Solitaire Open Living Elements', ru: 'Bulthaup b Solitaire (открытые объекты зала)', ar: 'وحدات Bulthaup b Solitaire المفتوحة' },
        focus: { uk: 'Дубові рами, матовий чорний алюміній і вставки зі сталі', en: 'Modular open-grid oak & matte black aluminum living plinths', ru: 'Несущие дубовые и стальные стеллажи для гостиной и столовой', ar: 'إطارات بلوط وألمنيوم أسود مطفي للصالات' },
        description: {
          uk: 'Елементи плавного переходу кухні в їдальню й вітальню без глухих меблів.',
          en: 'Architectural grids bridging dining, preparation and living room horizons smoothly.',
          ru: 'Свободностоящие элементы, связывающие зону приготовления и столовую в единую сетку.',
          ar: 'وحدات مفتوحة تربط بمرونة بين منطقة الطعام والمطبخ والصالة دون عوائق بصرية.',
        },
      },
    ],
    materialsAndTech: {
      heading: {
        uk: 'Матеріали й технічні вузли з точністю Баварії',
        en: 'German anodized metals & structural engineering',
        ru: 'Немецкие материалы и строительная точность',
        ar: 'الخامات الألمانية المؤكسدة والدقة الهندسية',
      },
      intro: {
        uk: 'Особливість Bulthaup — ексклюзивно анодовані сплави, тонкошаровий шпон з алюмінієвою підосновою та вузли примикання без зайвого декору.',
        en: 'Proprietary multi-layer aluminum-backed veneers, cold-rolled steel surfaces and custom functional interior boxes.',
        ru: 'Фирменные анодированные сплавы, многослойный шпон на металлической основе и прецизионные функциональные ящики без люфта.',
        ar: 'سبائك ألمنيوم مؤكسدة حصرية وقشرة خشب متعددة الطبقات مدعمة بالألمنيوم وأدراج دقيقة خالية من التفاوتات.',
      },
      specs: [
        {
          label: { uk: 'Анодований алюміній і шпон із підкладкою', en: 'Aluminum-Core Millwork', ru: 'Алюминий и шпон на металлической базе', ar: 'الألمنيوم والقشرة المدعمة بالمعدن' },
          value: { uk: 'Захист від перепадів вологості в зоні біля води та тривала геометрія тонких кромкок 1 см.', en: 'Aluminum core layering prevents timber warping near dishwashers and chilled coastal windows.', ru: 'Алюминиевая прослойка защищает дверцы от деформации при работе рядом с паром и влагой.', ar: 'طبقة الألمنيوم الداخلية تمنع تقوّس الخشب بالقرب من البخار أو الواجهات المبردة.' },
        },
        {
          label: { uk: 'Силова стіна-рама b3', en: 'Cantilever Wall Frame Spec', ru: 'Инженерия несущей стены b3', ar: 'هندسة الجدار الحامل b3' },
          value: { uk: 'Розрахунок хімічних анкерів у бетон чи встановлення прихованого сталевого каркаса за обшивкою.', en: 'Engineered steel subframing behind decorative plaster supports wall-hung modules effortlessly.', ru: 'Монтаж скрытых стальных стоек внутри перегородки под расчётные нагрузки тумб и техники.', ar: 'تثبيت ركائز فولاذية مخفية خلف التشطيب لتحمل الأوزان الثقيلة للمعدات والوحدات المعلقة.' },
        },
        {
          label: { uk: 'Сітка ергономічних функціональних ящиків', en: 'Custom Timber Prism Inserts', ru: 'Органайзеры ящиков из массива', ar: 'منظمات الأدراج الموشورية الدقيقة' },
          value: { uk: 'Індивідуальне вкладання дубових та гумових перегородок під кулінарний інвентар власника.', en: 'Modular solid oak prisms lock tableware, knives and spice containers ergonomically in drawer interiors.', ru: 'Система съёмных дубовых перегородок и держателей точно под эргономику готовки.', ar: 'نظام فواصل من البلوط المصمت لتنظيم أدوات المطبخ والسكاكين بمرونة تامة.' },
        },
        {
          label: { uk: 'Клімат і сервісна привʼязка в Дубаї', en: 'DEWA Access Behind Functional Panels', ru: 'Сервисный доступ за панелями стены', ar: 'نوافذ صيانة مخفية خلف الجدار' },
          value: { uk: 'Знімні панелі стіни забезпечують доступ до кранів перекриття та розеток за 30 секунд.', en: 'Functional removable wall panels leave water isolation valves and power breakers safely accessible.', ru: 'Скрытая техническая зона стены позволяет быстро добраться до запорной арматуры и розеток.', ar: 'ألواح جدارية قابلة للنزع تتيح الوصول السريع لمحابس المياه والقواطع عند الصيانة.' },
        },
      ],
    },
    applications: {
      heading: {
        uk: 'Типові обʼєкти впровадження Bulthaup',
        en: 'Architectural placements in Dubai homes',
        ru: 'Применение кухонь Bulthaup в Дубае',
        ar: 'تطبيقات مطابخ Bulthaup في دبي',
      },
      intro: {
        uk: 'Ідеальна точність геометрії підходить архітектурним віллам із бетоном, склом, натуральним деревом і відкритими планами.',
        en: 'Ideally suited for minimalist concrete-and-glass estates, waterfront penthouses and architect-designed sanctuaries.',
        ru: 'Безупречно вписывается в минималистичные виллы с чистым бетоном, крупноформатным камнем и широким остеклением.',
        ar: 'تتناغم بشكل مثالي مع الفلل الحديثة المعتمدة على الخرسانة المعمارية والأحجار والزجاج البانورامي.',
      },
      spaces: [
        {
          title: { uk: 'Шоу-кухня з невагомими модулями над каменем', en: 'Floating Wall Elevation Show Kitchens', ru: 'Скульптурные парящие линии в зале', ar: 'خطوط مطابخ معلقة تبرز أرضيات الرخام' },
          text: { uk: 'Підлогові слэби безперервно заходять під підвісні секції b3, зберігаючи відчуття простору.', en: 'Continuous floor marble extends unobstructed beneath wall-mounted cabinets to magnify room breadth.', ru: 'Рисунок слэбов мрамора беспрепятственно уходит под парящие базы, расширяя визуальный объём зала.', ar: 'استمرارية ألواح الرخام أسفل الوحدات المعلقة تضفي اتساعاً بصرياً مبهراً للصالة.' },
        },
        {
          title: { uk: 'Кулінарні острови-верстаки для приватних шефів', en: 'Chef-Ergonomic Preparation Islands', ru: 'Кухонные острова высокой точности', ar: 'جزر تحضير مهيأة للطهاة الخاصين' },
          text: { uk: 'Робоча глибина стільниці та розміщення точок води під реальну траєкторію приготування.', en: 'Tuned counter depth, flush stainless wash wells and recessed task taps calibrated to culinary workflow.', ru: 'Увеличенная глубина рабочей зоны и вваренные в уровень мойки из нержавеющей стали.', ar: 'عمق عمل إضافي وأحواض غسيل مدمجة بدون حواف لتحسين انسيابية التحضير.' },
        },
        {
          title: { uk: 'Інтеграція високих кишенькових шаф техніки', en: 'Concealed Pocket Appliance Walls', ru: 'Скрытые колонны с выездными фасадами', ar: 'أعمدة خزائن بأبواب جيبية مخفية' },
          text: { uk: 'Високі двері ховаються у бічні пази шафи, відкриваючи кава-станцію або блок духовки.', en: 'Pocket doors tuck flush inside cabinetry pockets to reveal concealed breakfast bars cleanly.', ru: 'Откидные фасады прячутся внутрь корпуса, открывая зону завтраков или кофе-станцию.', ar: 'تنسحب الأبواب لداخل تجاويف الخزانة لتكشف عن ركن القهوة والإفطار بسلاسة.' },
        },
      ],
    },
    dubaiProcurement: {
      heading: {
        uk: 'Етапи роботи з Bulthaup у Дубаї',
        en: 'End-to-end Bavarian sourcing & installation',
        ru: 'Этапы проектирования, поставки и сборки',
        ar: 'مسار التصميم والشراء والتركيب من ألمانيا إلى دبي',
      },
      intro: {
        uk: 'Узгоджуємо конструктив стіни на будівельному майданчику, замовляємо деталі на заводі в Баварії й монтуємо з лазерною юстировкою.',
        en: 'Synchronizing Dubai structural backing framing cleanly with German manufacturing slots and certified site installation.',
        ru: 'Ведём технический надзор усиления стены на стройке, размещаем заказ в Боденкирхене и выполняем чистовой монтаж.',
        ar: 'إشراف كامل على تدعيم الجدران الحاملة بالموقع ومتابعة التصنيع في بافاريا والتركيب الميزاني الدقيق في دبي.',
      },
      inclusions: [
        { uk: 'Розрахунок і проєктування несівної рами за стіною', en: 'Load-bearing frame & backing wall design', ru: 'Расчёт усиления стены под навесные модули b3', ar: 'حساب وتصميم التدعيم الجداري المعلق للنظام b3' },
        { uk: 'Точні креслення води, витяжки і розетки у рамі', en: 'Flush MEP & DEWA service panel blueprints', ru: 'Детализация точек сантехники и электрики внутри стены', ar: 'مخططات دقيقة للسباكة والكهرباء خلف الألواح' },
        { uk: 'Фрахт в ОАЕ та кліматичне зберігання в Дубаї', en: 'Freight into UAE port & dust-free storage', ru: 'Доставка из Германии, таможня и сухой склад в Дубае', ar: 'الشحن من ألمانيا والتخليص الجمركي والتخزين المبرد' },
        { uk: 'Ювелирний монтаж, регулювання фасадів і пуск приладів', en: 'Laser leveling, appliance commissioning & warranty', ru: 'Прецизионная сборка, настройка зазоров и сдача под ключ', ar: 'التركيب بالليزر وموازنة الواجهات واختبار الأجهزة' },
      ],
      steps: [
        {
          title: { uk: 'Аудит несучих стін та інженерії обʼєкта', en: 'Structural Wall Audit & MEP Spec', ru: 'Проверка стен и закладка усиления', ar: 'فحص الجدران وتأسيس التدعيم' },
          text: { uk: 'Визначаємо несучу здатність стіни й інтегруємо металоконструкцію закладки до фінішу.', en: 'Coordinate concealed structural framing and MEP pipe drop coordinates well ahead of drywall closure.', ru: 'Монтируем расчётный металлический подрамник, если проект размещён на каркасной перегородке.', ar: 'تركيب الهيكل الفولاذي الداعم وضبط نقاط التمديدات قبل أعمال اللياسة.' },
        },
        {
          title: { uk: 'Лазерний контроль і замовлення у Баварії', en: 'Post-Plaster Survey & German Release', ru: 'Контрольный обмер и производство в Германии', ar: 'المسح الليزري وإصدار أمر التصنيع' },
          text: { uk: 'Знімаємо остаточні розміри приміщення та запускаємо виготовлення кухні в Боденкірхені.', en: 'Perform precision room measurement once wet trades finish before releasing Bavarian factory manufacture.', ru: 'Подтверждаем габариты проёма после штукатурки и запускаем изготовление компонентов в Германии.', ar: 'أخذ المقاسات النهائية بالليزر بعد انتهاء اللياسة وتأكيد التصنيع في بافاريا.' },
        },
        {
          title: { uk: 'Морська/авіадоставка і складський буфер', en: 'UAE Shipping & Climate-Controlled Hold', ru: 'Доставка, таможня и хранение', ar: 'الشحن إلى الإمارات والتخزين' },
          text: { uk: 'Організовуємо імпорт, митницю й очікуємо чистого фінішу підлог та стелі на віллі.', en: 'Handle UAE customs clearance and protect brushed metals until painters leave site.', ru: 'Оформляем импорт и выводим компоненты на виллу строго к этапу чистового монтажа.', ar: 'التخليص الجمركي وحفظ الأجزاء المعدنية والخشبية حتى انتهاء الدهان والتنظيف.' },
        },
        {
          title: { uk: 'Монтаж на силову раму та юстирування', en: 'Assembly & Precision Gap Alignment', ru: 'Чистовая установка и сдача с гарантией', ar: 'التركيب الميداني والضبط النهائي' },
          text: { uk: 'Фіксуємо стіну, підвішуємо секції, монтуємо острів та здаємо обʼєкт із перевіркою всіх зазорів.', en: 'Anchor load frame safely, level floating modules across uniform millimeter gaps and commission every bay.', ru: 'Собираем несущую конструкцию, выставляем фасады с миллиметровым зазором и тестируем технику.', ar: 'تثبيت الإطار الحامل وموازنة الفواصل بالملليمتر وتشغيل جميع الأجهزة والمغاسل.' },
        },
      ],
    },
    alternativeSlugs: ['boffi', 'valcucine', 'gaggenau'],
    relatedServices: ['procurement', 'engineering-systems', 'interior-design'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { uk: 'Ви є офіційним представництвом Bulthaup в ОАЕ?', en: 'Is The Wall Building an official Bulthaup franchise dealer?', ru: 'Вы официальный салон Bulthaup в Дубае?', ar: 'هل The Wall Building وكيل أو صالة عرض رسمية لعلامة Bulthaup؟' },
        a: {
          uk: 'Ні, ми не заявляємо статус офіційного дилера. Ми працюємо як незалежна компанія проектування, будівництва і комплектації, забезпечуючи технічний підбір, закупівлю за проєктом, логістику й монтаж під ключ.',
          en: 'No. We operate independently as a full-cycle construction and procurement contractor—not an official dealer—executing engineering coordination, European sourcing, UAE logistics and turnkey installation.',
          ru: 'Нет. Мы не заявляем статус официального дилера — работаем как независимая строительно-инжиниринговая компания комплектации, обеспечивая подбор по проекту, закупку оригинальных изделий, доставку и профессиональный монтаж в Дубае.',
          ar: 'لا ندّعي صفة الوكيل التجاري أو صالة العرض الرسمية؛ نعمل كمقاول هندسي مستقل لتصميم وتوريد وتركيب المطابخ الأصلية ضمن عقد مشروعكم المتكامل في دبي.',
        },
      },
      {
        q: { uk: 'Чи витримають гіпсокартонні стіни вілли підвісну систему Bulthaup b3?', en: 'Can villa drywall partitions support a wall-hung Bulthaup b3 kitchen?', ru: 'Выдержат ли стены в Дубае парящую нагрузку Bulthaup b3?', ar: 'هل تتحمل جدران الفلل العادية أوزان مطبخ Bulthaup b3 المعلق؟' },
        a: {
          uk: 'Звичайний гіпсокартон — ні. Для такого сценарію ми проєктуємо і встановлюємо інтегровану сталеву закладну раму із кріпленням у плиту перекриття та підлоги ще на стадії каркасних робіт.',
          en: 'Unreinforced gypsum alone cannot hold cantilevered bays; our MEP and structural builders install certified steel floor-to-slab subframes behind the wall finish specifically for b3.',
          ru: 'Обычный гипсокартон такую консольную нагрузку не несёт. Поэтому при ремонте наша строительная команда монтирует скрытый стальной силовой каркас от пола до плиты перекрытия ещё на черновой стадии.',
          ar: 'لا يتحمل الجبس التقليدي هذا الوزن المعلق؛ لذلك يقوم فريقنا الإنشائي بتركيب هيكل فولاذي حامل يمتد من الخرسانة الأرضية للسقف خلف الجبس قبل التشطيب.',
        },
      },
      {
        q: { uk: 'Скільки часу триває замовлення й монтаж кухні Bulthaup?', en: 'How long does Bulthaup engineering, import & fitting take in Dubai?', ru: 'Какой реальный срок изготовления и монтажа Bulthaup в Дубае?', ar: 'ما المدة الفعلية لتوريد وتركيب مطبخ Bulthaup في دبي؟' },
        a: {
          uk: 'Загальний цикл становить орієнтовно 16–20 тижнів із урахуванням підтвердження точних розмірів, виготовлення в Німеччині, доставки та фінальної збірки.',
          en: 'The full timeline is roughly 16–20 weeks from post-plaster laser verification through Bavarian fabrication, UAE customs and finished site assembly.',
          ru: 'В среднем 16–20 недель с момента снятия контрольных размеров до полной установки и сдачи кухни на объекте.',
          ar: 'تستغرق نحو 16 إلى 20 أسبوعاً من أخذ المقاسات النهائية بالليزر وحتى التسليم والاختبار الكامل بالموقع.',
        },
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
    country: { uk: 'Італія', en: 'Italy', ru: 'Италия', ar: 'إيطاليا' },
    origin: {
      uk: 'Порденоне (Фріулі), Італія · Засновано в 1980 р.',
      en: 'Pordenone (Friuli), Italy · Founded 1980',
      ru: 'Порденоне, Италия · Основано в 1980 г.',
      ar: 'بوردينوني، إيطاليا · تأسست عام 1980',
    },
    leadTime: {
      uk: '14–18 тижнів (виробництво в Італії та логістика в ОАЕ)',
      en: '14–18 weeks bespoke production & UAE import',
      ru: '14–18 недель (производство в Италии и доставка в Дубай)',
      ar: '14–18 أسبوعاً للتصنيع الإيطالي والشحن إلى دبي',
    },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: {
      uk: {
        title: 'Італійські кухні Valcucine у Дубаї — Artematica, Genius Loci, New Logica',
        description: 'Проєктування, інженерна привʼязка й монтаж легких інноваційних кухонь Valcucine зі скла, каменю та каркасів Invitrum у Дубаї.',
      },
      en: {
        title: 'Valcucine Italian Kitchens in Dubai — Artematica & New Logica | The Wall Building',
        description: 'Specification, architectural pre-wiring and turnkey installation of lightweight Valcucine glass, marble and Invitrum aluminum kitchens in Dubai villas.',
      },
      ru: {
        title: 'Кухни Valcucine в Дубае — Artematica, Genius Loci и New Logica под ключ',
        description: 'Комплектация вилл и пентхаусов в Дубае кухнями Valcucine на стеклянной и алюминиевой раме Invitrum: расчёт инженерии, поставка и точный монтаж.',
      },
      ar: {
        title: 'توريد وتركيب مطابخ Valcucine الإيطالية في دبي (Artematica وNew Logica)',
        description: 'تنسيق المواصفات الهندسية والشحن والتركيب لمطابخ Valcucine المصنوعة من الزجاج والألمنيوم والأحجار الطبيعية في دبي.',
      },
    },
    heroTitle: {
      uk: 'Valcucine — легке скло, каркаси Invitrum та ергономіка в Дубаї',
      en: 'Valcucine — architectural glass & lightweight ergonomics in Dubai',
      ru: 'Valcucine — ультралёгкие стеклянные и каменные кухни в Дубае',
      ar: 'Valcucine — مطابخ الزجاج الخفيف والهندسة الحيوية في دبي',
    },
    heroText: {
      uk: 'Впроваджуємо інженерні серії Artematica, Genius Loci й балансирні системи New Logica з точним погодженням поглиблених стільниць і підйомно-балансирної механіки.',
      en: 'We integrate deepened culinary worktops, New Logica balanced back-panel doors and glass/aluminum Invitrum bases into villa layouts across Dubai under single-team accountability.',
      ru: 'Учитываем все конструктивные особенности Valcucine — от углубления рабочей зоны 80 см и противовесов New Logica до безопасной доставки закалённых стеклянных фасадов в ОАЭ.',
      ar: 'ننسق جميع التفاصيل الفنية لمطابخ Valcucine من أسطح العمل العميقة وأنظمة التوازن الخلفية New Logica وحتى شحن الواجهات الزجاجية المقسّاة وتركيبها في دبي.',
    },
    history: {
      heading: {
        uk: 'Екоінженерія, алюмінієвий каркас і полегшення конструкцій із 1980 року',
        en: 'Dematerialization & precision glass engineering since 1980',
        ru: 'С 1980 года: минимальный вес, стекло и долговечность без клея',
        ar: 'منذ 1980: تقليل الكتلة وهندسة الزجاج والألمنيوم الصديقة للبيئة',
      },
      lead: {
        uk: 'Заснована у 1980 році в Порденоне компанія Valcucine першою відмовилась від токсичних клеєних ДСП-корпусів, представивши систему алюмінієвого каркаса Invitrum зі склом і ультратонкими фасадами.',
        en: 'Founded in 1980 in Pordenone, Valcucine pioneered dematerialized aluminum framing (Invitrum), solvent-free assembly and balanced gravity-assisted ergonomics.',
        ru: 'С 1980 года фабрика из Порденоне разрабатывает кухни, где тяжесть ДСП заменена анодированной алюминиевой рамой Invitrum и закалённым стеклом или спечённым камнем толщиной в миллиметры.',
        ar: 'منذ انطلاقها عام 1980 في بوردينوني، ابتكرت فالكوتشيني هياكل Invitrum المصنوعة من الألمنيوم والزجاج بالكامل دون غراء كيميائي أو خشب مضغوط.',
      },
      body: {
        uk: 'У вологому прибережному кліматі Дубая безклейові алюмінієві бази Invitrum не розбухають біля мийок і посудомийних машин, а поглиблені стільниці 80 см разом із задніми каналами New Logica дозволяють сховати ножі, розетки, сушки й техніку одним рухом без шуму. Наша команда заздалегідь узгоджує виводи в зоні заднього балансирного каналу, щоб дверцята рухались безперешкодно.',
        en: 'In coastal Dubai waterfront homes, glue-free Invitrum glass-and-aluminum structural boxes resist humidity spikes beneath sinks and dishwashers cleanly. Deepened 80 cm ergonomic countertops coupled with balanced counterweighted back-panels conceal small appliances quietly behind flush glass screens—verified early during our architectural MEP planning.',
        ru: 'Для вилл на побережье Дубая влагостойкие каркасы из стекла и алюминия исключают разбухание тумб у посудомоечных машин. А чтобы фирменный задний балансирный модуль New Logica с противовесами плавно скрывал сушку, специи и розетки за стеклом, мы заранее оставляем за корпусом чистую техническую глубину без конфликта с розетками и трубами.',
        ar: 'في مناطق دبي الساحلية، تقاوم صناديق الألمنيوم والزجاج Invitrum الرطوبة حول الأحواض وغسالات الصحون بلا انتفاخ. كما يتطلب نظام New Logica الخلفي المجهز بموازنات ثقل حرة تخطيطاً دقيقاً لعمق التمديدات كي تنزلق الأبواب بسلاسة تامة.',
      },
    },
    collections: [
      {
        code: '01',
        name: { uk: 'Artematica (алюмінієва рама + скло / камінь)', en: 'Artematica Seamless Glass & Stone', ru: 'Artematica (стекло, керамика, дерево без каркасных стыков)', ar: 'نظام Artematica للزجاج والحجر الصامت' },
        focus: { uk: 'Тонкі панелі в незримій алюмінієвій рамці', en: 'World’s first hidden-aluminum thin panel door architecture', ru: 'Острова со сглаженными кромками и безопасным стеклом', ar: 'أبواب رقيقة بإطار ألمنيوم مخفي وحواف ناعمة' },
        description: {
          uk: 'Елегантна система з монолітною візуальною грою матового або глянцевого скла Vitrum, шпону та композитів.',
          en: 'Refined architectural volumes balancing hand-finished Vitrum glass, sintered surfaces and rounded edges.',
          ru: 'Фирменное сочетание тонкого матированного или глянцевого стекла на скрытой алюминиевой рамке без острых углов.',
          ar: 'الجمع المتقن بين زجاج Vitrum غير اللامع أو المصقول والأحجار الملبدة فوق هياكل ألمنيوم مخفية.',
        },
      },
      {
        code: '02',
        name: { uk: 'Genius Loci (інкрустація та прихована шухляда)', en: 'Genius Loci Drawer-Craft & Precious Inlays', ru: 'Genius Loci (выдвижная панель и авторские вставки)', ar: 'نظام Genius Loci بالدرج المصمم والحرفية النادرة' },
        focus: { uk: 'Потайна шухляда під стільницею з мозаїкою чи бронзою', en: 'Bespoke front functional drawer inlaid in brass, marble & wood', ru: 'Инкрустация латунью, медью и мрамором во фронтальном ящике', ar: 'درج أمامي نحيف مطعم بالنحاس والرخام' },
        description: {
          uk: 'Артизанальний акцент у класично чистих лініях — потайний тонкий ящик-стрічка під стільницею стає центром композиції.',
          en: 'Merging contemporary simplicity cleanly with ancient artisanal craftsmanship through signature beveled sculptural drawers.',
          ru: 'Союз минимализма и итальянского ювелирного ремесла с выдвижным фронтоном ручной работы.',
          ar: 'تلاقي الحداثة المعمارية مع الحرفية الإيطالية اليدوية من خلال الدرج الأمامي المائل الفريد.',
        },
      },
      {
        code: '03',
        name: { uk: 'New Logica / Air Logica (ергономічний задній канал)', en: 'New Logica Balanced Back-Panel System', ru: 'New Logica / Air Logica (балансирная стена)', ar: 'منظومة New Logica الخلفية المتوازنة' },
        focus: { uk: 'Гравітаційне балансування відкривання одним дотиком', en: 'Whisper-silent balanced lifting wall panels (no motors needed)', ru: 'Лёгкий ход экранов без электропривода: всё под рукой и скрыто', ar: 'انزلاق عمودي صامت ومتوازن بتقنية الجاذبية' },
        description: {
          uk: 'Прихована навісна стіна 15 см глибини, що миттєво відкриває або ховає ваги, сушки, фільтри та ножі.',
          en: 'Flush balanced wall cavities holding utensils, power bars, bottle racks and lighting seamlessly out of sight.',
          ru: 'Откидные балансирные экраны мгновенно превращают рабочую стену кухни в безупречную чистую плоскость.',
          ar: 'ألواح جدارية موازنة تخفي أدوات الطهي والمقابس وتنير المساحة الخلفية بلمسة واحدة دون محركات معقدة.',
        },
      },
    ],
    materialsAndTech: {
      heading: {
        uk: 'Екологічні матеріали й механіка противаг',
        en: 'Moisture-immune bases & zero-fatigue mechanics',
        ru: 'Технические преимущества конструкции в Дубае',
        ar: 'المزايا الهندسية للمواد والتوازن في مناخ دبي',
      },
      intro: {
        uk: 'Передові конструктиви без ДСП у вологих зонах поєднані з довговічною безмоторною гравітаційною механікою.',
        en: 'Combining zero-VOC aluminum frames around plumbing zones with long-life balanced lift kinematics.',
        ru: 'Минимум клеевых узлов, максимум анодированного алюминия, закалённого стекла и механических противовесов без сложной электроники.',
        ar: 'تقليل المواد القابلة للتأثر بالرطوبة عبر الألمنيوم والزجاج المقسّى وآليات التوازن الميكانيكية طويلة العمر.',
      },
      specs: [
        {
          label: { uk: 'Безклеєвий каркас Invitrum (скло + метал)', en: 'Invitrum Aluminum–Glass Framing', ru: 'Влагостойкая база Invitrum', ar: 'صناديق Invitrum المقاومة للرطوبة' },
          value: { uk: 'Абсолютна стійкість до пари, миття та перепадів температур у вологих зонах.', en: 'Zero wood particle swelling under sinks, water filters and high-steam ovens.', ru: 'Корпуса не боятся влаги, моющих средств и протечек под раковиной и посудомойкой.', ar: 'صمود تام أمام الرطوبة وتسربات المياه حول الأحواض وغسالات الأطباق.' },
        },
        {
          label: { uk: 'Глибина поглиблених секцій 80 см', en: '80 cm Deep Ergonomic Zones', ru: 'Увеличенная рабочая глубина 80 см', ar: 'عمق عمل مريح يصل إلى 80 سم' },
          value: { uk: 'Вивірений простір за стільницею під канали New Logica без зменшення зони підготовки.', en: 'Enables effortless rear functional storage without encroaching onto food preparation space.', ru: 'Остаётся полноценная глубина столешницы впереди при размещении закрытого технического канала сзади.', ar: 'يوفر مساحة تحضير رحبة مع استيعاب وحدة التخزين الخلفية بالكامل.' },
        },
        {
          label: { uk: 'Підйомники Aerius і балансирні противаги', en: 'Gravity Counterweighted Lift Doors', ru: 'Бесшумные противовесы и петли', ar: 'موازنات حركة خالية من الإجهاد' },
          value: { uk: 'Фурнітура балансується точно під вагу камʼяного або скляного полотна.', en: 'Counterweights stop overhead doors safely at any angle without harsh rebound.', ru: 'Стеклянные створки останавливаются в любой точке хода легким касанием пальца.', ar: 'تتوقف الواجهات الزجاجية في أي زاوية دون ارتداد عنيف وبلمسة خفيفة.' },
        },
        {
          label: { uk: 'Спецпідготовка під трасування за New Logica', en: 'Offset Utility Rough-In Check', ru: 'Сдвиг розеток под механизм противовеса', ar: 'إزاحة التوصيلات لمسار الموازنات' },
          value: { uk: 'Переносимо водні крани й підводи електрики в суворо визначені зони за схемою фабрики.', en: 'Ensure drainage stops and electrical outlets fall outside vertical counterweight tracks.', ru: 'Точная проверка высот розеток и кранов в стене, чтобы ничего не мешало опусканию экранов.', ar: 'ضمان وقوع مآخذ المياه والكهرباء بعيداً عن مسارات حركة الأثقال الخلفية.' },
        },
      ],
    },
    applications: {
      heading: {
        uk: 'Використання рішень Valcucine в інтерʼєрах Дубая',
        en: 'Architectural placements across UAE homes',
        ru: 'Применение систем Valcucine в Дубае',
        ar: 'تطبيقات مطابخ Valcucine في دبي',
      },
      intro: {
        uk: 'Легкість скляних площин і світлова архітектура пасують сучасним пентхаусам та сімейним віллам.',
        en: 'Ideal for bright penthouse dining horizons and family estates demanding airy, ultra-clean surfaces.',
        ru: 'Идеально раскрывается в современных пентхаусах со стеклянными фасадами и в эргономичных семейных виллах.',
        ar: 'تناسب شقق البنتهاوس المشمسة والفلل العائلية الباحثة عن النقاء الزجاجي وسهولة التنظيف.',
      },
      spaces: [
        {
          title: { uk: 'Скляні вітальні з чистою геометрією', en: 'Glass-Clad Penthouse Kitchens', ru: 'Лёгкие стеклянные кухни-гостиные', ar: 'مطابخ البنتهاوس بالواجهات الزجاجية' },
          text: { uk: 'Матове скло Vitrum мʼяко відбиває світло затоки, не перевантажуючи велике приміщення.', en: 'Matte Vitrum doors softly diffuse Dubai daylight while hiding everyday appliances behind sliding screens.', ru: 'Сатинированное стекло в цвет стен визуально растворяет объём кухни в гостиной.', ar: 'يعكس الزجاج المصنفر إضاءة الخليج بلطف ويدمج المطبخ بصرياً مع الصالة.' },
        },
        {
          title: { uk: 'Приховані станції кулінарії з підйомним екраном', en: 'Convertible Concealed Culinary Walls', ru: 'Кухни с опускающимся экраном New Logica', ar: 'جدار الطهي المخفي بشاشة منزلقة' },
          text: { uk: 'На період прийому гостей вся робоча частина закривається в один рух суцільною стіною.', en: 'Lower the balanced glass screen cleanly before guests arrive to transform prep areas into calm backdrop walls.', ru: 'После готовки рабочая зона закрывается единым щитом, оставляя идеальный порядок.', ar: 'بضغطة خفيفة ينسدل اللوح الزجاجي ليخفي أدوات التحضير أثناء استقبال الضيوف.' },
        },
        {
          title: { uk: 'Довговічні вологі кухні преміум-класу', en: 'Moisture-Proof Invitrum Prep Kitchens', ru: 'Долговечные зоны мойки на алюминиевой раме', ar: 'مناطق تحضير مقاومة للرطوبة بألمنيوم Invitrum' },
          text: { uk: 'Бездоганна стійкість баз під мийними станціями з цілорічним використанням.', en: '100% aluminum-and-glass framing beneath wet basins eliminates timber decay permanently.', ru: 'Полная защита от пара и влаги в зонах интенсивной ежедневной эксплуатации.', ar: 'حماية تامة من الرطوبة وتسرب المياه تحت الأحواض للاستخدام اليومي المكثف.' },
        },
      ],
    },
    dubaiProcurement: {
      heading: {
        uk: 'Етапи комплектації Valcucine в ОАЕ',
        en: 'Dubai workflow from CAD to commissioning',
        ru: 'Порядок комплектации и установки в Дубае',
        ar: 'مراحل الشراء والتركيب في دبي',
      },
      intro: {
        uk: 'Скрупульозна упаковка загартованих скляних панелей та точна лазерна юстировка направляючих противаг на віллі.',
        en: 'End-to-end verification across offset wall utilities, reinforced Italian glass crating, customs and precision counterbalance tuning.',
        ru: 'От проверки зазоров под противовесы в стене и безопасной доставки итальянского стекла до калибровки полотен.',
        ar: 'إشراف متكامل من تدقيق عمق التمديدات والشحن المؤمن للزجاج الإيطالي وحتى معايرة توازن الألواح في دبي.',
      },
      inclusions: [
        { uk: 'План розводки без конфліктів із противагами', en: 'Utility clearance plan for New Logica counterweights', ru: 'План выводов воды/электрики с учётом противовесов', ar: 'مخطط إزاحة الكهرباء والسباكة لنظام التوازن' },
        { uk: 'Підбір тонів скла Vitrum, шпону й латуні', en: 'Vitrum glass & bronze finish curation on-site', ru: 'Подбор оттенков стекла и камня по оригинальным образцам', ar: 'اعتماد درجات الزجاج والحجر من العينات الأصلية' },
        { uk: 'Спеціальне пакування скла A-frame і митниця в ОАЕ', en: 'Reinforced glass export crating & UAE clearance', ru: 'Спецтара для закалённого стекла, фрахт и таможня ОАЭ', ar: 'تغليف خاص للزجاج المقسّى والتخليص الجمركي في دبي' },
        { uk: 'Калібрування балансу дверей і монтаж техніки', en: 'Counterweight calibration & appliance fit-out', ru: 'Монтаж базы Invitrum, калибровка экранов и пуск приборов', ar: 'تركيب هياكل Invitrum ومعايرة التوازن وتشغيل الأجهزة' },
      ],
      steps: [
        {
          title: { uk: 'Проєктування комунікацій і зазору 80 см', en: 'Offset Utility Rough-In Check', ru: 'Черновая разметка инженерии и глубины 80 см', ar: 'التأسيس الهندسي وضبط عمق 80 سم' },
          text: { uk: 'Уточнюємо висоту точок у стіні, щоб задня ширма New Logica мала безперешкодний хід.', en: 'Lock plumbing stop valves and socket height offsets so rear counterweight lanes stay unblocked.', ru: 'Разносим розетки и краны строго за пределы опускания внутренних балансирных каналов.', ar: 'تحديد مواقع المحابس والمقابس بدقة خارج مسار حركة الموازنات العمودية.' },
        },
        {
          title: { uk: 'Контрольний замір та запуск у Порденоне', en: 'Laser Survey & Pordenone Manufacturing', ru: 'Лазерный замер и производство', ar: 'الرفع بالليزر والتصنيع في إيطاليا' },
          text: { uk: 'Фіксуємо фінішну геометрію приміщення після підготовчих робіт перед різанням скла й каменю.', en: 'Perform laser checks after plaster completion so delicate Vitrum glass fronts fit seamlessly.', ru: 'Проводим чистовой замер проёмов и утверждаем точные спецификации перед запуском в Порденоне.', ar: 'المسح الليزري النهائي بعد اللياسة وقبل قص ألواح الزجاج والحجر في المصنع.' },
        },
        {
          title: { uk: 'Страхований імпорт в ОАЕ та склад', en: 'Protected Sea/Air Transit & Dubai Storage', ru: 'Страхованный фрахт стекла в ОАЭ', ar: 'الشحن المؤمن للزجاج والتخزين في دبي' },
          text: { uk: 'Забезпечуємо доставку без вібрацій та кліматизоване зберігання до етапу прибирання.', en: 'Clear Dubai customs with zero crate tilt and hold safely until wet finishing ends.', ru: 'Доставляем панели в защищённых стойках и храним в сухом климат-боксе до готовности полов.', ar: 'شحن الزجاج في صناديق مبطنة عمودية والتخزين المبرد لحين جاهزية الأرضيات.' },
        },
        {
          title: { uk: 'Збирання та балансування механізмів', en: 'Fitting & Counterweight Calibration', ru: 'Монтаж, настройка баланса и сдача', ar: 'التركيب ومعايرة الأوزان والتسليم' },
          text: { uk: 'Виставляємо каркас Invitrum, регулюємо противаги й підключаємо всі модулі кухні.', en: 'Mount base framing plumb, balance silent New Logica walls and verify full lighting & water operation.', ru: 'Монтируем алюминиевые базы, настраиваем балансир стекла под 1 палец и сдаём проект.', ar: 'تركيب هياكل الألمنيوم ومعايرة توازن الزجاج وتوصيل المياه والإضاءة.' },
        },
      ],
    },
    alternativeSlugs: ['boffi', 'bulthaup', 'poliform'],
    relatedServices: ['procurement', 'interior-design', 'engineering-systems'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { uk: 'Ви є офіційним дилером Valcucine у Дубаї?', en: 'Is The Wall Building an official Valcucine dealer?', ru: 'Вы являетесь официальным дилером Valcucine в Дубае?', ar: 'هل شركتكم وكيل رسمي لمطابخ Valcucine في دبي؟' },
        a: {
          uk: 'Ні, ми не є офіційним дилером. Ми працюємо як незалежна інжинірингово-будівельна студія повного циклу, організовуючи технічну привʼязку, закупівлю за проєктом, доставку й монтаж виробів Valcucine в ОАЕ.',
          en: 'No. We do not claim official factory dealership status. We act independently as a turnkey build, MEP and procurement contractor arranging specification, European import and certified installation.',
          ru: 'Нет. Мы не заявляем статус официального дилера — как независимый подрядчик строительства и комплектации, мы подбираем решения по дизайн-проекту, организуем закупку оригинальных систем и выполняем профессиональный монтаж в Дубае.',
          ar: 'لا ندّعي صفة الوكيل الرسمي؛ نعمل بشكل مستقل كمقاول هندسي وتوريد متكامل لتوفير المنتجات الأصلية وفق تصميم مشروعكم وشحنها وتركيبها في دبي.',
        },
      },
      {
        q: { uk: 'Чи безпечні скляні фасади Valcucine у сімейних віллах з дітьми?', en: 'Are Valcucine Vitrum glass doors durable for busy family villas?', ru: 'Безопасны ли стеклянные фасады Valcucine при активной эксплуатации?', ar: 'هل واجهات الزجاج من Valcucine آمنة ومتينة للعائلات في دبي؟' },
        a: {
          uk: 'Так, використовується загартоване ударостійке скло завтовшки 2 мм, наклеєне на жорстку алюмінієву рамку зі скругленими антитравматичними краями і внутрішнім демпфуванням.',
          en: 'Yes — factory-tempered safety glass backed by structured aluminum framing resists impact and heat safely while sealing corners cleanly against chipping.',
          ru: 'Да. Фабрика применяет закалённое безопасное стекло толщиной 2 мм на сплошной алюминиевой основе с закруглёнными защитными профилями по периметру.',
          ar: 'نعم، يُستخدم زجاج مقسّى وآمن مثبت على إطار ألمنيوم متكامل بحواف دائرية تحمي الزوايا من الصدمات وتتحمل الاستخدام اليومي.',
        },
      },
      {
        q: { uk: 'Чим відрізняється база Invitrum від звичайного корпусу кухні?', en: 'Why choose the aluminum Invitrum frame in Dubai?', ru: 'В чём преимущество алюминиевого каркаса Invitrum в климате ОАЭ?', ar: 'ما ميزة هياكل Invitrum المصنوعة من الألمنيوم والزجاج في مناخ الإمارات؟' },
        a: {
          uk: 'Корпуси без ДСП і токсичних смол виключають розбухання біля сантехніки, не поглинають запахи та гарантують незмінну геометричну легкість дверцят.',
          en: 'Eliminating wood particle core around wet zones removes risk of moisture swelling under sinks while maintaining zero outgassing and lifelong dimensional alignment.',
          ru: 'В отличие от древесных плит, алюминиевый профиль со стеклянными боковинами абсолютно не подвержен разбуханию от воды, запахам или расслаиванию.',
          ar: 'الاستغناء عن الخشب المضغوط والغراء يمنع انتفاخ الخزائن حول الأحواض والروائح ويحافظ على دقة الأبواب مدى الحياة.',
        },
      },
    ],
  },
}

export default { ...brandsMap, ...batchKt2a, ...batchKt2b }

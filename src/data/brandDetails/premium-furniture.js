// Detailed 4-language editorial data for Premium Furniture published brands
import batchPf2a from './batches/pf-2a.js'
import batchPf2b from './batches/pf-2b.js'

const brandsMap = {
  'molteni-c': {
    id: 'brand-molteni-c',
    slug: 'molteni-c',
    code: '08',
    name: 'Molteni&C',
    aliases: ['Molteni&C', 'Molteni', 'Молтени', 'مولتيني'],
    publicationStatus: 'published',
    category: 'premium-furniture',
    categories: ['premium-furniture'],
    founded: '1934',
    country: { uk: 'Італія', en: 'Italy', ru: 'Италия', ar: 'إيطاليا' },
    origin: {
      uk: 'Джуссано (Бріанца), Італія · Засновано в 1934 р.',
      en: 'Giussano (Brianza), Italy · Founded 1934',
      ru: 'Джуссано (Брианца), Италия · Основано в 1934 г.',
      ar: 'جيوسانو (بريانزا)، إيطاليا · تأسست عام 1934',
    },
    leadTime: {
      uk: '14–18 тижнів (виготовлення в Італії та доставка в ОАЕ)',
      en: '14–18 weeks bespoke production & UAE freight',
      ru: '14–18 недель (производство в Италии и логистика в ОАЭ)',
      ar: '14–18 أسبوعاً للتصنيع الإيطالي والشحن إلى الإمارات',
    },
    heroImage: '/img/brands/molteni-c/hero-desktop.webp',
    heroPosition: '50% 42%',
    heroMobileImage: '/img/brands/molteni-c/hero-mobile.webp',
    heroMobilePosition: '50% 44%',
    cardImage: '/img/brands/molteni-c/card.webp',
    cardPosition: '50% 55%',
    imageStatus: 'task004_verified',
    seo: {
      uk: {
        title: 'Меблі та системи Molteni&C у Дубаї — комплектація під ключ | The Wall Building',
        description: 'Підбір, закупівля і монтаж архітектурних систем Molteni&C: гардеробні Gliss Master, меблі Heritage Collection Джіо Понті та вітальні для вілл у Дубаї.',
      },
      en: {
        title: 'Molteni&C Architectural Furniture & Systems in Dubai | The Wall Building',
        description: 'Specification, European sourcing and turnkey fit-out of Molteni&C Gliss Master wardrobes, Gio Ponti Heritage icons and living systems for Dubai estates.',
      },
      ru: {
        title: 'Мебель и системы Molteni&C в Дубае — комплектация и монтаж под ключ',
        description: 'Комплектация резиденций в Дубае мебелью и системами хранения Molteni&C (Gliss Master, Heritage Collection, Paul): проверка узлов, поставка и сборка.',
      },
      ar: {
        title: 'توريد وتركيب أنظمة وأثاث Molteni&C في دبي | The Wall Building',
        description: 'تحديد المواصفات والتوريد والتركيب لأنظمة خزائن Gliss Master وأثاث Mies وGio Ponti Heritage من Molteni&C لفلل دبي.',
      },
    },
    heroTitle: {
      uk: 'Molteni&C — архітектурні інтерʼєри та системи для резиденцій у Дубаї',
      en: 'Molteni&C — architectural living & joinery systems in Dubai',
      ru: 'Molteni&C — архитектурная мебель и системы хранения в Дубае',
      ar: 'Molteni&C — أنظمة المعيشة والنجارة المعمارية في دبي',
    },
    heroText: {
      uk: 'Повний цикл роботи з колекціями Molteni&C: інженерна увʼязка стельових систем Gliss Master із нішами ГКЛ, погодження шпонів і тканин, логістика в ОАЕ та чистовий монтаж.',
      en: 'We align Molteni&C architectural wardrobes, modular seating islands and Gio Ponti archival pieces with villa ceiling heights, HVAC slots and floor wiring from concept to installation.',
      ru: 'Увязываем модульные гостиные и потолочные системы хранения Molteni&C с высотой потолков и привязками электрики, организуем закупку в Брианце и чистовую сборку в Дубае.',
      ar: 'ندمج أنظمة المعيشة وخزائن Gliss Master ومقتنيات Heritage من Molteni&C مع ارتفاعات الأسقف وتأسيسات الكهرباء، مع الشحن من إيطاليا والتركيب الدقيق في دبي.',
    },
    history: {
      heading: {
        uk: 'Спадщина 1934 року й інженерна культура Бріанци',
        en: 'Architectural culture since 1934 in Giussano',
        ru: 'История с 1934 года: архитектура мебели из Брианцы',
        ar: 'إرث معماري من إيطاليا منذ عام 1934',
      },
      lead: {
        uk: 'Від ремісничої майстерні Анджело та Джузеппіни Мольтені 1934 року компанія перетворилася на групу, що поєднує модульну інженерію з музейними перевиданнями Джіо Понті.',
        en: 'Established by Angelo and Giuseppina Molteni in 1934, the Italian house unites precision aluminum–timber joinery systems directed by Vincent Van Duysen with licensed archival classics.',
        ru: 'Основанная в 1934 году Анджело и Джузеппиной Мольтени мастерская выросла в промышленно-дизайнерскую группу, соединяющую системную архитектуру Винсента Ван Дуйсена и переиздания Джио Понти.',
        ar: 'من ورشة حرفية أسسها أنجيلو وجوزيبينا مولتيني عام 1934 إلى صرح تصميمي يجمع بين أنظمة فينسنت فان دويسن وإعادة إصدار أيقونات جيو بونتي.',
      },
      body: {
        uk: 'Ключова перевага Molteni&C у дубайських резиденціях — здатність меблевих систем формувати архітектурні перегородки, стінові панелі й гардеробні на всю висоту приміщення. Наша команда заздалегідь формує завдання для будівельників: точна геометрія стяжки, площинність стін і закладні кабелі 24V для інтегрованої підсвітки Gliss Master і 505 Up.',
        en: 'In expansive villas on Palm Jumeirah and Emirates Hills, architectural shelving and wardrobe walls require flat screed tolerances within ±2 mm and pre-positioned 24V LED drivers. Our project engineers coordinate plaster, concealed ceiling tracks and air-conditioned buffer storage in Dubai so assemblies install with crisp continuous reveals.',
        ru: 'Ключевая сила Molteni&C в крупных виллах Дубая — переход от отдельно стоящих предметов к цельной архитектуре стен, шкафов и проходов. Мы заранее передаём строителям точные требования по геометрии ниш, перепаду стяжки не более 2 мм и выводу блоков питания 24V для подсветки систем Gliss Master и 505 Up.',
        ar: 'تتمثل قوة Molteni&C في فلل دبي بتحويل الخزائن والوحدات الجدارية إلى عناصر معمارية ممتدة للسقف. يقوم فريقنا بتسليم مخططات التأسيس مسبقاً لضمان استواء الأرضيات وتوفير محولات 24 فولت المخفية لإضاءة أنظمة Gliss Master و505 Up بدقة تامة.',
      },
    },
    collections: [
      {
        code: '01',
        name: { uk: 'Heritage Collection (Gio Ponti & Masters)', en: 'Heritage Collection (Gio Ponti)', ru: 'Heritage Collection (Джио Понти)', ar: 'مجموعة Heritage (جيو بونتي)' },
        focus: { uk: 'Архівні крісла D.154.2, D.153.1 і столи D.859.1', en: 'Archival D.154.2 Lounge Chair & D.153.1 Editions', ru: 'Культовые модели D.154.2, D.153.1 и столы D.859.1', ar: 'تصاميم أرشيفية موثقة D.154.2 وD.153.1' },
        description: {
          uk: 'Сертифіковані архівні перевидання XX століття — від крісла D.154.2 з вілли Планшарт до столиків Джіо Понті з масиву ясена й латуні.',
          en: 'Authentic museum-licensed mid-century pieces designed by Gio Ponti and Afra & Tobia Scarpa, crafted with solid ash frames and signature molded shells.',
          ru: 'Оригинальные архивные переиздания работ Джио Понти и мастеров XX века с номерной маркировкой для коллекционных гостиных и кабинетов.',
          ar: 'إصدارات أرشيفية موثقة ومرقمة لأعمال المعماري جيو بونتي في منتصف القرن العشرين، مصنوعة من الخشب الصلب والنحاس لصالونات الاستقبال.',
        },
      },
      {
        code: '02',
        name: { uk: 'Системи зберігання Gliss Master та 505 Up', en: 'Gliss Master & 505 Up Architectural Systems', ru: 'Системы Gliss Master и 505 Up', ar: 'أنظمة خزائن Gliss Master و505 Up' },
        focus: { uk: 'Запатентовані магнітні довідники й прихована електрика', en: 'Eco-skin linings, magnetic silent dampers & 24V lighting', ru: 'Бесшумные магнитные петли, стекло и 24V-подсветка', ar: 'مفصلات مغناطيسية صامتة وإضاءة LED مدمجة 24 فولت' },
        description: {
          uk: 'Модульна архітектура шаф, комодних островів і бібліотек із петлями врівень із полицею та безшумними розсувними механізмами.',
          en: 'Floor-to-ceiling wardrobe and bookcase walls incorporating magnetic air-damped hinges, smoked stopsol glass doors and integrated driver lighting.',
          ru: 'Гардеробные до потолка и стеновые библиотеки с запатентованной безрамной механикой фасадов и витринами в тонированном стекле.',
          ar: 'خزائن ومكتبات ممتدة للسقف مزودة بمفصلات مخفية بالتخميد المغناطيسي وأبواب زجاجية مدخنة وإضاءة داخلية مندمجة.',
        },
      },
      {
        code: '03',
        name: { uk: 'Модульні вітальні Paul, Marteen і Cleo', en: 'Paul, Marteen & Cleo Living Islands', ru: 'Модульные диваны Paul, Marteen и Cleo', ar: 'أنظمة الجلوس Paul وMarteen وCleo' },
        focus: { uk: 'Лінійні та острівні конфігурації', en: 'Dual-facing architectural lounge layouts', ru: 'Двухсторонние диванные группы и встраиваемые столики', ar: 'توزيعات مزدوجة للصالات المفتوحة' },
        description: {
          uk: 'Низькопрофільні секційні дивани Вінсента Ван Дуйсена зі знімними чохлами й інтегрованими поличками з евкаліпта.',
          en: 'Rational modular seating by Vincent Van Duysen engineered with removable covers, aluminum-profile plinths and integrated low trays.',
          ru: 'Рациональные секционные композиции с тонкими подиумами, глубокими подушками и интегрированными консолями для открытых гостиных.',
          ar: 'تشكيلات جلوس موديولار منخفضة بتوقيع فينسنت فان دويسن مع قواعد ألمنيوم رفيعة وأغطية قابلة للتبديل لصالات الفلل المفتوحة.',
        },
      },
    ],
    materialsAndTech: {
      heading: {
        uk: 'Інженерні вузли, шпон і кліматична адаптація',
        en: 'Material craftsmanship & UAE fit-out tolerances',
        ru: 'Материалы, шпони и требования к нишам в Дубае',
        ar: 'المواد ودقة التثبيت الهندسي في مناخ دبي',
      },
      intro: {
        uk: 'Екструдовані алюмінієві стійки, натуральний шпон евкаліпта і горіха Canaletto вимагають стабільного мікроклімату та точного лазерного заміру обʼєкта.',
        en: 'Extruded aluminum uprights, thermo-oak and Canaletto walnut veneers demand climate-stabilized interiors and millimetre-accurate laser wall surveys before ordering.',
        ru: 'Анодированные алюминиевые профили, натуральный эвкалипт и орех каналетто требуют стабильного микроклимата ОАЭ и точного 3D-сканирования проёмов до запуска заказа.',
        ar: 'تتطلب الهياكل الألمنيومية المؤكسدة وقشرة الجوز الإيطالي والأوكالبتوس بيئة مكيفة مستقرة ومسحاً ليزرياً دقيقاً للجدران قبل التصنيع.',
      },
      specs: [
        {
          label: { uk: 'Електрика в стінових нішах', en: '24V Wardrobe Power Supply', ru: 'Слаботочные выводы 24V для шкафов', ar: 'التأسيس الكهربائي لإنارة الخزائن 24V' },
          value: { uk: 'Закладаємо доступні сервісні люки під трансформатори 24V у стелі до чистового оздоблення.', en: 'Recessed serviceable driver access pockets dimensioned cleanly above wardrobe crown trims before gypsum closing.', ru: 'Выносим обслуживаемые трансформаторы в ниши над шкафами до зашивки потолка.', ar: 'تجهيز فتحات صيانة مخفية لمحولات الإضاءة فوق الخزائن قبل إغلاق أسقف الجبس.' },
        },
        {
          label: { uk: 'Натуральні шпони і скло', en: 'Veneers & Glazing Palette', ru: 'Термодуб, эвкалипт и стекло', ar: 'الأخشاب الحرارية والزجاج المعماري' },
          value: { uk: 'Узгодження напрямку волокон шпону між високими дверима, гардеробними й кухонними панелями.', en: 'Bookmatched thermo-oak and eucalyptus veneers matched across walk-in rooms, boiserie and adjacent living shelving.', ru: 'Синхронизируем текстуру и направление волокон эвкалипта и ореха между стеновыми панелями и шкафами.', ar: 'مطابقة اتجاه عروق خشب الجوز والأوكالبتوس بين التكسيات الجدارية والخزائن.' },
        },
        {
          label: { uk: 'Магнітна кінематика', en: 'Flush Hinges & Rails', ru: 'Беззвучная механика открывания', ar: 'مفصلات مغناطيسية وانزلاق صامت' },
          value: { uk: 'Лазерне регулювання петель і протипилове щіткове ущільнення систем зберігання.', en: 'Magnetic shock-absorbing hinge dampers and continuous dust seals protect wardrobes from desert micro-dust.', ru: 'Скрытые петли с воздушным/магнитным демпфированием и антипылевые уплотнители защищают одежду от мелкой пыли.', ar: 'مفصلات بالتخميد المغناطيسي مع فواصل مانعة للغبار الدقيق لحماية الملابس.' },
        },
        {
          label: { uk: 'Контроль допусків стяжки', en: 'Laser Screed Verification', ru: 'Контроль геометрии стяжки', ar: 'تدقيق استواء الأرضيات بالليزر' },
          value: { uk: 'Регульовані опори та компенсатори стельового зазору під висоту перекриття вілл.', en: 'Integrated millimeter-level leveling feet and top shadow-gap compensators ensure vertical plumbness.', ru: 'Проверяем уровень пола лазерным нивелиром, чтобы теневые зазоры по 10–15 мм шли ровно по всему периметру.', ar: 'فحص استواء الأرضية بالليزر لضمان تساوي الفواصل الظلية المحيطية بكامل الغرفة.' },
        },
      ],
    },
    applications: {
      heading: {
        uk: 'Реалізація просторів із Molteni&C у Дубаї',
        en: 'Architectural zones delivered in Dubai',
        ru: 'Применение систем в резиденциях Дубая',
        ar: 'تطبيقات أنظمة Molteni&C في عقارات دبي',
      },
      intro: {
        uk: 'Проєктуємо цілісні звʼязки вітальні, їдальні й майстер-блоку для обʼєктів у Пальм Джумейрі, Emirates Hills і Dubai Hills.',
        en: 'Integrated living walls, gallery lounges and full-floor master dressing rooms executed across villas and branded penthouses.',
        ru: 'Организуем парадные гостиные, библиотеки и мастер-гардеробные в пентхаусах и частных виллах ОАЭ.',
        ar: 'ننسق صالات الضيافة والمكتبات وأجنحة الملابس الكاملة في فلل النخلة وتلال الإمارات وبنتهاوس دبي.',
      },
      spaces: [
        {
          title: { uk: 'Стіни віталень зі схованим ТВ і бібліотекою', en: 'Integrated media walls & gallery libraries', ru: 'Гостиные со встроенными библиотеками 505 Up', ar: 'جدران المعيشة والمكتبات المدمجة' },
          text: { uk: 'Потайна розводка кабелів HDMI/живлення за шпонованими щитами з виходом до клімат-конвекторів.', en: 'Concealed AV cabling trunks behind movable veneer panels paired with architectural backlit vitrines.', ru: 'Скрытая кабельная разводка и вентиляция AV-блоков за декоративными панелями со стеклянной витриной.', ar: 'إخفاء تمديدات الشاشات والتهوية خلف ألواح الخشب القابلة للوصول مع واجهات عرض زجاجية.' },
        },
        {
          title: { uk: 'Майстер-гардеробні острівного формату', en: 'Master island walk-in closets', ru: 'Островные гардеробные комнаты для мастер-сьютов', ar: 'غرف الملابس الرئيسية بالجزيرة الوسطية' },
          text: { uk: 'Комбінація прозорих шаф, оксамитових ювелірних лотків і дзеркал у всю висоту.', en: 'Center velvet jewelry islands surrounded by perimeter lit glass and leather wardrobe bays.', ru: 'Центральный остров для аксессуаров и часов с периметром стеклянных шкафов до потолка.', ar: 'جزيرة وسطية للساعات والمجوهرات محاطة بخزائن زجاجية وجلدية مضاءة حتى السقف.' },
        },
        {
          title: { uk: 'Колекційні кабінети й представницькі лаунжі', en: 'Executive study & collector rooms', ru: 'Кабинеты с моделями Heritage Collection', ar: 'المكاتب التنفيذية وغرف المقتنين' },
          text: { uk: 'Поєднання культових архівних крісел із кастомними робочими столами нашого виробництва чи фабрики.', en: 'Pairing numbered Gio Ponti icons with bespoke acoustic wall panels in private villa offices.', ru: 'Акцентные винтажные кресла Джио Понти в диалоге со спокойной архитектурой стен.', ar: 'الجمع بين قطع جيو بونتي التراثية والألواح الجدارية العازلة للصوت في المكاتب الخاصة.' },
        },
      ],
    },
    dubaiProcurement: {
      heading: {
        uk: 'Етапи комплектації Molteni&C через The Wall Building',
        en: 'End-to-end UAE workflow for Molteni&C',
        ru: 'Порядок комплектации и монтажа в Дубае',
        ar: 'مراحل التوريد والتنفيذ عبر The Wall Building',
      },
      intro: {
        uk: 'Координуємо замовлення від 3D-сканування приміщення після чорнової штукатурки до фінального регулювання фасадів.',
        en: 'Synchronized procurement linking post-plaster laser scans in Dubai to Italian fabrication and certified white-glove assembly.',
        ru: 'Сопровождаем весь цикл от обмера стен после штукатурки до юстировки каждой дверцы после завершения ремонта.',
        ar: 'ندير الدورة كاملة من الرفع المساحي بالليزر بعد اللياسة وحتى وزن الأبواب الزجاجية وضبط الإضاءة في الموقع.',
      },
      inclusions: [
        { uk: 'Лазерний обмір ніш і перевірка ТЗ на електрику', en: 'Post-plaster laser site survey & LED driver map', ru: 'Лазерный обмер ниш и схема выводов для ГКЛ и электрики', ar: 'الرفع المساحي بالليزر وخطة تأسيس الكهرباء' },
        { uk: 'Підбір та узгодження оригінальних зразків шпону і шкіри', en: 'Sample kit approval (veneers, metals, textiles)', ru: 'Согласование каталога шпонов, стекла и текстиля на объекте', ar: 'اعتماد عينات القشرة والزجاج والأقمشة في الموقع' },
        { uk: 'Митне очищення в ОАЕ та клімат-зберігання', en: 'Insured UAE freight & climate-controlled warehousing', ru: 'Страхование, фрахт в Дубай, таможня и сухой склад', ar: 'الشحن المؤمن والتخليص الجمركي والتخزين المكيّف' },
        { uk: 'Сертифіковане збирання й юстирування механізмів', en: 'Precision wall/ceiling leveling & white-glove handover', ru: 'Чистовой монтаж, регулировка петель и сдача с гарантией', ar: 'التثبيت الميزاني الدقيق وضبط المفصلات والتسليم النهائي' },
      ],
      steps: [
        {
          title: { uk: 'Лазерний обмір та архітектурна увʼязка', en: 'Site laser measurement & shop check', ru: 'Обмер и инженерная увязка чертежей', ar: 'الرفع بالليزر وتدقيق الرسومات' },
          text: { uk: 'Перевіряємо фактичні габарити прорізів та виводимо точні розміри закладних під електропідсвітку.', en: 'Capture room dimensions cleanly before locking Gliss Master modular bay widths and ceiling drop tolerances.', ru: 'Фиксируем точные проёмы после черновых стен и согласуем глубину ниш под модули.', ar: 'قياس الفتحات بدقة وتأكيد عمق التجاويف وتوصيلات الإضاءة قبل اعتماد الطلب.' },
        },
        {
          title: { uk: 'Запуск на фабриці в Італії', en: 'European manufacturing slot management', ru: 'Запуск заказа и контроль производства', ar: 'الإنتاج في إيطاليا ومتابعة الجدول' },
          text: { uk: 'Розміщуємо замовлення в Італії та синхронізуємо дату виходу з будівельним графіком.', en: 'Track timber finishing, anodized extrusion machining and upholstery QC prior to export.', ru: 'Синхронизируем график изготовления с готовностью малярных работ на объекте в ОАЭ.', ar: 'مزامنة مواعيد التصنيع في بريانزا مع تقدم مراحل الطلاء والتشطيبات بالموقع.' },
        },
        {
          title: { uk: 'Консолідований фрахт і митниця Дубая', en: 'UAE shipping, clearance & buffer storage', ru: 'Доставка в Дубай и климатическое хранение', ar: 'الشحن لدبي والجمارك والتخزين المبرد' },
          text: { uk: 'Доставляємо у захисних деревʼяних пакуваннях та зберігаємо на клімат-складі до завершення робіт.', en: 'Hold crated modular profiles in humidity-regulated Dubai warehousing until flooring polishing completes.', ru: 'Держим панели и стекло на закрытом складе до завершения шлифовки камня и генеральной уборки.', ar: 'حفظ الشحنات في مستودع مبرد حتى اكتمال جلي الرخام وأعمال التنظيف النهائية.' },
        },
        {
          title: { uk: 'Збирання та пусконаладка підсвітки', en: 'Assembly & precision alignment', ru: 'Чистовой монтаж и настройка зазоров', ar: 'التركيب المعماري والضبط النهائي' },
          text: { uk: 'Виставляємо системи по лазеру, підʼєднуємо освітлення до сценаріїв KNX/Lutron та здаємо інтерʼєр.', en: 'Align magnetic hinges, couple shelving LED drivers to Villa KNX/DALI dimming and complete room styling.', ru: 'Собираем конструкции, подключаем освещение полок к системе умного дома и выставляем ровные зазоры.', ar: 'تركيب الأنظمة وربط إضاءة الرفوف بنظام المنزل الذكي KNX/DALI وضبط استقامة الفواصل.' },
        },
      ],
    },
    alternativeSlugs: ['poliform', 'minotti', 'bb-italia'],
    relatedServices: ['procurement', 'interior-design', 'furniture'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { uk: 'Ви є офіційним дилером Molteni&C?', en: 'Is The Wall Building an official Molteni&C dealer?', ru: 'Вы являетесь официальным дилером Molteni&C?', ar: 'هل أنتم وكيل رسمي لعلامة Molteni&C؟' },
        a: {
          uk: 'Ні, ми не заявляємо статус офіційного дилера. The Wall Building працює як незалежний генеральний підрядник із проєктування, ремонту й комплектації: ми підбираємо продукцію за вашим проєктом, закуповуємо, доставляємо до Дубая і монтуємо під ключ.',
          en: 'No. We work independently as a turnkey architectural fit-out and procurement contractor without claiming official dealership status—sourcing, importing and installing verified authentic systems tailored to your build schedule.',
          ru: 'Нет. Мы не заявляем статус официального дилера — работаем как независимая компания комплектации и фитаута, организуя подбор, закупку оригинальных изделий по проекту, доставку и профессиональный монтаж в Дубае.',
          ar: 'لا ندّعي صفة الوكيل الرسمي. نعمل بشكل مستقل كمقاول تصميم وتنفيذ وتوريد متكامل؛ نحدد المواصفات ونشتري المنتجات الأصلية وفق تصميمكم ونتولى الشحن والتركيب في دبي.',
        },
      },
      {
        q: { uk: 'Чи потрібно планувати електроживлення під гардеробні Gliss Master заздалегідь?', en: 'Should 24V power points be planned early for Gliss Master wardrobes?', ru: 'Нужно ли закладывать электрику под подсветку Gliss Master на этапе ремонта?', ar: 'هل يجب تجهيز نقاط الكهرباء لخزائن Gliss Master أثناء التشطيب؟' },
        a: {
          uk: 'Так. У системах із прихованою LED-підсвіткою важливо заздалегідь вивести кабель живлення і сервісну нішу під трансформатори до зашивки стелі гіпсокартоном — наш технічний нагляд контролює ці вузли.',
          en: 'Yes. Concealed wardrobe vertical lighting uses dedicated low-voltage lines and accessible transformer niches coordinated ahead of ceiling gypsum closure by our site team.',
          ru: 'Обязательно. Чтобы на корпусе не оставалось видимых кабелей или внешних блоков, наш прораб заранее закладывает выводы 24V и лючки под трансформаторы ещё на этапе черновой электрики.',
          ar: 'نعم بالتأكيد، يُنصح بتجهيز تمديدات 24 فولت وصناديق صيانة المخفية لمحولات الإضاءة قبل إغلاق الأسقف الجبسية لضمان مظهر خالٍ من الأسلاك.',
        },
      },
      {
        q: { uk: 'Які вимоги до стін і підлоги перед монтажем вбудованих шаф?', en: 'What room tolerances are checked prior to site delivery?', ru: 'Какие требования к геометрии стен и пола при заказе в потолок?', ar: 'ما هي متطلبات دقة الجدران والأرضيات قبل تركيب الخزائن الممتدة للسقف؟' },
        a: {
          uk: 'Вимагаються суворі вертикалі стін та перепад рівня чистової підлоги в межах 2 мм по довжині стіни. Перед остаточним замовленням ми робимо повторний лазерний замір після висихання стяжки.',
          en: 'Floor finish variations must stay within ±2 mm over the wardrobe span with plumb corner angles; we run final laser measurements right before Italian factory sign-off.',
          ru: 'Чистовой пол должен иметь перепад не более 2 мм на длину проёма при чёткой геометрии углов 90°. Мы проводим контрольный лазерный замер перед утверждением чертежей на фабрике.',
          ar: 'يتطلب الأمر استواء الأرضية بحد أقصى ±2 ملم على طول الواجهة وزوايا جدران قائمة؛ ونقوم بمسح ليزري نهائي قبل تأكيد تصنيع الأبعاد بالمصنع.',
        },
      },
    ],
  },

  poliform: {
    id: 'brand-poliform',
    slug: 'poliform',
    code: '09',
    name: 'Poliform',
    aliases: ['Poliform', 'Полиформ', 'Поліформ', 'بوليفورم'],
    publicationStatus: 'published',
    category: 'premium-furniture',
    categories: ['premium-furniture', 'dressing-systems'],
    founded: '1970 (1942 roots)',
    country: { uk: 'Італія', en: 'Italy', ru: 'Италия', ar: 'إيطاليا' },
    origin: {
      uk: 'Інверіго (Комо), Італія · Корені з 1942 р., бренд з 1970 р.',
      en: 'Inverigo (Como), Italy · Brand est. 1970 (1942 artisan roots)',
      ru: 'Инвериго (Комо), Италия · Истоки с 1942 г., основано в 1970 г.',
      ar: 'إنفيريغو (كومو)، إيطاليا · تأسست 1970 (جذور منذ 1942)',
    },
    leadTime: {
      uk: '14–20 тижнів (залежно від систем зберігання й кухонь)',
      en: '14–20 weeks customized systems & UAE delivery',
      ru: '14–20 недель под проект с доставкой в Дубай',
      ar: '14–20 أسبوعاً للأنظمة المصممة حسب المشروع حتى دبي',
    },
    heroImage: '/img/brands/poliform/hero-desktop.webp',
    heroPosition: '50% 42%',
    heroMobileImage: '/img/brands/poliform/hero-mobile.webp',
    heroMobilePosition: '50% 45%',
    cardImage: '/img/brands/poliform/card.webp',
    cardPosition: '50% 55%',
    imageStatus: 'task004_verified',
    seo: {
      uk: {
        title: 'Меблі, гардеробні та системи Poliform у Дубаї | The Wall Building',
        description: 'Повна комплектація інтерʼєрів вілл рішеннями Poliform: гардеробні Senzafine, модульні дивани Westside і Brera, крісла Mad та стінові системи.',
      },
      en: {
        title: 'Poliform Living, Senzafine Wardrobes & Kitchens in Dubai | The Wall Building',
        description: 'Turnkey specification, factory procurement and installation of Poliform Senzafine closets, Phoenix kitchens and Brera seating across Dubai residences.',
      },
      ru: {
        title: 'Мебель и гардеробные Poliform в Дубае — подбор, поставка и монтаж',
        description: 'Комплектация вилл в Дубае коллекциями Poliform (гардеробные Senzafine, диваны Westside и Brera, кровать/книжные системы Code и кухни Phoenix) под ключ.',
      },
      ar: {
        title: 'توريد وتركيب أثاث وخزائن Poliform في دبي | The Wall Building',
        description: 'خدمات التوريد والتنفيذ المتكاملة لخزائن Senzafine ومطابخ Phoenix وأثاث معيشة Westside وBrera من Poliform في فلل دبي.',
      },
    },
    heroTitle: {
      uk: 'Poliform — системна архітектура віталень і гардеробних у Дубаї',
      en: 'Poliform — unified architecture across living, closets & kitchens',
      ru: 'Poliform — единая архитектура гостиных, кухонь и гардеробных в Дубае',
      ar: 'Poliform — عمارة متكاملة للمعيشة والمطابخ وغرف الملابس في دبي',
    },
    heroText: {
      uk: 'Реалізуємо концепцію цілісного інтерʼєру Poliform: синхронізуємо гардеробні Senzafine, бібліотеки, мʼякі острови та кухонні модулі в межах єдиного технічного нагляду в ОАЕ.',
      en: 'We deliver Poliform’s unified ambient architecture across Dubai homes—linking Senzafine walk-in closets, Brera seating and integrated cabinetry cleanly to site drawings.',
      ru: 'Выстраиваем бесшовную архитектуру помещений на базе систем Poliform: связываем гардеробные Senzafine, модульные диваны Brera и Westside, кухни и отделку стен под ключ.',
      ar: 'نوفر الترابط المعماري الكامل لمنازل دبي باستخدام أنظمة Poliform؛ من غرف ملابس Senzafine وأرائك Brera وحتى المطابخ والتكسيات تحت إشراف هندسي واحد.',
    },
    history: {
      heading: {
        uk: 'Концепція «Ambient Architecture» родом із Комо',
        en: '“Ambient Architecture” heritage from Lake Como',
        ru: 'Философия «архитектурного окружения» с 1970 года',
        ar: 'فلسفة «العمارة المكانية الشاملة» من بحيرة كومو',
      },
      lead: {
        uk: 'Заснована в 1970 році на базі ремісничої майстерні 1942 року, компанія Poliform перетворила корпусні шафи, кухні й мʼякі меблі на єдину безперервну мову інтерʼєру.',
        en: 'Founded in 1970 out of a 1942 Brianza family cabinetmaking studio by Alberto Spinelli, Aldo Spinelli and Giovanni Anzani, Poliform excels in clean architectural continuity.',
        ru: 'Бренд вырос из семейной столярной мастерской 1942 года и с 1970 года развивает философию цельного пространства, где диваны, шкафы, двери и кухни говорят на одном материаловедческом языке.',
        ar: 'انطلقت Poliform عام 1970 من جذور ورشة نجارة عائلية منذ 1942، لتطوّر مفهوماً معمارياً يربط بين الأثاث والخزائن والمطابخ بلغة مواد موحدة وبساطة مدروسة.',
      },
      body: {
        uk: 'На великих проєктах у Дубаї це дозволяє уникати різнобою відтінків шпону й металу між гардеробною, спальнею, кухнею і вітальнею. Ми звіряємо конструкцію підвісних чи підлогових каркасів із гіпсокартонними нішами, вентиляційними решітками й освітленням, виключаючи конфлікти під час чистової збірки.',
        en: 'When designing full villas in Dubai Hills or Palm Jumeirah, matching champagne bronze, black elm and fluted glass across bedrooms, living rooms and kitchen fronts prevents visual fragmentation. Our engineering team verifies drywall backing reinforcement, concealed lighting voltage drops and crane/elevator clearances months prior to shipment.',
        ru: 'В многоуровневых виллах Дубая единый производитель для гостиной, кухни и мастер-спальни решает сложную задачу совпадения тонов дерева, лака и шампанского металла. Наша команда заранее проверяет закладные в перегородках под высокие модули, расчётные зазоры и пути заноса крупногабаритных плит.',
        ar: 'في المشاريع السكنية الكبرى بدبي، يحقق توحيد الخامات المعدنية والخشبية بين غرف النوم والمطبخ وصالة المعيشة انسجاماً بصرياً رفيعاً. يتأكد فريقنا مسبقاً من تدعيم الجدران الحاملة وتوزيع الإضاءة ومسارات نقل القطع الكبيرة قبل التصنيع.',
      },
    },
    collections: [
      {
        code: '01',
        name: { uk: 'Гардеробні системи Senzafine та Lexis', en: 'Senzafine Wardrobe Systems', ru: 'Гардеробные системы Senzafine', ar: 'أنظمة خزائن Senzafine' },
        focus: { uk: 'Компланарні й відкриті секції зі склом', en: 'Glass partitions, fitted islands & ambient rail lighting', ru: 'Тонированное стекло, кожаные ящики и подсветка', ar: 'أبواب زجاجية وجزر وسطية وإضاءة مدمجة' },
        description: {
          uk: 'Флагманська система гардеробних кімнат із вибором відкритих, розсувних чи компланарних фасадів, вітринами й органайзерами з нубуку.',
          en: 'Customizable Italian wardrobe architecture combining smoked glass fronts, lacquered frames, illuminated clothes rails and velvet drawer compartments.',
          ru: 'Эталонная модульная гардеробная с выбором глухих шпонированных, прозрачных стеклянных и открытых секций со встроенным светом.',
          ar: 'منظومة غرف ملابس معيارية تجمع بين الواجهات الزجاجية والخشبية، وقضبان التعليق المضيئة ومنظمات الأدراج المبطنة.',
        },
      },
      {
        code: '02',
        name: { uk: 'Системи вітальні Brera та Westside', en: 'Brera & Westside Living Collections', ru: 'Диваны Brera и Westside', ar: 'مجموعات الجلوس Brera وWestside' },
        focus: { uk: 'Острівна архітектура посадки (Jean-Marie Massaud)', en: 'Low architectural proportions designed by Jean-Marie Massaud', ru: 'Глубокая модульность от Жана-Мари Массо', ar: 'توزيعات معمارية بتوقيع جان ماري ماسو' },
        description: {
          uk: 'Широкі диванні композиції зі скошеними мʼякими боковинами, шкіряними вставками й низькими журнальними платформами.',
          en: 'Horizontal sectional islands uniting sculptural tufted tailoring, woven leather accents and integrated marble or timber occasional trays.',
          ru: 'Скульптурные низкие острова для просторных гостиных с деталями из шорно-седельной кожи и мягкой анатомической посадкой.',
          ar: 'جزر جلوس أفقية رحبة تجمع بين التنجيد الدقيق ولمسات الجلد الطبيعي وصواني الرخام والخشب المدمجة.',
        },
      },
      {
        code: '03',
        name: { uk: 'Серія крісел Mad (Marcel Wanders) та столи', en: 'Mad Chairs & Poliform Kitchens (Phoenix)', ru: 'Крісла Mad та кухні Phoenix / Alea Pro', ar: 'كراسي Mad ومطابخ Phoenix وAlea Pro' },
        focus: { uk: 'Візуальний звʼязок їдальні й шоу-кухні', en: 'Architectural cabinetry & sculpted dining comfort', ru: 'Скульптурная столовая и кухонные моноблоки', ar: 'تكامل غرفة الطعام مع جزيرة المطبخ المعمارية' },
        description: {
          uk: 'Впізнавані обволікаючі крісла Mad у поєднанні з обідніми столами й безшовними кухнями Poliform.',
          en: 'Signature Mad lounge chairs in velvet or full-grain hide paired seamlessly with minimal handleless Phoenix architectural kitchen islands.',
          ru: 'Обволакивающие кресла Mad с консолями, обеденными столами и минималистичными кухонными островами Alea Pro и Phoenix.',
          ar: 'كراسي Mad المصممة بأسلوب مريح مع طاولات الطعام وجزر المطابخ الهندسية الخالية من المقابض Phoenix وAlea Pro.',
        },
      },
    ],
    materialsAndTech: {
      heading: {
        uk: 'Оздоблення, метали та підготовка приміщень',
        en: 'Tactile surfaces & site integration in Dubai',
        ru: 'Материалы и инженерная увязка в ОАЭ',
        ar: 'الخامات والتجهيز الهندسي للموقع في دبي',
      },
      intro: {
        uk: 'Узгоджуємо кожен елемент — від матового лаку й керамограніту кухонних стільниць до прихованого кріплення книжкових стелажів Code.',
        en: 'Coordinating matte metals, natural black elm veneers, porcelain kitchen surfaces and concealed shelf structural brackets.',
        ru: 'Синхронизируем матовые металлизированные лаки, шпон чёрного вяза и керамогранит с фактической геометрией проёмов виллы.',
        ar: 'توحيد الطلاءات المطفية وقشرة الدردار الداكن والبورسلان مع المخططات الفعلية للفيلا والأسقف المعلقة.',
      },
      specs: [
        {
          label: { uk: 'Металеві рами й анодування', en: 'Anodized Champagne Framing', ru: 'Анодированный профиль Champagne / Slate', ar: 'إطارات الألمنيوم المؤكسدة' },
          value: { uk: 'Зносостійке матове анодування профілів дверей і стелажів, стійке до вологості повітря у ванних і пральнях.', en: 'Corrosion-resistant brushed aluminum uprights maintain clean patina across coastal Palm Jumeirah humidity.', ru: 'Покрытия бронза и сланец сохраняют однородную матовость без окисления на береговых виллах.', ar: 'تشطيبات معدنية مقاومة للتأكسد والرطوبة الساحلية مع حفاظها على اللون الثابت.' },
        },
        {
          label: { uk: 'Посилення перегородок', en: 'Drywall Structural Backing', ru: 'Закладные в перегородки', ar: 'تدعيم الجدران الحاملة للرفوف' },
          value: { uk: 'Влаштування фанерних або сталевих закладних листів у каркасі Кнауф під навісні консолі й буазері.', en: 'Continuous 18mm marine ply reinforcement recessed cleanly behind wall finishes prior to shelving installation.', ru: 'Монтируем усиление в каркасах перегородок до чистовой покраски для консольных секций и буазери.', ar: 'تركيب ألواح تدعيم داخل قواطع الجبس قبل الصبغ لتحمل وحدات المكتبات والرفوف المعلقة.' },
        },
        {
          label: { uk: 'Освітлення вітрин і гардеробних', en: 'DALI / KNX Driver Sync', ru: 'Интеграция подсветки шкафов', ar: 'ربط إنارة الخزائن بالمنزل الذكي' },
          value: { uk: 'Виводимо сумісні драйвери димування, щоб світло в шафах мʼяко реагувало на сценарії спальні.', en: 'Dimmable warm-white linear drivers tied seamlessly into bedroom bedside smart scene switches.', ru: 'Подбираем блоки питания с поддержкой диммирования для синхронизации сценариев света с кнопками умного дома.', ar: 'توفير محولات قابلة للتعتيم 2700 كلفن متصلة بمفاتيح الإضاءة الذكية بجانب السرير.' },
        },
        {
          label: { uk: 'Безпечна висотна логістика', en: 'Penthouse Lift Planning', ru: 'Учёт габаритов заноса в башнях', ar: 'تخطيط النقل للمباني الشاهقة' },
          value: { uk: 'Попереднє розбиття довгих панелей та стільниць під реальні двері вантажних ліфтів у Дубаї.', en: 'Pre-splitting tall wardrobe side uprights cleanly for high-rise Dubai service elevator cabs.', ru: 'Делим габаритные боковины и столешницы с учётом проносных размеров лифтов небоскрёбов.', ar: 'تقسيم الألواح الطويلة مسبقاً وفق مقاسات مصاعد الخدمة والممرات في أبراج دبي.' },
        },
      ],
    },
    applications: {
      heading: {
        uk: 'Простори, де Poliform розкриває максимум',
        en: 'Curated residential scenarios in Dubai',
        ru: 'Применение коллекций Poliform на объектах',
        ar: 'تطبيقات تصاميم Poliform في منازل دبي',
      },
      intro: {
        uk: 'Вибудовуємо цілісну геометрію житлового поверху та приватного крила від вітальні до майстер-гардеробної.',
        en: 'Connecting formal open-plan living levels cleanly with calm private dressing suites and show kitchens.',
        ru: 'От парадной зоны с шоу-кухней и диваном Brera до изолированного блока мастер-спальни.',
        ar: 'ربط منطقة الاستقبال المفتوحة والمطبخ بسلاسة مع جناح النوم الرئيسي وغرفة الملابس.',
      },
      spaces: [
        {
          title: { uk: 'Open-plan вітальня та шоу-кухня', en: 'Unified Salon & Show Kitchens', ru: 'Открытая гостиная + кухня', ar: 'صالة مفتوحة ومطبخ عرض متكامل' },
          text: { uk: 'Узгоджені оздоблення кухонного острова та бібліотечної стіни вітальні без візуальних стиків.', en: 'Identical stone, bronze and oak finishes uniting dining tables, bar islands and TV shelving cleanly.', ru: 'Единые тона шпона и бронзы связывают кухонный остров, обеденную зону и стенку гостиной.', ar: 'تناسق الأخشاب والمعادن بين جزيرة المطبخ وطاولة الطعام وخزانة الصالة دون تنافر بصري.' },
        },
        {
          title: { uk: 'Майстер-крило: спальня і гардеробна', en: 'Master Suite & Walk-In Room', ru: 'Мастер-спальня и гардеробная Senzafine', ar: 'جناح النوم الرئيسي وغرفة الملابس' },
          text: { uk: 'Тихе зонування прохідною перегородкою або напівпрозорими вітринами між ліжком та гардеробною.', en: 'Architectural glass doors framing a calm passage between bedroom lounge and illuminated wardrobe island.', ru: 'Лёгкое разделение зоны сна и гардеробной стеклянными полотнами с интегрированной фурнитурой.', ar: 'فواصل زجاجية أنيقة تفصل بهدوء بين مساحة النوم وغرفة الملابس المضاءة.' },
        },
        {
          title: { uk: 'Гостьові апартаменти під ключ', en: 'Turnkey Investment Penthouses', ru: 'Комплектация пентхаусов под ключ', ar: 'تأثيث البنتهاوس المتكامل على المفتاح' },
          text: { uk: 'Повне меблювання і комплектація одним контрактом зі здачею чистого, готового до проживання обʼєкта.', en: 'Single-team logistics handling everything from CAD furniture fitting to final cushion steaming.', ru: 'Единый подряд на закупку, таможню, сборку шкафов и финишную расстановку мебели.', ar: 'عقد واحد يغطي الشراء والتخليص الجمركي وتركيب الخزائن وترتيب الأثاث.' },
        },
      ],
    },
    dubaiProcurement: {
      heading: {
        uk: 'Етапи комплектації Poliform у Дубаї',
        en: 'Dubai delivery & fit-out pipeline',
        ru: 'Этапы комплектации в Дубае',
        ar: 'مسار التوريد والتركيب في دبي',
      },
      intro: {
        uk: 'Беремо відповідальність за точні креслення примикань, митну логістику в ОАЕ, буферний склад і чистовий монтаж.',
        en: 'From shop-drawing coordination and sample box approval to UAE customs clearance and certified fitting.',
        ru: 'Синхронизируем заказ на производстве с готовностью ремонта, обеспечиваем логистику, хранение и сборку под ключ.',
        ar: 'تزامن كامل مع جدول التشطيبات بدءاً من المخططات التنفيذية وحتى التخليص الجمركي والتركيب الدقيق.',
      },
      inclusions: [
        { uk: 'Перевірка прорізів і ТЗ на закладні у стінах/стелі', en: 'Site tolerances audit & backing coordination', ru: 'Проверка закладных, электрики и ниш под шкафы', ar: 'تدقيق استواء الجدران وتدعيم القواطع والكهرباء' },
        { uk: 'Автентичні зразки шкіри, лаків та шпону на обʼєкті', en: 'Material & veneer sample boards verified on-site', ru: 'Выбор отделок по оригинальным образцам под свет виллы', ar: 'مراجعة واعتماد عينات الخامات الأصلية تحت إضاءة الفيلا' },
        { uk: 'Авіа/морський фрахт і клімат-склад в ОАЕ', en: 'Dubai customs clearance & climate storage', ru: 'Страхование, фрахт в ОАЭ, таможня и хранение', ar: 'الشحن الدولي والتخليص والمستودعات المكيّفة في دبي' },
        { uk: 'Чистовий монтаж, підключення світла й гарантія', en: 'Full installation & lighting connection', ru: 'Сборка мебели и систем хранения с регулировкой фасадов', ar: 'تجميع الأثاث والخزائن وتوصيل الإضاءة وضمان الجودة' },
      ],
      steps: [
        {
          title: { uk: 'Звірка робочих креслень та обмір', en: 'CAD alignment & laser survey', ru: 'Аудит чертежей и лазерный обмер', ar: 'تطابق المخططات والمسح الليزري' },
          text: { uk: 'Збираємо ведомість позицій та перевіряємо фактичну геометрію кімнат для кожної вбудованої секції.', en: 'Lock modular widths, door swings and power drops accurately once gypsum partitions close.', ru: 'Фиксируем габариты ниш и высоты потолков до запуска гардеробных и кухонь в производство.', ar: 'تأكيد أبعاد التجاويف وارتفاع الأسقف بدقة بعد انتهاء أعمال الجبس.' },
        },
        {
          title: { uk: 'Контрактація та контроль виробництва', en: 'Factory order & slot scheduling', ru: 'Размещение заказа и контроль сроков', ar: 'جدولة الإنتاج في المصنع' },
          text: { uk: 'Організовуємо замовлення в Італії та погоджуємо послідовність відвантаження по приміщеннях.', en: 'Sequence factory shipments so wardrobes arrive immediately ahead of loose salon seating.', ru: 'Контролируем производство и этапность отгрузки между корпусными системами и мягкой мебелью.', ar: 'جدولة وصول الخزائن والأجزاء المدمجة أولاً ثم الأثاث المتحرك.' },
        },
        {
          title: { uk: 'Доставка в Дубай і митниця', en: 'UAE shipping & buffered storage', ru: 'Фрахт в Дубай и сухое хранение', ar: 'الشحن لدبي والتخزين المبرد' },
          text: { uk: 'Виконуємо митне очищення в ОАЕ та тримаємо меблі на захищеному складі до чистого етапу.', en: 'Safeguard lacquered doors and Italian fabrics away from construction dust until marble cleaning finishes.', ru: 'Храним груз на складе с контролем температуры до завершения пыльных строительных процессов.', ar: 'حماية التشطيبات اللامعة والأقمشة بعيداً عن غبار الموقع في مستودع مبرد حتى التنظيف.' },
        },
        {
          title: { uk: 'Чистове встановлення й здача', en: 'White-glove assembly & styling', ru: 'Монтаж систем, подсветки и финальная расстановка', ar: 'التركيب الاحترافي وتنسيق الغرف' },
          text: { uk: 'Монтуємо гардеробні й стелажі за рівнем, встановлюємо дивани та готуємо обʼєкт до заселення.', en: 'Assemble wardrobe bays plumb, adjust magnetic soft-close alignment and position living furnishings.', ru: 'Выставляем шкафы, подключаем свет, расставляем диваны и сдаём полностью укомплектованный дом.', ar: 'تركيب وتعديل استقامة الخزائن وتوصيل الإضاءة وتوزيع الأثاث لتسليم الفيلا جاهزة.' },
        },
      ],
    },
    alternativeSlugs: ['molteni-c', 'rimadesio', 'minotti'],
    relatedServices: ['procurement', 'interior-design', 'furniture'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { uk: 'Чи є ви офіційним салоном Poliform у Дубаї?', en: 'Are you an official Poliform showroom or dealer?', ru: 'Вы являетесь официальным дилером или салоном Poliform?', ar: 'هل أنتم موزع أو صالة عرض رسمية لعلامة Poliform؟' },
        a: {
          uk: 'Ні, ми не є офіційним дилером чи представництвом фабрики. The Wall Building — незалежна будівельно-інжинірингова студія повного циклу, яка підбирає продукцію за дизайн-проєктом, закуповує, імпортує та встановлює на обʼєкті замовника.',
          en: 'No. We operate independently as a full-cycle construction, interior fit-out and procurement contractor without claiming official dealership status—handling sourcing, logistics and installation under one contract.',
          ru: 'Нет. Мы не заявляем статус официального дилера — мы независимый подрядчик по строительству и комплектации: подбираем оригинальную продукцию по спецификации, организуем закупку, таможню и сборку в Дубае.',
          ar: 'لا، نحن شركة مقاولات وتوريد مستقلة ولا ندّعي صفة الوكيل الرسمي أو صالة العرض؛ نشتري القطع الأصلية وفق تصميم مشروعكم وندير الشحن والتركيب بالكامل.',
        },
      },
      {
        q: { uk: 'Чи можна поєднати системи Poliform із нашою столяркою в одних кольорах?', en: 'Can Poliform cabinetry match bespoke wall millwork by your joinery workshop?', ru: 'Можно ли сочетать шкафы Poliform со стеновыми панелями вашего производства?', ar: 'هل يمكن دمج خزائن Poliform مع تكسيات الجدران التي تصنعها ورشتكم؟' },
        a: {
          uk: 'Так. За затвердженими фабричними зразками шпону й металізованих лаків наше столярне виробництво підбирає тони дверей, панелей буазері і плінтусів для єдиного вигляду інтерʼєру.',
          en: 'Yes. Using the approved Italian veneer and metallic samples, our joinery workshop color-matches flanking doors, skirting boards and wall paneling seamlessly.',
          ru: 'Да. По оригинальным образцам отделок фабрики мы тонируем соседние скрытые двери, буазери и стеновые панели в нашем собственном столярном цехе.',
          ar: 'نعم، بالاعتماد على عينات القشرة والطلاء المعتمدة من المصنع، تقوم ورشتنا بمطابقة ألوان الأبواب المجاورة والتكسيات بدقة متناهية.',
        },
      },
      {
        q: { uk: 'Який цикл підбору і постачання гардеробних Senzafine?', en: 'What lead time applies to Senzafine closets in the UAE?', ru: 'Сколько времени уходит на изготовление и доставку гардеробных?', ar: 'ما هي المدة اللازمة لتوريد خزائن Senzafine إلى دبي؟' },
        a: {
          uk: 'Повний цикл складає орієнтовно 14–20 тижнів (з урахуванням виготовлення модулів на замовлення в Італії та морської або комбінованої доставки до ОАЕ).',
          en: 'Allow approximately 14–20 weeks from final post-plaster laser sign-off through Italian fabrication, freight and customs clearance in Dubai.',
          ru: 'Ориентировочно 14–20 недель с момента утверждения замеров до приёмки и чистовой сборки гардеробной на вилле в Дубае.',
          ar: 'نحو 14 إلى 20 أسبوعاً من اعتماد المقاسات الليزرية وحتى انتهاء التصنيع والشحن والتركيب في دبي.',
        },
      },
    ],
  },

  'bb-italia': {
    id: 'brand-bb-italia',
    slug: 'bb-italia',
    code: '10',
    name: 'B&B Italia',
    aliases: ['B&B Italia', 'BB Italia', 'Би энд Би', 'بي آند بي إيطاليا'],
    publicationStatus: 'published',
    category: 'premium-furniture',
    categories: ['premium-furniture'],
    founded: '1966',
    country: { uk: 'Італія', en: 'Italy', ru: 'Италия', ar: 'إيطاليا' },
    origin: {
      uk: 'Новедрате (Комо), Італія · Засновано в 1966 р.',
      en: 'Novedrate (Como), Italy · Founded 1966',
      ru: 'Новедрате (Комо), Италия · Основано в 1966 г.',
      ar: 'نوفيدراتي (كومو)، إيطاليا · تأسست عام 1966',
    },
    leadTime: {
      uk: '14–18 тижнів (виготовлення в Італії та фрахт в ОАЕ)',
      en: '14–18 weeks Italian tailoring & UAE delivery',
      ru: '14–18 недель (производство в Новедрате и доставка в ОАЭ)',
      ar: '14–18 أسبوعاً للتصنيع الإيطالي والشحن إلى دبي',
    },
    heroImage: '/img/brands/bb-italia/hero-desktop.webp',
    heroPosition: '50% 46%',
    heroMobileImage: '/img/brands/bb-italia/hero-mobile.webp',
    heroMobilePosition: '50% 46%',
    cardImage: '/img/brands/bb-italia/card.webp',
    cardPosition: '50% 56%',
    imageStatus: 'task004_verified',
    seo: {
      uk: {
        title: 'Дивани та дизайнерські меблі B&B Italia у Дубаї | The Wall Building',
        description: 'Комплектація резиденцій і вілл у Дубаї культовими колекціями B&B Italia: Camaleonda, Charles, UP5_6 та Le Bambole із доставкою і розстановкою під ключ.',
      },
      en: {
        title: 'B&B Italia Designer Furniture & Camaleonda Procurement in Dubai',
        description: 'Curated sourcing, climate-safe UAE logistics and installation of B&B Italia icons (Camaleonda, Charles, Le Bambole, UP Series) for Dubai homes.',
      },
      ru: {
        title: 'Мебель B&B Italia в Дубае — Camaleonda, Charles и комплектация вилл',
        description: 'Подбор, закупка, логистика и расстановка культовых систем B&B Italia (Camaleonda, Charles, Le Bambole, UP5_6) в виллах и пентхаусах Дубая под ключ.',
      },
      ar: {
        title: 'أثاث B&B Italia وتوريد أيقونات Camaleonda وCharles في دبي',
        description: 'تحديد المواصفات والشحن والتركيب لأيقونات الأثاث الإيطالي B&B Italia مثل Camaleonda وCharles وLe Bambole للفلل في دبي.',
      },
    },
    heroTitle: {
      uk: 'B&B Italia — скульптурні дивани та ікони дизайну в Дубаї',
      en: 'B&B Italia — sculptural modular icons & upholstery in Dubai',
      ru: 'B&B Italia — культовая модульная мебель и дизайн в Дубае',
      ar: 'B&B Italia — أيقونات الجلوس المنحوتة والأثاث المعاصر في دبي',
    },
    heroText: {
      uk: 'Комплектуємо резиденції в Дубаї знаковими моделями Маріо Белліні, Антоніо Чіттеріо та Гаетано Пеше — від вибору стійких до сонця тканин до доставки й розстановки без подряпин.',
      en: 'From modular Camaleonda islands to timeless Charles sectionals, we verify sunlit fabric durability, service elevator clearance and turnkey villa placement across Dubai.',
      ru: 'Подбираем под свет и планировку вилл знаковые модели Charles, Camaleonda, Le Bambole и UP Series, проверяем светостойкость обивок и привозим на объект под ключ.',
      ar: 'ننسق توريد ووضع أشهر تصاميم ماريو بيليني وأنطونيو شيتيريو في فلل دبي، مع اختبار مقاومة الأقمشة للشمس وضمان النقل الآمن حتى التركيب النهائي.',
    },
    history: {
      heading: {
        uk: 'Революція холодного формування з 1966 року',
        en: 'Industrial innovation since 1966 in Novedrate',
        ru: 'Инновации в формовании и скульптурный комфорт с 1966 года',
        ar: 'ابتكار القوالب الهندسية والراحة المعمارية منذ 1966',
      },
      lead: {
        uk: 'Заснована Пʼєро Амброджо Бузнеллі у 1966 році (первісно C&B Italia), фабрика докорінно змінила меблеву індустрію технологією холодноформованого поліуретану на сталевому каркасі.',
        en: 'Founded by Piero Ambrogio Busnelli in 1966, B&B Italia revolutionized furniture architecture through cold-cure molded polyurethane foam over tubular steel frames.',
        ru: 'Созданная Пьеро Амброджо Бузнелли в 1966 году фабрика совершила переворот в дизайне, применив стальной каркас и цельноформованный холодный полиуретан без грубых деревянных коробов.',
        ar: 'منذ تأسيسها على يد بييرو أمبروجيو بوسنيلي عام 1966، أحدثت الشركة ثورة صناعية باستبدال الهياكل الخشبية الثقيلة بهياكل فولاذية مغلفة برغوة البولي يوريثان المصبوبة على البارد.',
      },
      body: {
        uk: 'Саме ця інженерна база зробила можливими вільні архітектурні форми Le Bambole, вакуумні силуети UP Series і модульну гнучкість Camaleonda, яка ідеально підлаштовується під відкриті вітальні в Дубаї. При замовленні в ОАЭ ми додатково прораховуємо трансформацію секцій для перенесення ліфтами та підбираємо світлостійкі буклювані й змішані полотна.',
        en: 'That structural rigidity combined with elastic resilience ensures sofas preserve crisp contours even in climate-controlled double-height living spaces facing intense Gulf daylight. We also audit module weights and elevator door diagonals so large architectural sectionals arrive cleanly without frame stress.',
        ru: 'Благодаря цельнолитому полиуретану и прочным стальным рамам модели годами не теряют геометрию при интенсивной эксплуатации и сухом кондиционированном воздухе. Наша команда заранее рассчитывает разборность каркасов и габариты модулей для безопасного подъёма в пентхаусы Дубая.',
        ar: 'تمنح هذه التقنية المقاعد ثباتاً هندسياً طويل الأمد يحافظ على الخطوط المنحوتة في الأجواء المكيفة باستمرار. ويهتم فريقنا بمراجعة أوزان ومقاسات التفكيك لضمان تمرير الوحدات الكبيرة عبر مصاعد الأبراج في دبي دون أي عوائق.',
      },
    },
    collections: [
      {
        code: '01',
        name: { uk: 'Camaleonda (Mario Bellini, 1970)', en: 'Camaleonda (Mario Bellini)', ru: 'Camaleonda (Марио Белліни, 1970 / переиздание)', ar: 'Camaleonda (ماريو بيليني)' },
        focus: { uk: 'Система стяжок і карабінів без обмежень планування', en: 'Interlocking tie-and-ring modular seating', ru: 'Модульные блоки 90×90 с системой реконфигурации', ar: 'وحدات مربعة مرنة قابلة لإعادة التشكيل بالكامل' },
        description: {
          uk: 'Легендарна модульна решітка з обʼємними блоками 90×90 см, які зʼєднуються за допомогою кілець та гаків, дозволяючи змінювати сценарій вітальні будь-коли.',
          en: 'Iconic quilted polyurethane modules linking via cables and hooks to reshape into conversation islands, lounges or sweeping sofas seamlessly.',
          ru: 'Знаковая система из стёганых полиуретановых секций, позволяющая перестраивать конфигурацию дивана под приёмы гостей или семейный лаунж.',
          ar: 'أيقونة التنجيد الهندسي التي ترتبط أجزؤها بأربطة وحلقات معدنية لإعادة تشكيل الجلسة بين صالة رسمية ولاونج عائلي بمرونة تامة.',
        },
      },
      {
        code: '02',
        name: { uk: 'Charles (Antonio Citterio, 1997)', en: 'Charles Sectional (Antonio Citterio)', ru: 'Charles (Антонио Читтерио, 1997)', ar: 'أرائك Charles (أنطونيو شيتيريو)' },
        focus: { uk: 'Тонкі Г-подібні литі алюмінієві ніжки', en: 'Signature inverted-L cast aluminum feet', ru: 'Лёгкость на литых L-образных ножках и единая подушка', ar: 'أرجل ألمنيوم مقلوبة على شكل L وخطوط نظيفة' },
        description: {
          uk: 'Сучасний стандарт архітектурної вітальні: суцільна подушка сидіння, висока витончена лінія спинки й парячий силует над мармуровою чи паркетною підлогою.',
          en: 'A benchmark for refined open-plan salons characterized by slim cantilevered frames, inverted L aluminum legs and clean horizontal geometry.',
          ru: 'Эталонный угловой или линейный диван с парящим силуэтом, идеально вписывающийся в геометрию панорамных гостиных с мраморным полом.',
          ar: 'المعيار المعماري الحديث للصالات الفاخرة؛ يمتاز بخفة بصرية على أرضيات الرخام والباركيه بفضل أرجل الألمنيوم المصبوبة.',
        },
      },
      {
        code: '03',
        name: { uk: 'Le Bambole та серія UP5_6 (ікони колекції)', en: 'Le Bambole & UP5_6 Archival Icons', ru: 'Le Bambole и кресло UP5_6', ar: 'أيقونات Le Bambole وكرسي UP5_6' },
        focus: { uk: 'Лауреат Compasso d’Oro й музейні арт-обʼєкти', en: 'Compasso d’Oro sculptural accents & lounges', ru: 'Скульптурные акценты для лаунжей и спален', ar: 'قطع نحتية حائزة على جائزة Compasso d’Oro' },
        description: {
          uk: 'Виразні мʼякі форми без зовнішніх жорстких ліній для камерних зон читання, майстер-спалень і холів резиденцій.',
          en: 'Sculptural self-supporting padded silhouettes adding tactile softness inside travertine-and-glass villa corners.',
          ru: 'Знаковые кресла и низкие диваны с выразительной пластикой для каминных зон, галерей и уютных спальных апартаментов.',
          ar: 'تصاميم خالية من الخطوط الحادة تضفي دفئاً ملموساً داخل زوايا الحجر والزجاج في الفلل المعاصرة.',
        },
      },
    ],
    materialsAndTech: {
      heading: {
        uk: 'Матеріали каркасів і світлостійкий текстиль',
        en: 'Steel cores, cold-foam & coastal fabrics',
        ru: 'Материалы и эксплуатация в светлых виллах ОАЭ',
        ar: 'الهياكل الفولاذية والأقمشة في أجواء دبي المشمسة',
      },
      intro: {
        uk: 'Фірмові литі каркаси та змінні чохли легко витримують активне сонячне світло і дають змогу оновити текстиль через роки служби.',
        en: 'Internal steel frames and replaceable zippered upholstery ensure lasting silhouette integrity and flexible future textile refreshes.',
        ru: 'Внутренние металлические конструкции и съёмные чехлы сочетают долговечность геометрии с простотой профессионального ухода в климате Дубая.',
        ar: 'تضمن الهياكل المعدنية الداخلية والأغطية القابلة للإزالة ثبات الشكل الهندسي مع سهولة العناية الاحترافية أو التجديد مستقبلاً.',
      },
      specs: [
        {
          label: { uk: 'Поліуретан Bayfit® і сталь', en: 'Steel & Molded Polyurethane', ru: 'Стальной каркас и холодный ППУ', ar: 'إطارات الفولاذ والرغوة المصبوبة' },
          value: { uk: 'Стабільна пружність без просідання подушок при щоденному використанні.', en: 'High-resilience molded density retains crisp horizontal lines over multi-year salon service.', ru: 'Многослойная плотность удерживает геометрию сидений без волн и деформации швов.', ar: 'كثافة مصبوبة عالية المرونة تحافظ على الخطوط المشدودة للوسائد لسنوات طويلة.' },
        },
        {
          label: { uk: 'Тканини та шкіра Kvadrat / Італія', en: 'Sun-Resistant Upholstery', ru: 'Износостойкие обивки и кожа', ar: 'أقمشة مقاومة للشمس وجلود فاخرة' },
          value: { uk: 'Обираємо текстурні плетіння із високим індексом стійкості до УФ біля вітражів.', en: 'Natural cotton-linen bouclé and treated hides vetted specifically for bright Dubai window exposures.', ru: 'Подбираем смесовые шерстяные и льняные ткани с высокой светостойкостью (UV-grade).', ar: 'انتقاء أقمشة البوكليه والكتان والجلود ذات الثبات اللوني العالي أمام الواجهات الزجاجية المشمسة.' },
        },
        {
          label: { uk: 'Вуличні лінійки Outdoor', en: 'Terrace-Grade Outdoor Options', ru: 'Версии для террас у бассейна', ar: 'خيارات التراس والمسبح الخارجي' },
          value: { uk: 'Водостійкі модифікації для критих патіо з подушками швидкого дренування.', en: 'Quick-dry reticulated outdoor cushions and marine textiles crafted for poolside Dubai cabanas.', ru: 'Доступны террасные коллекции для патио и террас с защищённым наполнением.', ar: 'إمكانية توريد الإصدارات الخارجية المخصصة للمسابح بحشوات تصريف سريع للماء.' },
        },
        {
          label: { uk: 'Збереження і догляд', en: 'Removable Tailored Covers', ru: 'Удобство сервиса и чистки', ar: 'سهولة التنظيف الاحترافي' },
          value: { uk: 'Організація хімчистки і фірмової переоббивки на обʼєкті за регламентом фабрики.', en: 'Zippered paneling enables specialist off-site cleaning without disturbing solid frames.', ru: 'Съёмные элементы облегчают деликатную сухую чистку текстиля при обслуживании виллы.', ar: 'تتيح الأغطية المفصلة إزالة بعض القطع للتنظيف الجاف المتخصص دون تحريك الهيكل.' },
        },
      ],
    },
    applications: {
      heading: {
        uk: 'Де B&B Italia найкраще працює в наших проєктах',
        en: 'Architectural placements across Dubai residences',
        ru: 'Сценарии использования на объектах',
        ar: 'تطبيقات الأثاث في مشاريع دبي',
      },
      intro: {
        uk: 'Арт-обʼєкти і модульні острови створюють візуальну точку збору у великих вітальнях і пентхаусах.',
        en: 'Anchor statement lounges, duplex terraces and sunlit open galleries with timeless sculptural lines.',
        ru: 'Создаём скульптурный центр притяжения в гостиных с панорамным остеклением, галереях и двухуровневых пентхаусах.',
        ar: 'تشكيل نقاط ارتكاز نحتية أنيقة في الصالات البانورامية والغاليريهات وشقق الدوبلكس.',
      },
      spaces: [
        {
          title: { uk: 'Двосторонні меджліси й лаунжі', en: 'Dual-Access Majestic Salons', ru: 'Двухсторонние композиции в залах', ar: 'جزر الجلوس المفتوحة للصالات المزدوجة' },
          text: { uk: 'Camaleonda утворює острів у центрі просторої зали, працюючи одночасно і до медіастіни, і до виду на Перську затоку.', en: 'Camaleonda breaks up expansive 120 m² living volumes into intimate zones facing both fireplace art and sea vistas.', ru: 'Модульная решётка разделяет большой зал на несколько сценариев общения без глухих перегородок.', ar: 'تقسيم الصالات الواسعة بمرونة نحو الشاشة أو إطلالة الخليج دون حوائط فاصلة.' },
        },
        {
          title: { uk: 'Сучасні вітальні в мінімалізмі', en: 'Linear Minimalist Living Rooms', ru: 'Минималистичные гостиные с панорамой', ar: 'غرف المعيشة الحديثة البسيطة' },
          text: { uk: 'Глибокі дивани Charles підкреслюють спокійну горизонталь каменю і підвісного світла.', en: 'Charles sectionals float gracefully on slim metal feet above uninterrupted travertine slabs.', ru: 'Чёткая горизонталь спинки дивана Charles не перекрывает панораму на воду или сад.', ar: 'انسيابية أفقية أنيقة على أرجل رفيعة لا تحجب خط النظر نحو الحديقة أو البحر.' },
        },
        {
          title: { uk: 'Зони відпочинку у майстер-сьютах і холах', en: 'Master Suite Reading Corners', ru: 'Акцентные кресла для спален и холлов', ar: 'زوايا القراءة بأجنحة النوم الرئيسية' },
          text: { uk: 'Скульптурне крісло UP5_6 або Le Bambole завершує зону перед панорамним вікном.', en: 'Iconic sculptural armchair silhouettes bring gallery character to quiet corner lounges.', ru: 'Скульптурные кресла придают приватным зонам галерейную выразительность.', ar: 'تمنح الكراسي الأيقونية طابعاً فنياً راقياً لزوايا القراءة والاسترخاء الخاصة.' },
        },
      ],
    },
    dubaiProcurement: {
      heading: {
        uk: 'Постачання та розстановка в Дубаї під ключ',
        en: 'Full procurement & placement workflow',
        ru: 'Процесс заказа, доставки и расстановки в Дубае',
        ar: 'مراحل الشراء والتركيب في دبي',
      },
      intro: {
        uk: 'Контролюємо підбір оббивок у природному світлі обʼєкта, захисне пакування, розмитнення та фінальне складання кріплень.',
        en: 'Covering fabric lighting review, insured sea/air transit from Italy, UAE customs handling and white-glove fitting.',
        ru: 'Полностью ведём заказ от подбора оригинальных образцов обивки на объекте до распаковки и отпаривания швов в готовой вилле.',
        ar: 'نتابع كل تفصيل من اختبار عينات القماش تحت إضاءة الموقع وحتى التخليص الجمركي وتركيب القطع وكيّ المنسوجات بالبخار.',
      },
      inclusions: [
        { uk: 'Підбір стійких до сонця тканин і шкіри', en: 'Lightfastness fabric & leather verification', ru: 'Проверка светостойкости тканей и кож на объекте', ar: 'اختبار مقاومة الأقمشة والجلود لأشعة الشمس' },
        { uk: 'Прорахунок модулів під ліфти й прорізи башт', en: 'Elevator & corridor access dimensioning', ru: 'Проверка проносных габаритов через лифты и двери', ar: 'تدقيق أبعاد المرور عبر المصاعد والممرات' },
        { uk: 'Страхований фрахт Італія → ОАЕ і склад', en: 'Insured freight from Milan to climate storage', ru: 'Фрахт в Дубай, таможня и бережное хранение', ar: 'شحن مؤمَّن من إيطاليا وتخليص جمركي وتخزين مبرد' },
        { uk: 'Зʼєднання секцій, вирівнювання й догляд', en: 'White-glove assembly & post-steaming placement', ru: 'Сборка, фиксация карабинов/ножек и отпаривание ткани', ar: 'تثبيت الحلقات والأرجل وضبط الاتزان وتبخير الأقمشة' },
      ],
      steps: [
        {
          title: { uk: 'Узгодження планування та взірців', en: 'Configuration & swatch approval', ru: 'Подбор конфигурации и образцов', ar: 'اعتماد التخطيط والعينات' },
          text: { uk: 'Формуємо точну специфікацію секцій у плані вил або пентхаусу і тестуємо текстури.', en: 'Select exact module codes and test fabric textures under your villa glass glazing.', ru: 'Утверждаем размеры модулей на плане помещения и проверяем ткани при дневном освещении в ОАЭ.', ar: 'اعتماد مقاسات الوحدات على المخطط ومطابقة القماش في ضوء النهار الطبيعي بدبي.' },
        },
        {
          title: { uk: 'Замовлення в Новедрате й контроль термінів', en: 'Factory allocation in Novedrate', ru: 'Заказ на фабрике и график отгрузки', ar: 'الطلب في إيطاليا ومتابعة التصنيع' },
          text: { uk: 'Розміщуємо виробничий контракт та відстежуємо випуск усіх позицій до відвантаження.', en: 'Coordinate fabrication timeline synchronously with your interior finishing readiness.', ru: 'Отслеживаем готовность каркасов и пошива чехлов параллельно с чистовой отделкой.', ar: 'متابعة جدول التصنيع بالتوازي مع مراحل إنهاء التشطيبات الداخلية.' },
        },
        {
          title: { uk: 'Логістика до Дубая та зберігання на клімат-складі', en: 'UAE logistics & air-conditioned storage', ru: 'Доставка в ОАЭ и буферный склад', ar: 'الشحن إلى الإمارات والتخزين المكيّف' },
          text: { uk: 'Доставляємо у фірмовій тарі й утримуємо на сухому складі до завершення робіт.', en: 'Clear Dubai customs and store securely away from humidity or site dust until final cleaning completes.', ru: 'Берём на себя таможню и хранение до сдачи чистовой уборки на вилле.', ar: 'إتمام الإجراءات الجمركية وتخزين الشحنات في مستودعات مبردة لحين جاهزية الاستلام.' },
        },
        {
          title: { uk: 'Доставка на обʼєкт і здача замовнику', en: 'Delivery, installation & handover', ru: 'Финальный занос, сборка и отпаривание', ar: 'التوصيل النهائي والتركيب والتسليم' },
          text: { uk: 'Зʼєднуємо кріплення, встановлюємо обмежувачі, розгладжуємо чохли й виносимо пакування.', en: 'Lock Camaleonda rings cleanly, level Charles metal legs, steam textiles and clear packaging.', ru: 'Собираем секции, выставляем ножки, отпариваем подушки и вывозим всю упаковку.', ar: 'تثبيت الحلقات وضبط الأرجل وتبخير الوسائد وتنظيف الموقع تماماً من التغليف.' },
        },
      ],
    },
    alternativeSlugs: ['minotti', 'molteni-c', 'poliform'],
    relatedServices: ['procurement', 'interior-design', 'turnkey-construction'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { uk: 'Чи є ви офіційним представником B&B Italia?', en: 'Is The Wall Building an official B&B Italia dealer?', ru: 'Является ли компания официальным дилером B&B Italia?', ar: 'هل The Wall Building وكيل رسمي لعلامة B&B Italia؟' },
        a: {
          uk: 'Ні, ми не заявляємо статус офіційного дилера. Як незалежна будівельно-інжинірингова студія ми комплектуємо проєкти клієнтів оригінальною продукцією через перевірені канали закупівель і виконуємо доставку й монтаж у Дубаї.',
          en: 'No — we do not claim official dealership status. As an independent full-cycle design-build and procurement contractor, we source genuine architectural pieces per your project schedule, clear customs and complete white-glove installation.',
          ru: 'Нет. Мы не заявляем статус официального дилера — работаем как независимая компания строительства и комплектации, обеспечивая подбор, закупку оригинальных изделий по дизайн-проекту, логистику и установку в Дубае.',
          ar: 'لا ندّعي صفة الوكيل التجاري الرسمي؛ نعمل كمقاول مستقل للتصميم والتنفيذ والتوريد المتكامل لتوفير القطع الأصلية وفق جدول مشروعكم وشحنها وتركيبها في دبي.',
        },
      },
      {
        q: { uk: 'Чи помістяться габаритні секції Charles чи Camaleonda в ліфти пентхаусів?', en: 'Can oversized modular sections fit inside Dubai high-rise service lifts?', ru: 'Пройдут ли габаритные секции через грузовые лифты небоскрёбов Дубая?', ar: 'هل تمر القطع الكبيرة عبر مصاعد الخدمة في أبراج دبي؟' },
        a: {
          uk: 'Так, ми заздалегідь звіряємо габарити кожного пакета (модулі Camaleonda розʼєднуються, а великі секції Charles мають знімні ніжки) з розмірами кабіни та дверей вантажного ліфта вашої башти.',
          en: 'Yes. Because Camaleonda blocks unlink completely and Charles bases disassemble cleanly, our team verifies exact module carton sizes against your tower freight elevator specs before ordering.',
          ru: 'Да. Мы заранее сопоставляем размеры каждой коробки (блоки Camaleonda отстёгиваются, ножки Charles снимаются) с проёмом грузового лифта и коридорами вашего объекта.',
          ar: 'نعم، تتفكك وحدات Camaleonda وأرجل Charles؛ لذا نطابق الأبعاد الصندوقية مسبقاً مع مقاسات مصعد الخدمة بالبرج قبل إصدار الطلب.',
        },
      },
      {
        q: { uk: 'Чи можна замовити додатковий комплект змінних чохлів разом із диваном?', en: 'Can spare removable upholstery sets be ordered upfront?', ru: 'Можно ли сразу заказать сменный комплект чехлов в другом оттенке?', ar: 'هل يمكن طلب طقم أغطية إضافي قابل للتبديل مع الأريكة؟' },
        a: {
          uk: 'Так, більшість тканинних систем B&B Italia передбачають змінні чохли, що зручно для сезонного оновлення інтерʼєру або заміни у разі псування окремого модуля.',
          en: 'Yes — most fabric lines offer factory-tailored spare cover sets so individual modules can be refreshed or deep-cleaned cleanly down the line.',
          ru: 'Да, для большинства тканевых моделей можно сразу заложить сменные чехлы или дозаказать отдельный чехол по фабричному коду модели.',
          ar: 'نعم، تتيح معظم الموديلات القماشية طلب أغطية إضافية أصلية لتسهيل التنظيف العميق أو تجديد لون الجلسة لاحقاً.',
        },
      },
    ],
  },
}

export default { ...brandsMap, ...batchPf2a, ...batchPf2b }

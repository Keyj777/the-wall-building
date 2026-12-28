// Detailed 4-language editorial data for Ultra Luxury published brands (Stage 1: Armani/Casa; Stage 3: Bentley Home..Rugiano)
import batchUl3a from './batches/ul-3a.js'
import batchUl3b from './batches/ul-3b.js'

const brandsMap = {
  'armani-casa': {
    id: 'brand-armani-casa',
    slug: 'armani-casa',
    code: '23',
    name: 'Armani/Casa',
    aliases: ['Armani/Casa', 'Armani Casa', 'Армани Каса', 'أرماني كازا'],
    publicationStatus: 'published',
    category: 'ultra-luxury',
    categories: ['ultra-luxury', 'premium-furniture'],
    founded: '2000',
    country: { uk: 'Італія', en: 'Italy', ru: 'Италия', ar: 'إيطاليا' },
    origin: {
      uk: 'Мілан, Італія · Засновано в 2000 р.',
      en: 'Milan, Italy · Founded 2000',
      ru: 'Милан, Италия · Основано в 2000 г.',
      ar: 'ميلانو، إيطاليا · تأسست عام 2000',
    },
    leadTime: {
      uk: '14–20 тижнів (кутюрне пошиття, шагрень і латунь із Італії в ОАЕ)',
      en: '14–20 weeks Milanese couture finishing & white-glove Dubai delivery',
      ru: '14–20 недель (заказ в Милане, доставка и расстановка в Дубае)',
      ar: '14–20 أسبوعاً للتفصيل الكوتوري في ميلانو والشحن إلى دبي',
    },
    heroImage: '/img/brands/armani-casa/hero-desktop.webp',
    heroPosition: '50% 44%',
    heroMobileImage: '/img/brands/armani-casa/hero-mobile.webp',
    heroMobilePosition: '50% 44%',
    cardImage: '/img/brands/armani-casa/card.webp',
    cardPosition: '50% 55%',
    imageStatus: 'task004_verified',
    seo: {
      uk: {
        title: 'Колекційні інтерʼєри та меблі Armani/Casa у Дубаї | The Wall Building',
        description: 'Повний супровід комплектації резиденцій і пентхаусів у Дубаї меблями Armani/Casa (Logo Lamp, New Icons, клубні бари) під ключ.',
      },
      en: {
        title: 'Armani/Casa Couture Furniture & Total Living in Dubai | The Wall Building',
        description: 'Specification, Milanese atelier procurement and turnkey fit-out of Armani/Casa lacquer cabinets, Logo Lamp icons and silk-upholstered seating in Dubai.',
      },
      ru: {
        title: 'Мебель и интерьеры Armani/Casa в Дубае — комплектация резиденций под ключ',
        description: 'Подбор, поставка из Милана и чистовая установка коллекционных предметов Armani/Casa: шкафы-бары, шагрень, бронза и мягкая мебель для вилл и пентхаусов.',
      },
      ar: {
        title: 'تأثيث الفلل بمجموعات Armani/Casa الفاخرة في دبي | The Wall Building',
        description: 'تحديد المواصفات والشراء من ميلانو والتركيب الكامل لمقتنيات Armani/Casa مثل Logo Lamp وخزائن البار والجلود النادرة في دبي.',
      },
    },
    heroTitle: {
      uk: 'Armani/Casa — кутюрний мінімалізм і східно-міланська геометрія у Дубаї',
      en: 'Armani/Casa — understated couture living & lacquer in Dubai',
      ru: 'Armani/Casa — сдержанная кутюрная геометрия для резиденций Дубая',
      ar: 'Armani/Casa — أناقة ميلانو الهادئة والخطوط الكوتورية في دبي',
    },
    heroText: {
      uk: 'Інтегруємо знакові предмети Armani/Casa (шпалери з шовку, столи з фактурою шагрені й бронзи, клубні бари та світильник Logo) у цілісні резиденції ОАЕ під ключ.',
      en: 'Curated total-living sourcing integrating Armani/Casa woven silk upholstery, metallic shagreen-effect lacquers, bronze accents and Logo Lamp editions seamlessly into Dubai residences.',
      ru: 'Комплектуем пентхаусы и виллы духом тихой роскоши: увязываем коллекционные барные шкафы, шёлковую обивку, бронзу и декор Armani/Casa с архитектурой помещения.',
      ar: 'ننسق توريد ودمج تصاميم Armani/Casa المميزة من خزائن البار المطلية وأقمشة الحرير المنسوجة ومصابيح Logo والبرونز في مساكن دبي الفاخرة.',
    },
    history: {
      heading: {
        uk: 'Тиха естетика «Total Living» Джорджо Армані з 2000 року',
        en: 'Giorgio Armani’s “Total Living” poise since 2000',
        ru: 'С 2000 года: философия Total Living Джорджо Армани',
        ar: 'منذ عام 2000: فلسفة المعيشة المتكاملة لجورجيو أرماني',
      },
      lead: {
        uk: 'Створений у 2000 році інтерʼєрний дім переклав міланську елегантність високої моди на мову меблів, світла й текстилю: теплі відтінки greige, лакований шпон та делікатні мотиви Азії й Ар-деко.',
        en: 'Launched in 2000 by Giorgio Armani, Armani/Casa translates Milanese couture proportions into calm residences combining greige palettes, Art-Deco silhouettes, luminous silks and rare veneers.',
        ru: 'Запущенный в 2000 году интерьерный дом Джорджо Армани объединил миланский минимализм, шёлковые обои и намёки на Ар-деко в узнаваемую эстетику благородных приглушённых тонов greige.',
        ar: 'منذ إطلاقها عام 2000 على يد جورجيو أرماني، ترجمت الدار أناقة الأزياء الراقية إلى أثاث يمزج بين ألوان الـ greige والآرت ديكو والحرير والقشرة النادرة.',
      },
      body: {
        uk: 'У приватних пентхаусах Бурдж-Халіфа, Palm Jumeirah та Dubai Creek поціновувачі тихої розкоші вибирають Armani/Casa за відсутність крикливого декору і глибину деталей: багатошаровий лак із фактурою шагрені, ручні латунні інкрустації та мʼяке розсіяне світло. Ми забезпечуємо бережне транспортування делікатних глянцевих лаків та їхній захист від сонячних променів при розстановці.',
        en: 'Across luxury Dubai penthouses overlooking downtown towers and palm fronds, discerning owners choose Armani/Casa for quiet texture depth: multi-coat faux-shagreen lacquer chests, brushed bronze inlays and iridescent silk weaves. We control museum-grade climate crating and pair glazing UV films around direct desert sun exposure.',
        ru: 'Ценители статусности без вычурного блеска в Дубае выбирают Armani/Casa ради тактильной глубины фактур: многослойный лак под кожу шагрени, шёлк ручного ткачества, оникс и спокойную матовую бронзу. Мы обеспечиваем музейную климатическую доставку и защиту лаковых шкафов от прямых солнечных лучей.',
        ar: 'يفضل أصحاب العقارات الباحثون عن الفخامة الهادئة في دبي تصاميم Armani/Casa لثراء ملمسها الدقيق كطلاء الشاغران الفاخر والبرونز والحرير المنسوج، ونؤمّن لها شحناً مبرداً ومحمياً في دبي.',
      },
    },
    collections: [
      {
        code: '01',
        name: { uk: 'New Icons & Heritage Collector Pieces', en: 'New Icons & Atelier Lacquer Editions', ru: 'New Icons (барные шкафы и коллекционные консоли)', ar: 'مجموعة New Icons وخزائن الأتيليه' },
        focus: { uk: 'Багатошаровий ручний лак, перламутр і шагрень-фактура', en: 'Signature Japanese-inspired lacquer chests & brushed brass trim', ru: 'Уникальный лак шагрень, инкрустация и шёлковая подкладка', ar: 'طلاء يدوي متعدد الطبقات وتفاصيل برونزية ونقوش الشاغران' },
        description: {
          uk: 'Скульптурні комоди, вітрини і клубні бари (на кшталт легендарної лінії клубних кабінетів із внутрішньою підсвіткою і дзеркалом).',
          en: 'Centerpiece cocktail cabinets and consoles framed in chamfered veneers, woven wire glass and warm brushed hardware.',
          ru: 'Знаковые шкафы-бары, консоли и витрины с тонкой латунной обвязкой и тёплой внутренней подсветкой.',
          ar: 'خزائن كوكتيل وكونسولات مركزية بتشطيبات اللكر المتقن والبرونز والإضاءة الدافئة الداخلية.',
        },
      },
      {
        code: '02',
        name: { uk: 'Logo Lamp (еталонний символ бренду з 1982 року)', en: 'Logo Table & Architectural Lighting Icons', ru: 'Logo Lamp и коллекция светильников', ar: 'مصابيح Logo الأيقونية والإضاءة المعمارية' },
        focus: { uk: 'Впізнаваний силует метакрилату й полірованої латуні/хрому', en: 'Signature 1982 silhouette sculpted in metal & textured fabric/glass', ru: 'Культовый силуэт настольных, торшерных и подвесных светильников', ar: 'التصميم المعماري الشهير من المعدن والأقمشة المضاءة' },
        description: {
          uk: 'Мʼякі розсіювальні абажури в лляних і шовкових тонах із тонкою металізованою арматурою для кабінетів і віталень.',
          en: 'Sculptural ambient luminaires softening marble-and-oak villa corners effortlessly at dusk.',
          ru: 'Дизайнерские лампы, бра и торшеры, создающие мягкий камерный свет в библиотеках и спальнях.',
          ar: 'وحدات إضاءة نحتية تنشر ضوءاً دافئاً وناعماً في المكتبات والصالونات وأجنحة النوم.',
        },
      },
      {
        code: '03',
        name: { uk: 'Мʼякі вітальні й їдальні групи в гамі greige', en: 'Couture Upholstery & Dining Suites', ru: 'Гостиные, спальни и текстиль в тонах Greige', ar: 'غرف المعيشة والطعام والمنسوجات الفاخرة' },
        focus: { uk: 'Італійський жаккард, мʼякий нубук і низькопрофільна посадка', en: 'Iridescent Venetian textiles, tailored piping & warm timber dining', ru: 'Тактильный шёлк, кожа, мягкий бархат и строгие линии', ar: 'أقمشة الجاكار الإيطالية وجلد النوبوك الفاخر' },
        description: {
          uk: 'Комплексні комплекти диванів, високих кроватей з панелями-ширмами та обідніх столів із рідкісним шпоном.',
          en: 'Harmonious bedrooms featuring silk-framed screens, tailored seating islands and bookmatched dining surfaces.',
          ru: 'Спокойные композиции для мастер-спален с мягкими ширмами, диванами и обідними столами в тон.',
          ar: 'أجنحة نوم كاملة بفواصل حريرية وأرائك مفصّلة وطاولات طعام منسجمة في لوحة ألوان هادئة.',
        },
      },
    ],
    materialsAndTech: {
      heading: {
        uk: 'Тонкі матеріали, лак і захист у кліматі Дубая',
        en: 'Couture Textiles, Lacquer Care & UV Control',
        ru: 'Деликатные фактуры и климат-контроль в ОАЭ',
        ar: 'العناية باللكر والحرير والتحكم بالأشعة في دبي',
      },
      intro: {
        uk: 'Багатошаровий художній лак, шовк і металізовані шпалери потребують чистої температурної логістики та контролю вологості.',
        en: 'Hand-rubbed glossy lacquers and woven silk coverings require continuous climate conditioning and glare mitigation.',
        ru: 'Многослойные ручные лаки и натуральный шёлк требуют стабильной влажности кондиционируемых помещений и защиты от прямого УФ-излучения.',
        ar: 'تتطلب طبقات اللكر اليدوية والحرير المنسوج شحناً واستقراراً مناخياً دقيقاً بعيداً عن الأشعة الشمسية المباشرة.',
      },
      specs: [
        {
          label: { uk: 'Контроль УФ-променів біля вітражів', en: 'UV Protection Near Glazing', ru: 'Защита шёлка и лаков от солнца Дубая', ar: 'حماية الحرير واللكر من الشمس' },
          value: { uk: 'Поєднуємо з прозорими рулонними сонцезахисними екранами або низькоемісійними вікнами.', en: 'Synchronize motorized UV-filtering solar sheers automatically when direct gulf sunlight hits glossy lacquer chests.', ru: 'Увязываем расположение шёлковых панелей с моторизованными солнцезащитными шторами на вилле.', ar: 'تزامن الستائر الحاجبة للشمس مع واجهات الخزائن المطلية لحماية الحرير والطلاء.' },
        },
        {
          label: { uk: 'Музейне клімат-зберігання й пакування', en: 'Climate-Stabilized Buffer Crating', ru: 'Климатический буфер на складе в ОАЭ', ar: 'تخزين مبرد ومحمٍ في مستودعات دبي' },
          value: { uk: 'Тримаємо в герметичних клімат-контейнерах при 20–24 °C до моменту фінішної здачі вілли.', en: 'Keep wood veneers and high-gloss finishes sealed cleanly at 21–24°C away from renovation humidity spikes.', ru: 'Никогда не заносим лак на сырой объект — храним при стабильном климате 21–23 °C до уборки.', ar: 'حفظ القشرة النادرة والطلاء في حرارة مستقرة 21–24 درجة مئوية حتى تمام جفاف الموقع وتنظيفه.' },
        },
        {
          label: { uk: 'Обслуговування й антиплямова пропитка тканин', en: 'Silk & Nubuck Protective Finishes', ru: 'Пропитка и уход за шёлком / нубуком', ar: 'العناية بالحرير والجلود النادرة' },
          value: { uk: 'Сертифіковане нетоксичне нанопросочення меблевого текстилю та інструктаж персоналу вілли.', en: 'Provide villa housekeeping teams with fabric-safe suede & gloss surface care toolkits.', ru: 'Готовим регламент деликатного ухода за шагренью и шёлком для обслуживающего персонала виллы.', ar: 'تزويد فريق العناية بالفيلا بدليل ومعدات آمنة لتنظيف الشاغران والحرير.' },
        },
        {
          label: { uk: 'Потайні підсвітки барів і вітрин (230V / DALI)', en: 'Integrated Cabinet LEDs (230V UAE Spec)', ru: 'Встроенная подсветка шкафов (230V)', ar: 'إضاءة خزائن البار المدمجة بمعيار دبي' },
          value: { uk: 'Узгоджуємо підведення живлення в підлозі чи за консоллю без видимих розеток на стіні.', en: 'Hidden floor/wall junction positioning directly behind sculptural cocktail cabinets cleanly removes exposed cords.', ru: 'Выводим скрытую точку 230V точно за заднюю стенку барных шкафов без свисающих шнуров.', ar: 'وضع مخرج الكهرباء المخفي بدقة خلف خزانة البار لإزالة أي أسلاك ظاهرة.' },
        },
      ],
    },
    applications: {
      heading: {
        uk: 'Простори Armani/Casa у наших резиденціях Дубая',
        en: 'Couture estates & penthouses delivered',
        ru: 'Применение в знаковых резиденциях ОАЭ',
        ar: 'تطبيقات تصاميم Armani/Casa في دبي',
      },
      intro: {
        uk: 'Формуємо атмосферу стриманого люксу у пентхаусах, приватних віллах і представницьких переговорних.',
        en: 'Crafting hushed high-rise sanctuaries and collector formal salons seamlessly.',
        ru: 'Эстетика спокойного вкуса для пентхаусов Downtown Dubai, вилл на Palm Jumeirah и VIP-кабинетов.',
        ar: 'تجهيز شقق البنتهاوس في داون تاون دبي والفلل والمجالس الخاصة بأسلوب الفخامة الهادئة.',
      },
      spaces: [
        {
          title: { uk: 'Вечірні салони й лаунжі з клубним баром', en: 'Formal Reception & Cocktail Salons', ru: 'Гостиные и клубные лаунжи с баром', ar: 'صالات الاستقبال وركن الكوكتيل الفاخر' },
          text: { uk: 'Центральна композиція навколо барного шкафа з мʼяким теплим світлом і шпонованими стінами.', en: 'Monumental lacquer bar chests flanked gracefully by low silk seating and Logo Lamps.', ru: 'Коллекционный шкаф-бар становится сердцем вечерних приёмов на фоне тихого ореха.', ar: 'تتصدر خزانة البار المطلية المشهد المسائي مع إضاءة Logo اللطيفة وأرائك الحرير.' },
        },
        {
          title: { uk: 'Приватні апартаменти та VIP-кабінети', en: 'Executive Study & Collector Library', ru: 'VIP-кабинеты и библиотеки', ar: 'المكاتب التنفيذية والمكتبات الخاصة' },
          text: { uk: 'Стримані меблі в гамі сіро-бежевих та темних металів для конфіденційних зустрічей.', en: 'Tailored saddle-trimmed writing desks and sculptural lounge chairs suited to private briefings.', ru: 'Респектабельные письменные столы в отделке под кожу ската и сдержанное кресло с логотипом.', ar: 'مكاتب عمل بلمسات الجلود والبرونز الداكن مع كراسٍ مريحة للاجتماعات الخاصة.' },
        },
        {
          title: { uk: 'Майстер-спальні із ширмами та текстилем', en: 'Silk-Screened Master Bedroom Suites', ru: 'Мастер-спальни с ширмами и шёлком', ar: 'أجنحة النوم الرئيسية بفواصل الحرير' },
          text: { uk: 'Гармонійний діалог покривал, шпалер, узголівʼїв ліжок та нічних ламп із єдиної міланської палітри.', en: 'Woven room screens, upholstered platforms and bedside luminaires curated harmoniously across one color palette.', ru: 'Цельный текстильный ансамбль кровати, кресел и декоративных ширм в спальне.', ar: 'تكامل أقمشة السرير والفواصل المنسوجة والمصابيح الجانبية في لوحة ألوان ميلانو الموحدة.' },
        },
      ],
    },
    dubaiProcurement: {
      heading: {
        uk: 'Етапи комплектації Armani/Casa в ОАЕ',
        en: 'Milanese curation, freight & placement pipeline',
        ru: 'Этапы работы с Armani/Casa в Дубае',
        ar: 'مسار التوريد والتنفيذ في دبي',
      },
      intro: {
        uk: 'Супроводжуємо вибір ексклюзивних тканин, перевіряємо габарити проносів у хмарочосах та монтуємо білими рукавичками.',
        en: 'Seamless procurement from sample trunk approval through temperature-controlled air freight and art-handler placement.',
        ru: 'От работы с выкрасами шёлка и лака под светом пентхауса до климат-доставки и чистовой расстановки командой монтажа.',
        ar: 'من مراجعة عينات الحرير واللكر تحت إضاءة العقار إلى الشحن الجوي المكيّف والتركيب الدقيق.',
      },
      inclusions: [
        { uk: 'Каталог автентичних зразків шагрені, шпону і шівку', en: 'Live sample box review (lacquer, shagreen & silk)', ru: 'Выбор фактур и лаков по оригинальным сэмплам из Милана', ar: 'فحص عينات الشاغران واللكر والحرير الأصلية بالموقع' },
        { uk: 'Узгодження проносу консолей/барів ліфтами веж', en: 'High-rise tower elevator diagonal clearance check', ru: 'Проверка прохода крупных барных шкафов в лифты башен', ar: 'التأكد من مقاسات مصاعد الأبراج لنقل الخزائن الكبيرة' },
        { uk: 'Авіа/морська доставка і клімат-склад в ОАЕ', en: 'Insured white-glove Italian freight & UAE storage', ru: 'Страхованный фрахт в Дубай и бережное климат-хранение', ar: 'شحن مؤمن وتخزين مبرد مخصص في دبي' },
        { uk: 'Монтаж, наладка світла барів і фінішний догляд', en: 'Art-handler unboxing, bar light tie-in & steaming', ru: 'Сборка, подключение внутренней подсветки и финальная сдача', ar: 'التركيب الاحترافي وتوصيل إنارة البار وتنسيق الغرف' },
      ],
      steps: [
        {
          title: { uk: 'Специфікація меблів та тест взірців у приміщенні', en: 'Curation & Material Sample Review', ru: 'Подбор позиций и проверка фактур на свету', ar: 'انتقاء القطع وفحص العينات' },
          text: { uk: 'Уточнюємо тони greige, латуні й шпонів поруч з існуючим каменем та паркетом на обʼєкті.', en: 'Review couture metallic yarns cleanly alongside fixed marble slabs and timber wall finishes.', ru: 'Прикладываем каталоги тканей и лаков к паркету и мрамору прямо на объекте.', ar: 'مطابقة درجات الجلود والحرير واللكر بجانب الرخام والباركيه المثبت في الموقع.' },
        },
        {
          title: { uk: 'Розміщення індивідуального замовлення в Італії', en: 'Atelier Fabrication in Milan', ru: 'Заказ на производстве в Италии', ar: 'إصدار الطلب في أتيليه ميلانو' },
          text: { uk: 'Фіксуємо специфікацію 230V для барних кабінетів і ламп та контролюємо готовність.', en: 'Confirm 230V/50Hz certification on illuminated furniture pieces before European crating.', ru: 'Контролируем производство и соблюдение стандарта 230V на светильники и подсвеченные бары.', ar: 'متابعة التصنيع والتأكد من توافق كافة القطع المضاءة مع معيار 230V بدبي.' },
        },
        {
          title: { uk: 'Кліматичний імпорт в ОАЕ та складський контроль', en: 'Climate Transit & Arrival Inspection', ru: 'Доставка в Дубай и инспекция на складе', ar: 'الشحن المكيّف والفحص بدبي' },
          text: { uk: 'Оглядаємо глянцеві поверхні при прибутті й тримаємо в захисті до остаточного клінінгу.', en: 'Inspect lacquer panels upon UAE customs clearance cleanly inside conditioned storage bays.', ru: 'Проверяем идеальность лакового глянца после таможни и держим в климат-складе до окончания отделки.', ar: 'فحص سلامة الطلاءات اللامعة عند وصولها وحفظها في بيئة مكيفة لحين اكتمال التنظيف.' },
        },
        {
          title: { uk: 'Арт-розстановка, підключення світла та фінал', en: 'White-Glove Installation & Final Styling', ru: 'Чистовой занос, установка и вынос тары', ar: 'التركيب بالقفازات البيضاء والتسليم' },
          text: { uk: 'Виконуємо монтаж командою в мʼяких рукавичках, вирівнюємо шафи й виносимо все пакування.', en: 'Place cabinets plumb, balance architectural Logo Lamps neatly and leave the residence ready.', ru: 'Устанавливаем барные шкафы по уровню, подключаем подсветку и передаём интерьер владельцу.', ar: 'تثبيت الخزائن بميزان دقيق وتشغيل الإضاءة وتسليم المكان مهيأً للسكن.' },
        },
      ],
    },
    alternativeSlugs: ['fendi-casa', 'minotti', 'molteni-c'],
    relatedServices: ['procurement', 'interior-design', 'turnkey-construction'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { uk: 'Чи є ви офіційним бутіком або дилером Armani/Casa?', en: 'Is The Wall Building an official Armani/Casa showroom or dealer?', ru: 'Вы официальный бутик или дилер Armani/Casa в Дубае?', ar: 'هل The Wall Building بوتيك أو وكيل رسمي لعلامة Armani/Casa؟' },
        a: {
          uk: 'Ні, ми не заявляємо статус офіційного дилера. Ми працюємо як незалежний підрядник із дизайну, будівництва та комплектації під ключ, закуповуючи автентичні предмети під проєкт і виконуючи монтаж в ОАЕ.',
          en: 'No. We do not claim official boutique or dealer status. As an independent full-cycle contractor, we specify authentic pieces to your project schedule, handle logistics and execute white-glove installation.',
          ru: 'Нет. Мы не заявляем статус официального дилера — как независимая строительно-инжиниринговая студия мы подбираем коллекции по проекту, организуем закупку оригинальной мебели, доставку и расстановку под ключ.',
          ar: 'لا ندّعي صفة البوتيك أو الوكيل الرسمي؛ نعمل كمقاول تصميم وبناء وتوريد مستقل نشتري القطع الأصلية وفق مشروعكم ونتولى الشحن والتركيب في دبي.',
        },
      },
      {
        q: { uk: 'Чи можна інтегрувати точкову підсвітку всередину клубних барів без дротів по підлозі?', en: 'Can floor outlets power illuminated Armani/Casa bars cleanly with zero cords visible?', ru: 'Как скрыть провода питания от подсвеченного барного шкафа или консоли?', ar: 'كيف تُخفى أسلاك الكهرباء للبارات والمصابيح القائمة بالصالة؟' },
        a: {
          uk: 'Так, наші інженери ще на етапі підготовки підлог закладають прихований люк (floor box) або низький плінтусний вивід точно в межах плями основи барного шкафа.',
          en: 'Yes — our engineering team positions a flush floor box or concealed baseboard outlet cleanly inside the exact cabinet plinth footprint prior to stone tiling.',
          ru: 'Да. На этапе прокладки электрики в полу мы выводим скрытую точку подключения (лючок или закладную в стене) ровно внутри проекции ножек/цоколя шкафа.',
          ar: 'نعم، يحدد مهندسونا مخرج كهرباء مخفي في الأرضية أو أسفل الجدار تماماً ضمن قاعدة الخزانة قبل تبليط الرخام.',
        },
      },
      {
        q: { uk: 'Як доглядати за багатошаровим лаком та обробкою шагрень в умовах сухого кондиціонування?', en: 'How are glossy lacquer surfaces protected inside climate-controlled Dubai villas?', ru: 'Как лаковая мебель переносит дубайский климат?', ar: 'كيف تحافظ طبقات اللكر والشاغران على جودتها في مناخ دبي المكيّف؟' },
        a: {
          uk: 'Вона чудово служить при постійній комфортній температурі 20–24 °C у приміщенні без різкого нагріву прямим сонцем; ми додатково встановлюємо сонцезахисні штори й видаємо доглядовий набір.',
          en: 'Inside stable 20–24°C AC living environments shielded from raw sun glare by sheer solar blinds, lacquer stability holds cleanly year after year.',
          ru: 'При стабильной комнатной температуре в кондиционируемой вилле и прикрытии шторами от прямого полуденного солнца лак десятилетиями сохраняет глубину глянца.',
          ar: 'تبقى في حالة مثالية لعقود داخل الأجواء المكيفة المستقرة (20–24°C) مع استخدام ستائر نهارية تحجب أشعة الشمس الحارقة.',
        },
      },
    ],
  },
  ...batchUl3a,
  ...batchUl3b,
}

export default brandsMap

// Detailed 4-language editorial data for Sanitaryware published brands (Stage 1: Dornbracht..TOTO; Stage 3: Hansgrohe..CEA)
import batchSn3a from './batches/sn-3a.js'
import batchSn3b from './batches/sn-3b.js'

const brandsMap = {
  dornbracht: {
    id: 'brand-dornbracht',
    slug: 'dornbracht',
    code: '17',
    name: 'Dornbracht',
    aliases: ['Dornbracht', 'Дорнбрахт', 'دورنبرخت'],
    publicationStatus: 'published',
    category: 'sanitaryware',
    categories: ['sanitaryware'],
    founded: '1950',
    country: { uk: 'Німеччина', en: 'Germany', ru: 'Германия', ar: 'ألمانيا' },
    origin: {
      uk: 'Ізерлон (Вестфалія), Німеччина · Засновано в 1950 р.',
      en: 'Iserlohn (South Westphalia), Germany · Founded 1950',
      ru: 'Изерлон, Германия · Основано в 1950 г.',
      ar: 'إيزرلون، ألمانيا · تأسست عام 1950',
    },
    leadTime: {
      uk: '4–10 тижнів (вбудовані xTool-блоки до плитки + фініш PVD)',
      en: '4–10 weeks split rough-in valves & bespoke PVD trims',
      ru: '4–10 недель (скрытые части в стройку + финишное золото PVD)',
      ar: '4–10 أسابيع للتأسيس المخفي المبكر وتشطيبات PVD الخاصة',
    },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: {
      uk: {
        title: 'Сантехніка Dornbracht у Дубаї — змішувачі Tara, MEM, Aquahalo | The Wall Building',
        description: 'Поставка та інженерне встановлення німецької сантехніки Dornbracht у Дубаї: приховані закладні корпуси, душові спа-модулі LifeSpa і фініші PVD під ключ.',
      },
      en: {
        title: 'Dornbracht Architectural Brassware & Spa Fit-Out in Dubai | The Wall Building',
        description: 'Specification, split concealed valve delivery and turnkey installation of Dornbracht Tara, MEM, Vaia and LifeSpa wellness modules in Dubai villas.',
      },
      ru: {
        title: 'Сантехника и смесители Dornbracht в Дубае — Tara, MEM, Aquahalo под ключ',
        description: 'Комплектация вилл в Дубае немецкой сантехникой Dornbracht: опережающая поставка скрытых частей, настройка давления, спа-души и чистовой монтаж.',
      },
      ar: {
        title: 'توريد وتركيب خلاطات وأنظمة سبا Dornbracht الألمانية في دبي | The Wall Building',
        description: 'تحديد الأجسام المدفونة مسبقاً وشحن وتركيب خلاطات Tara وMEM ومراوش LifeSpa الفاخرة من Dornbracht في دبي.',
      },
    },
    heroTitle: {
      uk: 'Dornbracht — німецька архітектура води і домашні SPA в Дубаї',
      en: 'Dornbracht — architectural brassware & water rituals in Dubai',
      ru: 'Dornbracht — немецкие смесители и домашние СПА в Дубае',
      ar: 'Dornbracht — هندسة المياه الفاخرة وتجارب السبا المنزلية في دبي',
    },
    heroText: {
      uk: 'Постачаємо культові серії Tara, MEM, Vaia та душові спа-системи Aquahalo: заздалегідь завозимо вбудовані блоки xTool під гідроізоляцію й монтуємо чистові PVD-елементи після полірування мармуру.',
      en: 'Split delivery guarantees concealed rough-in manifolds arrive smoothly before wet-room tiling, followed by scratch-free PVD installation of Tara, MEM and Vaia trims.',
      ru: 'Поставляем оригинальную сантехнику двумя этапами: сначала скрытые встраиваемые блоки и термостаты в стройку до плитки, затем лицевые панели PVD после финишной отделки.',
      ar: 'توريد على مرحلتين: وصول الأجسام المخفية ومنظمات الضغط قبل التبليط، ثم تركيب التشطيبات المعدنية PVD بعد جلي الرخام.',
    },
    history: {
      heading: {
        uk: 'Пуризм форм і хореографія потоків із 1950 року',
        en: 'Architectural purity & water choreography since 1950',
        ru: 'С 1950 года: эстетика точных линий и ритуалов воды',
        ar: 'منذ عام 1950: نقاء التصميم وطقوس المياه المعمارية',
      },
      lead: {
        uk: 'Заснована в 1950 році Алоїсом Дорнбрахтом у Вестфалії фабрика перетворила сантехнічні прилади на елемент високої архітектури, створивши легендарну серію Tara.',
        en: 'Founded in 1950 by Aloys Dornbracht in Iserlohn, the house transformed utility faucets into architectural sculpture through iconic series designed with Sieger Design.',
        ru: 'Основанная в 1950 году в Изерлоне фабрика первой вывела форму смесителя на уровень архитектурного символа (легендарная серия Tara с крестовидными вентилями).',
        ar: 'منذ تأسيسها عام 1950 على يد ألويس دورنبرخت، ارتقت الشركة بخلاطات الحمام إلى قطع معمارية رفيعة عبر سلسلة Tara الأيقونية بالتعاون مع Sieger Design.',
      },
      body: {
        uk: 'У дубайських віллах стабільний тиск у прихованих термостатах і якісна фільтрація жорсткої міської води напряму впливають на довговічність латунних картриджів та розпилювачів стельових душів. Наш інженерний нагляд контролює установку фільтрів тонкого очищення і баланс тиску холодної (чилерної) та гарячої води.',
        en: 'In Dubai villas, chilled summer roof water lines can cause pressure imbalance across overhead rainfall modules if not pressure-equalized cleanly behind the wall. Our site engineers pair fine sediment filtration and pressure-reducing regulators smoothly with Dornbracht concealed manifolds.',
        ru: 'В дубайских резиденциях летняя вода с крыши охлаждается чиллерами, поэтому важно правильно сбалансировать давление горячей и холодной магистрали перед встроенными термостатами и ливневыми модулями. Мы контролируем опрессовку блоков, фильтр тонной очистки и герметизацию гидроизоляции.',
        ar: 'في فلل دبي، تمر خطوط المياه عبر مبردات الصيف؛ لذا نحرص على موازنة الضغط وتركيب فلاتر الترسيب قبل الأجسام المخفية للحفاظ على دقة المنظمات الحرارية وعمر فوهات الدش.',
      },
    },
    collections: [
      {
        code: '01',
        name: { uk: 'Tara та Vaia (архетип сучасної класики)', en: 'Tara & Vaia Iconic Series', ru: 'Tara и Vaia (иконы архитектурной классики)', ar: 'مجموعتا Tara وVaia الأيقونيتان' },
        focus: { uk: 'Стрункий С-подібний вилив і тонкі хрестоподібні рукоятки', en: 'Signature balanced geometry by Sieger Design', ru: 'Фирменные вентили в матовом золоте, шампанском и платине', ar: 'انحناءة أنيقة ومقابض متقاطعة أو ذراعية' },
        description: {
          uk: 'Найвпізнаваніший архітектурний змішувач у світі — ідеальне поєднання лаконічної геометрії з мармуровими консолями.',
          en: 'Archetypal spout geometry paired with cross handles or fine levers for timeless Palm Jumeirah master suites.',
          ru: 'Эталонный силуэт высокого и настенного излива в матовых и гальванических отделках Brushed Champagne и Dark Platinum.',
          ar: 'التصميم الأكثر شهرة عالمياً للمغاسل الرخامية بتشطيبات البرونز والذهب الممشط والبلاتين الداكن.',
        },
      },
      {
        code: '02',
        name: { uk: 'MEM та Meta (чистий архітектурний мінімалізм)', en: 'MEM, Meta & CL.1 Architectural Lines', ru: 'MEM, Meta и CL.1 (чистая геометрия)', ar: 'خطوط MEM وMeta وCL.1 المعمارية' },
        focus: { uk: 'Плоский водоспадний потік без аераторних шумів', en: 'Minimal laminar waterfall flow integrated cleanly into stone', ru: 'Ламинарный спокойный поток и плоский утопленный монтаж', ar: 'تدفق مائي مستوٍ وهادئ يندمج داخل الجدار' },
        description: {
          uk: 'Максимально редукціоністські форми без зайвих фланців, де потік води мʼяко сходить із широкого плоского виливу.',
          en: 'Flangeless wall-mounted spouts channeling calm water streams effortlessly across sculpted stone bowls.',
          ru: 'Плоский настенный излив и тонкие цилиндры без громоздких декоративных шайб для минималистичных интерьеров.',
          ar: 'فوهات جدارية خالية من الحلقات الواسعة تسكب المياه بهدوء فوق الأحواض الحجرية المنحوتة.',
        },
      },
      {
        code: '03',
        name: { uk: 'Aquahalo, Sensory Sky та LifeSpa (приватне SPA)', en: 'Aquahalo, Sensory Sky & LifeSpa Wellness', ru: 'Aquahalo, Sensory Sky и LifeSpa (домашние СПА)', ar: 'أنظمة Aquahalo وSensory Sky للسبا المنزلي' },
        focus: { uk: 'Атмосферне освітлення, пара, туман і контрастні сценарії', en: 'Overhead wellness canopies, steam modes & Affusion spouts', ru: 'Сценарные ливневые панели, каскады и контрастный душ', ar: 'مظلات الاستحمام العلاجية بالبخار والإضاءة والمؤثرات' },
        description: {
          uk: 'Елітні душові комплекси для вілл зі зміною режимів дощу, туману, колірної терапії та горизонтального масажу.',
          en: 'Ceiling wellness canopies choreographing warm tropical rain, cooling mist and gentle vertical Kneipp therapies at home.',
          ru: 'Домашние велнес-системы с программируемыми контрастными циклами воды и встроенным светодиодным ореолом.',
          ar: 'مظلات استحمام سقفية متكاملة تحاكي الأمطار الاستوائية والضباب والعلاج المائي التفاعلي بالفيلا.',
        },
      },
    ],
    materialsAndTech: {
      heading: {
        uk: 'Гальванічні покриття PVD та інженерія прихованих блоків',
        en: 'Brushed brass/platinum finishes & concealed precision',
        ru: 'Технологии покрытий и монтаж встраиваемых корпусов',
        ar: 'تشطيبات PVD المقاومة وتأسيس الأجسام المدفونة',
      },
      intro: {
        uk: 'Точна глубина монтажу вбудованого тіла визначає чистоту прилягання декоративних розеток до товстого мармуру 20 мм.',
        en: 'Depth tolerances of recessed brass manifolds must match 20 mm honed stone cladding slabs accurately.',
        ru: 'Глубина укладки скрытых корпусов обязана учитывать точную толщину слэба мрамора (20–30 мм) и клея S2.',
        ar: 'يتطلب عمق التثبيت الجداري للأجسام المدفونة مراعاة سماكة ألواح الرخام الطبيعي (20-30 ملم) وطبقات الغراء بدقة.',
      },
      specs: [
        {
          label: { uk: 'Швидка двохетапна поставка Rough-In', en: 'Two-Phase Rough-In Supply', ru: 'Ранняя поставка скрытых частей', ar: 'توريد الأجسام المدفونة على مرحلتين' },
          value: { uk: 'Привозимо приховані коробки авіапоштою першими, поки мармурові слэби ще ріжуться на фабриці.', en: 'Rough-in brass bodies air-freight immediately for pre-tiling MEP works ahead of finished trims.', ru: 'Закладные тела едут авиадоставкой первыми к черновым сантехработам, исключая простой стройки.', ar: 'شحن الأجسام النحاسية المدفونة جواً أولاً لعدم تأخير أعمال السباكة والتبليط بالموقع.' },
        },
        {
          label: { uk: 'Гальваніка та PVD (Brushed Dark Platinum / Gold)', en: 'PVD Surface Longevity', ru: 'Износостойкие покрытия (Champagne / Dark Platinum)', ar: 'متانة الألوان (الذهب والبلاتين والبرونز)' },
          value: { uk: 'Стійкі до жорсткої води й солей у прибережному кліматі ОАЕ при дбайливому догляді без абразивів.', en: 'Hard PVD coatings resist surface pitting and coastal moisture while preserving uniform brushed grain.', ru: 'Немецкие гальванические слои стойко переносят минерализованную воду Дубая без окисления.', ar: 'طلاءات عالية الصلابة تقاوم أملاح المياه ورطوبة المناطق الساحلية مع ثبات الملمس.' },
        },
        {
          label: { uk: 'Гідравлічний баланс і опресування', en: 'Hydrostatic Testing Protocol', ru: 'Опрессовка под рабочим давлением', ar: 'فحص الضغط الهيدروليكي والعزل' },
          value: { uk: 'Перевіряємо герметичність під тиском та калібруємо зворотні клапани до закриття стіни плиткою.', en: 'Run 48-hour pressure integrity checks across manifold ports right before wall waterproofing cures.', ru: 'Тестируем все соединения в стене манометром 48 часов до облицовки слэбами.', ar: 'اختبار كافة الوصلات بضغط مائي لمدة 48 ساعة قبل تركيب ألواح الرخام والعزل.' },
        },
        {
          label: { uk: 'Ламінарні струмені без бризок', en: 'Laminar Anti-Splash Engineering', ru: 'Безаэраторная мягкая подача воды', ar: 'تدفق انسيابي بلا رذاذ متناثر' },
          value: { uk: 'Точний розрахунок відстані від виливу до дна камʼяної раковини виключає розбризкування води на стіл.', en: 'Verify spout projection geometry relative to sculpted stone bowl rims cleanly in CAD.', ru: 'Увязываем вылет настенного носика со схемой чаши умывальника, чтобы капли не летели на столешницу.', ar: 'مطابقة بروز الصنبور الجداري مع عمق الحوض الحجري لمنع تناثر المياه على السطح.' },
        },
      ],
    },
    applications: {
      heading: {
        uk: 'Ванні кімнати й SPA-простори в наших обʼєктах',
        en: 'Master baths & home wellness suites delivered',
        ru: 'Сценарии применения в дубайских резиденциях',
        ar: 'تطبيقات الحمامات الفاخرة والسبا في دبي',
      },
      intro: {
        uk: 'Перетворюємо головний санвузол вілли на тихий домашній SPA-комплекс із продуманою водною архітектурою.',
        en: 'Transforming villa master bathrooms into restorative private water architecture suites.',
        ru: 'Создаём приватные оздоровительные санузлы с настенной подачей воды, душевыми модулями и хаммамами.',
        ar: 'تحويل الحمام الرئيسي بالفيلا إلى منتجع سبا منزلي هادئ بتكامل معماري وتدفق مائي مريح.',
      },
      spaces: [
        {
          title: { uk: 'Головні майстер-ванни з подвійними консолями', en: 'Double-Basin Master Stone Suites', ru: 'Мастер-ванные на две зоны умывальника', ar: 'أجنحة الحمام الرئيسي بمغسلتين' },
          text: { uk: 'Симетричні настінні блоки Tara або Vaia виходять із суцільного мармуру без видимих монтажних пластин.', en: 'Twin concealed wall faucets emerge crisply from monolithic bookmatched travertine slabs.', ru: 'Парные смесители вырастают прямо из цельного слэба мрамора с симметричной розводкой.', ar: 'خلاطان متماثلان يخرجان بنعومة من قلب لوح الرخام الطبيعي المتطابق العروق.' },
        },
        {
          title: { uk: 'Стельові велнес-душі у зоні хамаму і сауни', en: 'Private Hamam & Wellness Showers', ru: 'Душевые зоны SPA, сауны и хаммамы', ar: 'مناطق الدش العلاجي والحمام المغربي' },
          text: { uk: 'Програмне перемикання сценаріїв освітлення та подачі води однією панеллю біля входу.', en: 'Digital Smart Tools buttons switch soothing tropical rain and invigorating cold deluge cleanly.', ru: 'Сенсорные модули переключают тропический ливень, боковой массаж и обливание одним касанием.', ar: 'أزرار رقمية أنيقة للتحكم الفوري في المطر الاستوائي والشلال الجانبي وتبديل الحرارة.' },
        },
        {
          title: { uk: 'Гостьові санвузли «wow»-формату', en: 'Architectural Guest Powder Rooms', ru: 'Гостевые санузлы со скульптурной чашей', ar: 'حمامات الضيوف بتصاميم نحتية بارزة' },
          text: { uk: 'Витончений витончений кран із плавним потоком стає головним акцентом на фоні фактурної стіни.', en: 'Standalone cylindrical or bridge spouts frame backlit onyx powder sinks memorably.', ru: 'Акцентные краны цвета матового золота работают как ювелирные украшения гостевой зоны.', ar: 'خلاطات ذهبية أو برونزية تبرز فوق مغاسل الأونيكس المضيئة كقطع مجوهرات معمارية.' },
        },
      ],
    },
    dubaiProcurement: {
      heading: {
        uk: 'Етапи комплектації Dornbracht у Дубаї',
        en: 'Two-stage UAE rough-in & trim delivery',
        ru: 'Этапы работы с Dornbracht в Дубае',
        ar: 'مراحل التوريد والتأسيس والتركيب في دبي',
      },
      intro: {
        uk: 'Синхронізуємо прибуття прихованих закладних корпусів із чорновою сантехнікою та дбайливе фінішне встановлення на готовий мармур.',
        en: 'Preventing tiling delays via air-dispatched concealed rough-in manifolds ahead of stone cladding.',
        ru: 'Увязываем техническую схему стен, доставляем скрытые блоки первой очередью и устанавливаем лицевую коллекцию после укладки камня.',
        ar: 'ضمان عدم تعطل أعمال السيراميك والرخام عبر توريد القطع المدفونة جواً أولاً ثم التركيب النهائي بعد التبليط.',
      },
      inclusions: [
        { uk: 'Інженерна карта глибини стін під блоки xTool', en: 'Wall depth calibration for recessed manifolds', ru: 'Чертёж глубины закладки и осей выводов', ar: 'رسم هندسي لضبط عمق المحابس المدفونة' },
        { uk: 'Першочергова авіадоставка прихованих корпусів', en: 'Priority air dispatch of rough-in bodies', ru: 'Быстрая поставка скрытых частей в стройку до плитки', ar: 'شحن جوي عاجل للأجسام المخفية لمرحلة التأسيس' },
        { uk: 'Балансування тиску, опресування й гідроізоляція', en: 'Site pressure equalization & seal checks', ru: 'Установка фильтров и опрессовка системы до облицовки', ar: 'موازنة ضغط المياه والفلاتر وفحص التسريب' },
        { uk: 'Ювелірний фінішний монтаж по алмазним вирізам у мармурі', en: 'Diamond-core marble fitting & flow calibration', ru: 'Чистовой монтаж PVD-деталей на алмазные отверстия в камне', ar: 'تركيب الواجهات النهائية PVD بدقة فوق ثقوب الرخام' },
      ],
      steps: [
        {
          title: { uk: 'Звірка сантехнічної схеми та точок', en: 'Plumbing Elevation & Spout Audit', ru: 'Аудит сантехники и привязка изливов', ar: 'تدقيق مخططات السباكة وارتفاع الخلاطات' },
          text: { uk: 'Фіксуємо точну висоту виливу відносно висоти раковини й товщини накладного каменю.', en: 'Lock faucet projection relative to basin wall thickness before wall channeling starts.', ru: 'Выверяем расстояние до борта чаши и толщину пирога камня до штробления стен.', ar: 'ضبط ارتفاع وبروز الخلاط مع ارتفاع الحوض وسماكة الرخام قبل التكسير والتمديد.' },
        },
        {
          title: { uk: 'Авіапостачання прихованих корпусів на обʼєкт', en: 'Early Rough-In Delivery & Site Fit', ru: 'Поставка скрытых частей на стройку', ar: 'وصول الأجسام المدفونة وتثبيتها' },
          text: { uk: 'Монтуємо закладні врівень із урахуванням товщини майбутнього каменю й робимо опресування 48 годин.', en: 'Position brass boxes plumb within specified min/max tolerances and pressure-test before tiling.', ru: 'Устанавливаем скрытые механизмы по лазеру и испытываем под давлением.', ar: 'تثبيت الأجسام النحاسية بميزان الليزر واختبارها بالضغط الهيدروليكي قبل التبليط.' },
        },
        {
          title: { uk: 'Алмазне буріння та гідроізоляція отворів у камені', en: 'Diamond Stone Drilling & Collar Seals', ru: 'Герметизация примыканий и резка камня', ar: 'العزل المائي وقص الرخام بالليزر' },
          text: { uk: 'Акуратно виводимо ідеальні отвори в мармурі й ущільнюємо стики від затікання води в стіну.', en: 'Bore crisp stone apertures and fit waterproof sealing sleeves smoothly behind escutcheon trims.', ru: 'Делаем точные отверстия коронкой без сколов и закрываем стык водонепроницаемой манжетой.', ar: 'تثقيب الرخام بدون تشققات وتركيب حشوات عزل مائية خلف الواجهات لمنع التسرب للجدار.' },
        },
        {
          title: { uk: 'Встановлення лицьових деталей і тестування потоків', en: 'Finish Trim Fitting & Thermostat Calibration', ru: 'Установка финишных панелей и настройка температуры', ar: 'تركيب اللمسات النهائية ومعايرة الحرارة' },
          text: { uk: 'Монтуємо декоративні елементи, перевіряємо термостати й здаємо санвузол замовнику.', en: 'Install delicate brushed trims smoothly using non-marring tools and calibrate 38°C stops.', ru: 'Монтируем чистовые накладки, проверяем ограничение 38 °C и передаём объект.', ar: 'تركيب القطع الخارجية بأدوات مبطنة دون خدش ومعايرة منظم الحرارة والأمان عند 38 درجة.' },
        },
      ],
    },
    alternativeSlugs: ['gessi', 'axor', 'toto'],
    relatedServices: ['procurement', 'engineering-systems', 'turnkey-construction'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { uk: 'Чи є ви офіційним дилером Dornbracht в ОАЕ?', en: 'Is The Wall Building an official Dornbracht dealer?', ru: 'Вы официальный дилер Dornbracht в Дубае?', ar: 'هل The Wall Building وكيل رسمي لعلامة Dornbracht؟' },
        a: {
          uk: 'Ні, ми не заявляємо статус офіційного дилера. Як незалежна будівельно-інжинірингова студія повного циклу ми комплектуємо обʼєкти оригінальною продукцією за специфікацією замовника та професійно монтуємо в ОАЕ.',
          en: 'No. We operate independently as a full-cycle construction, MEP engineering and procurement firm without claiming official dealer status—managing technical coordination, genuine sourcing and installation cleanly.',
          ru: 'Нет. Мы не заявляем статус официального дилера — работаем как независимая компания строительства и комплектации, обеспечивая подбор оригинальной сантехники, логистику скрытых частей и монтаж под ключ.',
          ar: 'لا ندّعي صفة الوكيل الرسمي؛ نعمل كشركة هندسية وبناء وتوريد مستقلة تتولى المخططات والشراء المباشر للمنتجات الأصلية والشحن والتركيب في دبي.',
        },
      },
      {
        q: { uk: 'Чи обовʼязково замовляти приховані частини до початку облицювання мармуром?', en: 'Do concealed Dornbracht rough-in bodies have to arrive before marble cladding?', ru: 'Нужно ли закупать скрытые корпуса до облицовки санузлов камнем?', ar: 'هل يجب توفير الأجسام المدفونة قبل تركيب رخام الحمام؟' },
        a: {
          uk: 'Так, це критичний етап. Закладні корпуси монтуються у чорнові стіни та перевіряються під тиском ДО гідроізоляції і поклейки слэбів; ми завжди ділимо замовлення на дві поставки, щоб ремонт не стояв.',
          en: 'Yes — concealed brass manifolds install inside wet walls and pass pressure tests before waterproofing cures. We dispatch rough-in valves early by air so marble cladding stays on schedule.',
          ru: 'Обязательно. Скрытые корпуса вмуровываются и опрессовываются до гидроизоляции и монтажа камня; поэтому мы заранее отправляем их на объект отдельной партией.',
          ar: 'نعم، هذا شرط أساسي؛ تُثبت الأجسام المدفونة وتُختبر بالضغط قبل العزل وتبليط الرخام، ولذلك نشحنها مبكراً في الدفعة الأولى.',
        },
      },
      {
        q: { uk: 'Чи захищені покриття PVD (золото/платина) від мінерального нальоту води в Дубаї?', en: 'How do brushed brass and Dark Platinum PVD trims handle UAE water minerals?', ru: 'Устойчивы ли матовые покрытия к жёсткой воде и влажности Дубая?', ar: 'هل تتحمل تشطيبات الذهب الممشط والبلاتين مياه دبي ورطوبتها؟' },
        a: {
          uk: 'Так, заводські гальванічні та PVD-покриття надзвичайно стійкі, а в нашому інженерному проєкті ми додатково закладаємо центральне помʼякшення й очищення води на вході в будинок.',
          en: 'Genuine PVD coatings resist mineral etching well, and we reinforce longevity by pairing central water softening/filtration across your villa plumbing entry.',
          ru: 'Да. Прочные покрытия устойчивы к коррозии, а для идеального вида без разводов мы также ставим магистральную водоподготовку и фильтры тонкой очистки на весь дом.',
          ar: 'نعم، طلاءات المصنع مقاومة للتآكل والأملاح، كما نضيف في مشاريعنا أنظمة تنقية وتليين مياه مركزية تحفظ لمعان الخلاطات طويلاً.',
        },
      },
    ],
  },

  axor: {
    id: 'brand-axor',
    slug: 'axor',
    code: '18',
    name: 'AXOR',
    aliases: ['AXOR', 'Аксор', 'أكسور'],
    publicationStatus: 'published',
    category: 'sanitaryware',
    categories: ['sanitaryware'],
    founded: '1993',
    country: { uk: 'Німеччина', en: 'Germany', ru: 'Германия', ar: 'ألمانيا' },
    origin: {
      uk: 'Шильтах (Шварцвальд), Німеччина · Засновано в 1993 р.',
      en: 'Schiltach (Black Forest), Germany · Launched 1993',
      ru: 'Шильтах (Шварцвальд), Германия · Основано в 1993 г.',
      ar: 'شيلتاخ (الغابة السوداء)، ألمانيا · تأسست عام 1993',
    },
    leadTime: {
      uk: '4–9 тижнів (у т.ч. кастомні PVD-покриття AXOR FinishPlus)',
      en: '4–9 weeks including bespoke FinishPlus PVD tones',
      ru: '4–9 недель (включая индивидуальное PVD-покрытие FinishPlus)',
      ar: '4–9 أسابيع متضمنة تشطيبات FinishPlus PVD المخصصة',
    },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: {
      uk: {
        title: 'Дизайнерська сантехніка AXOR у Дубаї — Citterio, Starck, AXOR One, Edge | The Wall Building',
        description: 'Поставка та інженерний монтаж колекцій AXOR (Антоніо Чіттеріо, Філіп Старк, Barber Osgerby) з базою iBox universal і PVD-покриттям у Дубаї.',
      },
      en: {
        title: 'AXOR Designer Brassware & FinishPlus in Dubai | The Wall Building',
        description: 'Architectural specification, iBox universal installation and FinishPlus PVD delivery of AXOR Citterio, Starck, Edge and AXOR One collections across Dubai estates.',
      },
      ru: {
        title: 'Сантехника AXOR в Дубае — Citterio, Starck, Edge, AXOR One под ключ',
        description: 'Подбор, закладка универсальных блоков iBox, поставка кастомных цветов PVD FinishPlus и монтаж коллекции AXOR для вилл в Дубае.',
      },
      ar: {
        title: 'توريد وتركيب خلاطات AXOR الألمانية الفاخرة في دبي (Citterio وStarck وAXOR One)',
        description: 'تحديد وتأسيس قواعد iBox وشحن وتركيب مجموعات AXOR الفاخرة وتشطيبات FinishPlus المعدنية المخصصة لفلل دبي.',
      },
    },
    heroTitle: {
      uk: 'AXOR — авангардна сантехніка світових дизайнерів і PVD-колекції в Дубаї',
      en: 'AXOR — bespoke designer bathroom icons & FinishPlus in Dubai',
      ru: 'AXOR — дизайнерские коллекции сантехники и PVD-отделки в Дубае',
      ar: 'AXOR — خلاطات المصممين العالميين وتشطيبات FinishPlus في دبي',
    },
    heroText: {
      uk: 'Проєктуємо інсталяцію баз iBox universal на етапі чорнових робіт і привозимо індивідуальні PVD-кольори (Brushed Bronze, Red Gold, Black Chrome) серій Citterio, Starck, Edge та AXOR One.',
      en: 'From unified iBox universal rough-in valves during rough plumbing to bespoke diamond-cut AXOR Edge and Citterio PVD finishes after tiling—managed seamlessly in Dubai.',
      ru: 'Закладываем унифицированные скрытые базы iBox 2 на черновой стройке и комплектуем ванные комнаты редкими цветами FinishPlus (Brushed Brass, Bronze, Black Chrome) с установкой под ключ.',
      ar: 'نؤسس وحدات iBox العالمية في مرحلة السباكة التأسيسية ونورد ألوان FinishPlus الفاخرة لمجموعات Citterio وEdge وAXOR One مع التركيب الكامل.',
    },
    history: {
      heading: {
        uk: 'Творча лабораторія води Шварцвальда з 1993 року',
        en: 'Black Forest engineering meets global architects since 1993',
        ru: 'С 1993 года: коллаборации с Читтерио, Старком и Уркиолой',
        ar: 'منذ عام 1993: هندسة الغابة السوداء وتعاون أبرز المصممين',
      },
      lead: {
        uk: 'Заснований у 1993 році як авангардний дизайнерський бренд групи Hansgrohe SE, AXOR обʼєднав шварцвальдську гідроінженерію з авторськими лінійками Філіпа Старка, Антоніо Чіттеріо та Barber Osgerby.',
        en: 'Launched in 1993 as the avant-garde luxury label of Hansgrohe SE, AXOR pairs Black Forest hydraulic precision with bespoke forms crafted alongside Philippe Starck, Antonio Citterio and Barber Osgerby.',
        ru: 'Выделенный в 1993 году в премиальный дизайнерский бренд концерна Hansgrohe SE, AXOR соединил немецкую механику блоков iBox с почерком лучших мировых архитекторов.',
        ar: 'انطلقت AXOR عام 1993 كعلامة التصميم الفاخر لمجموعة Hansgrohe SE، جامعةً دقة الهندسة الألمانية بتوقيع فيليب ستارك وأنطونيو شيتيريو وبابر أوسجيربي.',
      },
      body: {
        uk: 'Головна технічна зручність AXOR для проєктів у Дубаї — уніфікована вбудована база iBox universal: будівельники встановлюють надійні приховані корпуси одночасно з розводкою труб, а фінішні кольори чи колекцію (навіть AXOR MyEdition зі вставками шкіри, горіха чи мармуру) можна остаточно затвердити під відтінок обраного каменю.',
        en: 'A practical advantage across large Dubai multi-bathroom builds is AXOR’s universal iBox rough-in core: site plumbers pressure-test uniform concealed valves while designers refine final PVD tones (from Brushed Brass to Black Chrome) or custom AXOR MyEdition marble/wood plate inlays alongside stone selection.',
        ru: 'Главный инженерный козырь AXOR в масштабной стройке — универсальная база iBox: она ставится в стены сразу на всех этажах, а выбор конкретной серии (Citterio, Starck или AXOR MyEdition со вставками из мрамора) и оттенка FinishPlus гибко подгоняется под фактический тон слэбов.',
        ar: 'الميزة الهندسية الكبيرة لـ AXOR هي قاعدة التأسيس الموحدة iBox، حيث تُركب وتُختبر في الجدران مبكراً بينما يتم تنسيق السلسلة ولون PVD الدقيق (البرونز أو النحاس الممشط أو الكروم الأسود) مع ألواح الرخام المختارة لاحقاً.',
      },
    },
    collections: [
      {
        code: '01',
        name: { uk: 'AXOR Citterio / Citterio E / Citterio C', en: 'AXOR Citterio Collection (Antonio Citterio)', ru: 'AXOR Citterio (неоклассика и строгий силуэт)', ar: 'مجموعة AXOR Citterio (أنطونيو شيتيريو)' },
        focus: { uk: 'Плоскі грановані ручки та італійський баланс пропорцій', en: 'Crisp bevels, slender proportions & timeless architectural luxury', ru: 'Чёткие фаски и баланс классики с минимализмом', ar: 'حواف مسطحة وتوازن فخم بين الكلاسيكية والحداثة' },
        description: {
          uk: 'Елегантні змішувачі з чіткими гранями та площинами, що виразно грають світлом у мармурових ванних кімнатах.',
          en: 'Precision chamfered spouts and slim lever ergonomics favored across high-end Italian-inspired residences.',
          ru: 'Самая востребованная коллекция бренда для элитных резиденций в тёплом мраморе и натуральном шпоне.',
          ar: 'خلاطات بشطفات دقيقة وأسطح تعكس الإضاءة بفخامة، وتعد الأكثر طلباً للفلل ذات الطابع الإيطالي.',
        },
      },
      {
        code: '02',
        name: { uk: 'AXOR One & AXOR Starck (монолітна редукція)', en: 'AXOR One & AXOR Starck Collections', ru: 'AXOR One и AXOR Starck', ar: 'مجموعتا AXOR One وAXOR Starck' },
        focus: { uk: 'Кнопкове механічне керування Select і плавні циліндри', en: 'Monolithic all-in-one Select thermostats & organic spouts', ru: 'Плавный минимализм и кнопочные термостаты Select', ar: 'ثرموستات Select الأحادي وتصاميم ناعمة وانسيابية' },
        description: {
          uk: 'Зниження візуального шуму в душі: тонкі термостати AXOR One керують лійками легким натисканням кнопки з точним налаштуванням напору.',
          en: 'Slim flat Select thermostatic modules managing multiple shower heads effortlessly by tactile mechanical push-dials.',
          ru: 'Кнопочные панели управления душем AXOR One и культовые органические изливы Филиппа Старка.',
          ar: 'لوحات تحكم ميكانيكية مسطحة لإدارة مخارج الدش بالضغط مع فوهات فيليب ستارك الانسيابية.',
        },
      },
      {
        code: '03',
        name: { uk: 'AXOR Edge & MyEdition (індивідуалізація люкс)', en: 'AXOR Edge & AXOR MyEdition Bespoke Plates', ru: 'AXOR Edge и MyEdition (алмазная огранка и вставки)', ar: 'مجموعتا AXOR Edge وMyEdition المخصصتان' },
        focus: { uk: 'Алмазне фрезерування латуні та планки з мармуру/шкіри', en: 'Asymmetrical diamond-cut cubes & custom marble/wood inlays', ru: 'Асимметрия с алмазной гравировкой и плашки из камня/кожи', ar: 'قطع ألماسي في النحاس وألواح مخصصة من الرخام أو الجلد' },
        description: {
          uk: 'Для знакових обʼєктів: ювелірне алмазне гранування ручок (3D текстура) та персоналізація пластин поверхні під інтерʼєр.',
          en: 'Ultramodern diamond-milled metallic facets and interchangeable plate-top surfaces crafted for flagship master suites.',
          ru: 'Статусные коллекции для гостевых и мастер-зон с кастомной гравировкой и редкими вставками.',
          ar: 'تحف معدنية بقطع ألماسي فائق الدقة وخيارات ألواح علوية مخصصة لأهم أجنحة الفيلا.',
        },
      },
    ],
    materialsAndTech: {
      heading: {
        uk: 'PVD-палітра FinishPlus і технологія Select / EcoSmart',
        en: 'PVD FinishPlus & Hydraulic Precision Engineering',
        ru: 'Покрытия PVD FinishPlus и универсальные узлы iBox',
        ar: 'تشطيبات FinishPlus PVD وتقنية iBox الموحدة',
      },
      intro: {
        uk: 'Заводські PVD-покриття у вакуумній камері мають твердість вище традиційного хрому і легко витримують інтенсивну експлуатацію.',
        en: 'Vacuum-deposited FinishPlus PVD surfaces outperform standard plating in abrasion resistance across coastal climates.',
        ru: 'Вакуумное PVD-напыление в 15 фирменных цветах сочетается с прочным механическим управлением Select без уязвимой электроники.',
        ar: 'تمنح عملية الترسيب البخاري PVD صلابة استثنائية للألوان الـ15 تقاوم الخدوش والكلس دون أي أجزاء إلكترونية حساسة.',
      },
      specs: [
        {
          label: { uk: 'Програма FinishPlus (15+ ексклюзивних тонів)', en: 'Bespoke FinishPlus PVD Tones', ru: 'Палитра PVD FinishPlus', ar: 'ألوان FinishPlus PVD الحصرية' },
          value: { uk: 'Brushed Brass, Polished Gold-Optic, Brushed Black Chrome, Dark Bronze із єдиною колірною партією.', en: 'Brushed Brass, Bronze, Red Gold & Black Chrome batched uniformly across faucets, valves and drain plates.', ru: 'Комплектуем смесители, полотенцесушители, кнопки и донные клапаны из одной цветовой партии.', ar: 'توريد الخلاطات والمحابس وأغطية الصرف والإكسسوارات بدرجة لونية مطابقة من نفس الدفعة.' },
        },
        {
          label: { uk: 'Уніфіковане тіло iBox universal 2', en: 'Universal Concealed iBox Core', ru: 'Унифицированная база iBox', ar: 'القاعدة المخفية الموحدة iBox' },
          value: { uk: 'Гарантована вібро- і гідроізоляція в стіні та можливість замінити дизайн через роки без розбивання мармуру.', en: 'Vibration-damped sound insulation collar and multi-seal ring protect drywall framing against leaks permanently.', ru: 'Звукоизоляционный корпус и герметичная манжета исключают передачу гула воды по стене и протечки за плитку.', ar: 'عزل صوتي لاهتزاز المياه وحماية محكمة ضد التسرب خلف الرخام طوال العمر التشغيلي.' },
        },
        {
          label: { uk: 'Стійкі до нальоту форсунки QuickClean', en: 'Anti-Scale QuickClean Nozzles', ru: 'Защита форсунок от накипи QuickClean', ar: 'فوهات QuickClean المقاومة للتكلس' },
          value: { uk: 'Еластичний силікон дозволяє зняти солі жорсткої дубайської води одним дотиком пальця.', en: 'Flexible silicone spray channels clear desert mineral calcium deposits effortlessly by fingertip rub.', ru: 'Соли жёсткой воды легко счищаются одним движением пальца без агрессивной химии.', ar: 'فوهات سيليكون مرنة تسمح بإزالة الرواسب الكلسية بمسحة يد بسيطة دون مواد كيماوية قوية.' },
        },
        {
          label: { uk: 'Термостатична безпека на охолодженій воді ОАЕ', en: 'GCC Chilled-Line Thermostat Match', ru: 'Работа термостатов в системе с чиллером', ar: 'توافق الثرموستات مع مياه التبريد الصيفية' },
          value: { uk: 'Чіткий відсічний клапан виключає перетік гарячої й охолодженої води у високовольтних чилерних контурах.', en: 'Check-valves cleanly isolate chilled summer rooftop loops from hot return pipes without pressure cross-bleed.', ru: 'Встроенные обратные клапаны не допускают подмеса воды между контурами разного давления на вилле.', ar: 'صمامات عدم رجوع دقيقة تمنع اختلاط المياه الباردة المبردة بالمياه الساخنة في شبكة الفيلا.' },
        },
      ],
    },
    applications: {
      heading: {
        uk: 'Використання AXOR у житлових проєктах Дубая',
        en: 'Signature bathroom zones delivered',
        ru: 'Применение коллекций AXOR в интерьерах',
        ar: 'تطبيقات تصاميم AXOR في الحمامات الفاخرة',
      },
      intro: {
        uk: 'Поєднуємо авторську сантехніку зі скульптурними умивальниками й нашими рішеннями з натурального травертину та оніксу.',
        en: 'Coordinating sculpted designer fittings harmoniously with bespoke carved stone vanities and shower recesses.',
        ru: 'Создаём целостную архитектуру воды в мастер-ваннах, гостевых санузлах и уличных душах у бассейна.',
        ar: 'تناغم متكامل بين خلاطات المصممين والأحواض الحجرية المنحوتة ومناطق الاستحمام في الفيلا.',
      },
      spaces: [
        {
          title: { uk: 'Авторські душові зони із серією AXOR One', en: 'Minimalist Walk-In Showers (AXOR One)', ru: 'Душевые зоны с термостатами Select', ar: 'حجرات الدش المفتوحة بتحكم AXOR One' },
          text: { uk: 'Витончені плоскі консолі перемикають ручний душ, ливну лійку в стелі і водоспад без зайвих важелів.', en: 'Single monolithic panel manages rain disc, hand wand and thermostatic temperature safely.', ru: 'Плоская минималистичная консоль избавляет душевую кабину от нагромождения рычагов.', ar: 'وحدة مسطحة أنيقة تجمع بين التحكم بالحرارة ومخارج المطر والدش اليدوي بلا تعقيد.' },
        },
        {
          title: { uk: 'Ексклюзивні гостьові санвузли з Edge / MyEdition', en: 'Bespoke Luxury Powder Rooms', ru: 'Гостевые санузлы класса люкс', ar: 'حمامات الضيوف بتصاميم Edge وMyEdition' },
          text: { uk: 'Вставки з натурального мармуру чи чорного скла на самому змішувачі AXOR MyEdition продовжують стільницю.', en: 'Match the MyEdition tap top plate directly in custom marble offcuts from the vanity slab.', ru: 'Вставка на смесителе вырезается в цвет каменной столешницы, создавая ювелирный акцент.', ar: 'لوحة سطحية على الخلاط يمكن تنسيقها مع الرخام نفسه المستخدم في المغسلة.' },
        },
        {
          title: { uk: 'Високоякісна стилізація у темній або золотій гамі', en: 'Unified Metallic Themes Across Villas', ru: 'Единая металлическая тема всей виллы', ar: 'وحدة الألوان المعدنية بكامل الفيلا' },
          text: { uk: 'Поєднуємо відтінки Brushed Black Chrome або Brushed Brass з аксесуарами, трапами й профілями скла.', en: 'Synchronize brushed brass trims across faucets, shower glass profiles, linear drains and robe hooks.', ru: 'Согласуем тон PVD смесителей с профилями душевых перегородок и душевыми трапами.', ar: 'مطابقة لون خلاطات PVD مع بروفايلات الزجاج ومصارف المياه وإكسسوارات الحمام.' },
        },
      ],
    },
    dubaiProcurement: {
      heading: {
        uk: 'Постачання та встановлення AXOR у Дубаї',
        en: 'Two-phase sourcing, iBox fitment & commissioning',
        ru: 'Этапы комплектации и монтажа AXOR',
        ar: 'مسار التوريد والتأسيس والتركيب في دبي',
      },
      intro: {
        uk: 'Від ранньої поставки блоків iBox у стіни до підбору комплектної PVD-партії аксесуарів, змішувачів та душових систем.',
        en: 'Staged rough-in valve supply followed by batch-matched FinishPlus delivery and pressure-calibrated finish fitting.',
        ru: 'От ранней установки скрытых частей iBox до выверки цветовой партии FinishPlus и чистового монтажа.',
        ar: 'من توريد وتثبيت قواعد iBox المبكر وحتى تسليم دفعات FinishPlus المتناسقة والتركيب الدقيق.',
      },
      inclusions: [
        { uk: 'Рання поставка корпусів iBox 2 і гідроізоляційних манжет', en: 'Early air shipment of iBox universal rough-in cores', ru: 'Первая очередь поставки блоков iBox и термостатов', ar: 'الشحن المبكر لوحدات iBox التأسيسية' },
        { uk: 'Комплектація PVD-аксесуарів і трапів з однієї партії', en: 'FinishPlus color matching across trims & drains', ru: 'Подбор всех видимых элементов FinishPlus в едином цвете', ar: 'توحيد لون تشطيبات FinishPlus لكافة القطع والصفايات' },
        { uk: 'Авіа/морська доставка з Німеччини й митниця в ОАЕ', en: 'Insured German import & UAE customs clearance', ru: 'Прямая логистика из Германии, таможня ОАЭ и склад', ar: 'الشحن المؤمن من ألمانيا والتخليص الجمركي بدبي' },
        { uk: 'Чистовий монтаж на камінь, опресування і гарантійний тест', en: 'Scratch-free marble fitment & flow testing', ru: 'Бережный монтаж по камню, калибровка и проверка под давлением', ar: 'التركيب الخالي من الخدوش على الرخام واختبار التدفق' },
      ],
      steps: [
        {
          title: { uk: 'Специфікація сантехніки та вузлів iBox', en: 'Fixture Schedule & iBox Rough-In Mapping', ru: 'Утверждение ведомости и разметка iBox', ar: 'اعتماد المواصفات وتوزيع وحدات iBox' },
          text: { uk: 'Розносимо привʼязку змішувачів відносно краю ванн і висоти чаш та подаємо корпуси iBox на майданчик.', en: 'Coordinate height offsets relative to ceiling rains and basin rims; deliver iBox units immediately.', ru: 'Фиксируем высоты скрытых коробов в стенах относительно толщины слэба и уклонов трапа.', ar: 'ضبط ارتفاع وعمق الوحدات المدفونة وفق سماكة الرخام وتوزيع نقاط الدش وتثبيتها مبكراً.' },
        },
        {
          title: { uk: 'Замовлення ексклюзивних PVD-колекцій FinishPlus', en: 'FinishPlus Color Production Release', ru: 'Заказ лицевых деталей PVD на фабрике', ar: 'طلب الواجهات والألوان المخصصة' },
          text: { uk: 'Розміщуємо єдину партію змішувачів, кнопок, шлангів та душів у вибраному PVD-відтінку.', en: 'Batch all bathroom accessories and spouts simultaneously so metallic sheen remains uniform room-to-room.', ru: 'Заказываем комплектно все видимые детали для совпадения фактуры шлифованного металла.', ar: 'طلب جميع الواجهات والإكسسوارات في دفعة واحدة لضمان تطابق درجة البريق المعدني.' },
        },
        {
          title: { uk: 'Логістика до ОАЕ і контроль пакування', en: 'UAE Customs & Site Delivery Prep', ru: 'Таможенная очистка в Дубае и приёмка', ar: 'التخليص الجمركي والفحص بدبي' },
          text: { uk: 'Зберігаємо декоративні деталі на захищеному складі до закінчення шліфування підлог і малярки.', en: 'Inspect PVD trims cleanly on arrival and store protected until wet room grouting concludes.', ru: 'Держим коробки на чистом складе до финала полировки мрамора и установки стекла.', ar: 'حفظ الشحنات بعيداً عن أعمال الجلي والغبار حتى يصبح الحمام جاهزاً للتركيب.' },
        },
        {
          title: { uk: 'Ювелірний монтаж та перевірка термостатів', en: 'Final Trim Installation & Flow Balancing', ru: 'Чистовой монтаж, калибровка и сдача', ar: 'التركيب النهائي ومعايرة التدفق' },
          text: { uk: 'Монтуємо без подряпин, перевіряємо герметичність під плиткою та здаємо роботу власнику.', en: 'Install satin trims delicately using nylon tooling, purge pipes of dust and verify smooth Select click actions.', ru: 'Ставим накладки мягким инструментом, промываем картриджи и проверяем каждый режим душа.', ar: 'التركيب بأدوات مبطنة لحماية السطح، وغسل المواسير من الرواسب، واختبار جميع الأوضاع.' },
        },
      ],
    },
    alternativeSlugs: ['dornbracht', 'gessi', 'toto'],
    relatedServices: ['procurement', 'engineering-systems', 'turnkey-construction'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { uk: 'Ви є офіційним представником AXOR або Hansgrohe у Дубаї?', en: 'Is The Wall Building an official AXOR showroom or dealer?', ru: 'Вы официальный дилер AXOR в Дубае?', ar: 'هل The Wall Building وكيل رسمي لعلامة AXOR؟' },
        a: {
          uk: 'Ні, ми не заявляємо статус офіційного дилера. Як незалежна будівельно-інжинірингова компанія ми підбираємо й закуповуємо оригінальну продукцію за специфікацією клієнта, забезпечуємо доставку й монтаж у Дубаї.',
          en: 'No. We operate strictly as an independent full-cycle construction and procurement firm without claiming official dealership status—sourcing genuine fixtures to design schedules and completing full installation.',
          ru: 'Нет. Мы не заявляем статус официального дилера — работаем как независимый подрядчик строительства и комплектации: подбираем позиции по дизайн-проекту, поставляем оригинальные изделия и выполняем монтаж в Дубае.',
          ar: 'لا ندّعي صفة الوكيل الرسمي؛ نعمل كشركة مقاولات هندسية وتوريد مستقلة تتولى المخططات وشراء المنتجات الأصلية لصالح مشروعكم وشحنها وتركيبها في دبي.',
        },
      },
      {
        q: { uk: 'Чим зручний універсальний блок iBox на етапі ремонту?', en: 'What makes the AXOR / Hansgrohe iBox universal core helpful during renovation?', ru: 'Почему закладной блок iBox удобен при параллельном ремонте?', ar: 'ما هي ميزة القاعدة الموحدة iBox أثناء التنفيذ الميداني؟' },
        a: {
          uk: 'Універсальний блок має однакове кріплення для більшості вбудованих колекцій: сантехніки монтують та тестують труби заздалегідь без затримок, а дизайнер спокійно добирає фінальний колір FinishPlus разом із каменем.',
          en: 'Standardized rough-in geometry allows plumbing teams to finish pressure testing early without stalling masonry/tiling, while finish PVD selections finalize right alongside marble slabs.',
          ru: 'Единая скрытая база позволяет строителям не останавливать облицовку стен, пока согласуются финальные оттенки PVD или дизайн накладок под выбранный камень.',
          ar: 'توحد المقاسات المدفونة يتيح لفريق السباكة إنجاز الفحوصات والتبليط دون تأخير، بينما يتم اعتماد اللون النهائي لـ FinishPlus بالتزامن مع اختيار الرخام.',
        },
      },
      {
        q: { uk: 'Чи потрібно берегти форсунки душів від будівельного сміття перед монтажем?', en: 'How do you protect concealed lines from plaster grit before installing AXOR trims?', ru: 'Как защищаются картриджи от строительного песка перед пуском воды?', ar: 'كيف تُحمى الخلاطات من الرواسب قبل تشغيل المياه لأول مرة؟' },
        a: {
          uk: 'Ми обовʼязково промиваємо водопровідні магістралі вілли крізь тимчасові промивні заглушки перед тим, як встановити дорогі термостатичні картриджі й PVD-деталі.',
          en: 'Always flush lines cleanly using rough-in flushing plugs prior to fitting cartridges, reinforced by multi-stage sediment filtration at the main villa riser.',
          ru: 'Перед установкой дорогих термостатов мы всегда проливаем трубы через комплектные промывочные заглушки и устанавливаем предфильтры тонкой очистки.',
          ar: 'يتم شطف وغسل خطوط المياه عبر سدادات الفحص التأسيسية لإزالة أي رمال أو شوائب تماماً قبل تركيب القلب الحراري والواجهات.',
        },
      },
    ],
  },

  toto: {
    id: 'brand-toto',
    slug: 'toto',
    code: '19',
    name: 'TOTO',
    aliases: ['TOTO', 'Тото', 'توتو'],
    publicationStatus: 'published',
    category: 'sanitaryware',
    categories: ['sanitaryware'],
    founded: '1917',
    country: { uk: 'Японія', en: 'Japan', ru: 'Япония', ar: 'اليابان' },
    origin: {
      uk: 'Кітакюсю, Японія · Засновано в 1917 р.',
      en: 'Kitakyushu, Japan · Founded 1917',
      ru: 'Китакюсю, Япония · Основано в 1917 г.',
      ar: 'كيتاكيوشو، اليابان · تأسست عام 1917',
    },
    leadTime: {
      uk: '6–12 тижнів (версії 230V/50Hz для ОАЕ + закладні рами)',
      en: '6–12 weeks GCC 230V/50Hz models & rough-in frames',
      ru: '6–12 недель (комплектация версий 230V/50Hz под стандарт ОАЭ)',
      ar: '6–12 أسبوعاً لتوريد نسخ الخليج 230 فولت وهياكل التثبيت',
    },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: {
      uk: {
        title: 'Японські смарт-унітази TOTO Neorest і Washlet у Дубаї | The Wall Building',
        description: 'Поставка сертифікованих під мережу ОАЭ 230V/50Hz смарт-унітазів TOTO Neorest (NX, WX, LS, AS), прихованих виводів електрики/води та монтаж під ключ.',
      },
      en: {
        title: 'TOTO Neorest & Washlet Smart Toilets in Dubai (230V GCC) | The Wall Building',
        description: 'Turnkey specification, concealed electrical/water rough-in prep and installation of genuine TOTO Neorest NX, WX, LS and Washlet systems in Dubai.',
      },
      ru: {
        title: 'Умные унитазы TOTO Neorest и Washlet в Дубае — версии 230V под ключ',
        description: 'Подбор, закладка скрытых выводов питания 230V и воды в инсталляцию, поставка и пусконаладка смарт-унитазов TOTO Neorest и Washlet в Дубае.',
      },
      ar: {
        title: 'توريد وتركيب مراحيض TOTO الذكية في دبي (Neorest وWashlet 230V)',
        description: 'تأسيس التوصيلات المخفية للكهرباء والمياه وفق معيار الإمارات 230 فولت، وشحن وتركيب أحدث موديلات TOTO Neorest في دبي.',
      },
    },
    heroTitle: {
      uk: 'TOTO — інтелектуальна японська сантехніка Neorest і Washlet у Дубаї',
      en: 'TOTO — Japanese Neorest smart wellness toilets in Dubai',
      ru: 'TOTO — японские смарт-унитазы Neorest и гигиена в Дубае',
      ar: 'TOTO — التكنولوجيا اليابانية الذكية للمراحيض والعناية الصحية في دبي',
    },
    heroText: {
      uk: 'Забезпечуємо бездоганне впровадження систем TOTO в Дубаї: підбираємо версії виключно на 220–240V / 50Hz, закладаємо потайні канали живлення в інсталяції та налаштовуємо всі сенсори.',
      en: 'We supply genuine 230V/50Hz GCC-compatible TOTO Neorest NX, WX and Washlet units, routing concealed electrical/water connections cleanly inside wall frames prior to stone finish.',
      ru: 'Исключаем риск заказа несовместимого напряжения 110V: подбираем оригинальные версии 220–240V/50Hz под стандарт Дубая, выводим скрытое питание в инсталляцию и монтируем под ключ.',
      ar: 'نوفر حصراً الإصدارات المتوافقة مع كهرباء الإمارات (230 فولت / 50 هرتز) لموديلات Neorest وWashlet، مع إخفاء التمديدات كلياً خلف الجدار والتركيب المتقن.',
    },
    history: {
      heading: {
        uk: 'Столітня інженерія комфорту й безконтактної чистоти (з 1917 р.)',
        en: 'Over a century of sanitary science since 1917',
        ru: 'С 1917 года: эталон интеллектуальной гигиены из Японии',
        ar: 'أكثر من قرن من الابتكار الصحي الياباني منذ عام 1917',
      },
      lead: {
        uk: 'Заснована у 1917 році в Кітакюсю (первісно Toyo Toki) компанія TOTO у 1980 році представила культову технологію Washlet, задавши світовий стандарт інтелектуальних санвузлів.',
        en: 'Founded in 1917 in Kitakyushu, TOTO reshaped modern residential hygiene when it debuted Washlet in 1980—pairing antibacterial CeFiONtect ceramic glazing with automated electrolyzed water cleansing.',
        ru: 'Основанная в 1917 году в Японии фабрика совершила технологический прорыв с запуском Washlet в 1980 году, а серия Neorest стала мировым символом премиальной спа-гигиены.',
        ar: 'منذ تأسيسها عام 1917 في اليابان وإطلاق Washlet عام 1980، أرست TOTO المعايير العالمية للمراحيض الذكية بطلاء CeFiONtect المانع للالتصاق والتعقيم الذاتي EWATER+.',
      },
      body: {
        uk: 'При замовленні преміальної техніки TOTO до ОАЭ є критичний нюанс: на вільному ринку трапляються моделі з напругою 110–120V для США/Японії, які виходять з ладу без понижуючих трансформаторів, або неправильно закладена електрика залишає видимі дроти вздовж білосніжного керамічного корпусу. Ми замовляємо строго сертифіковані моделі 220–240V/50Hz і прокладаємо приховані вводи прямо всередині каркасної рами.',
        en: 'Critical procurement diligence is essential for TOTO in the UAE: importing gray-market 110V Japanese/US SKUs risks hardware failure, while poor rough-in placement leaves messy power cords exposed beside floor-mounted or wall-hung porcelain. Our MEP team specifies certified 220–240V/50Hz SKUs and hides every water/power line invisibly inside the wall frame.',
        ru: 'При комплектации TOTO критично исключить «серый» ввоз версий на 110V (для Японии/США) и открытые розетки на стене рядом с чашей. Мы комплектуем строго сертифицированную европейскую/GCC-версию 220–240V/50Hz с полностью скрытой прокладкой кабеля и гибкой подводки в теле стены.',
        ar: 'تكمن الدقة الفنية في توريد نسخ الشرق الأوسط وأوروبا (220–240V / 50Hz) بدلاً من النسخ اليابانية أو الأمريكية ذات 110V، مع إخفاء مآخذ الكهرباء والماء تماماً خلف هيكل التثبيت الجداري ليبقى المظهر نقياً من الأسلاك.',
      },
    },
    collections: [
      {
        code: '01',
        name: { uk: 'Neorest NX / WX / LS / AS (флагманська серія)', en: 'Neorest NX, WX, LS & AS Smart Suites', ru: 'Neorest NX / WX / LS / AS (скульптурный флагман)', ar: 'مجموعة Neorest NX وWX وLS الذكية' },
        focus: { uk: 'Монолітна і підвісна версії, автокришка, EWATER+', en: 'Automated touchless lids, Tornado Flush & EWATER+ sterilization', ru: 'Сенсорное открытие, Tornado Flush и дезинфекция EWATER+', ar: 'غطاء تلقائي، وتقنية Tornado Flush وتعقيم EWATER+' },
        description: {
          uk: 'Скульптурні інтегровані унітази-біде з прихованим кріпленням, підігрівом сидіння, сушкою, деодоризацією і бездоганною чистотою чаші.',
          en: 'Flagship ceramic sculptures uniting automatic sensor opening, warm-air drying, heated seats and electrolyzed-water nozzle/bowl misting.',
          ru: 'Топовые моноблоки и подвесные модели со скрытым монтажом коммуникаций, мягкой ночной подсветкой и самоочисткой.',
          ar: 'أرقى المراحيض المتكاملة بأشكالها المنحوتة وإضاءتها الليلية اللطيفة وتجفيف الهواء الدافئ وتعقيم الفوهة والوعاء تلقائياً.',
        },
      },
      {
        code: '02',
        name: { uk: 'Washlet (електронні кришки-біде RP / RW / RX)', en: 'Washlet RW & RX Architectural Bidet Seats', ru: 'Washlet RW / RX (в сочетании с подвесной керамикой)', ar: 'مقاعد Washlet الذكية مع المراحيض المعلقة' },
        focus: { uk: 'Прихована підводка (Concealed Connection) до інсталяції', en: 'Hidden cable & water connection routed cleanly behind ceramics', ru: 'Скрытое подключение внутри чаши без видимых шлангов', ar: 'توصيلات مخفية بالكامل داخل خزف المرحاض المعلق' },
        description: {
          uk: 'Ідеально поєднуються з мінімалістичною підвісною керамікою TOTO RP та сучасною німецькою інсталяцією при схованому монтажі.',
          en: 'Seamless pairing onto wall-hung rimless ceramics hiding electrical spur and water loop safely behind rear ceramic shrouds.',
          ru: 'Тонкое сиденье премиум-класса, полностью прячущее провод питания и шланг воды внутри керамической чаши.',
          ar: 'اندماج مثالي مع المراحيض المعلقة يخفي الأسلاك وخراطيم المياه تماماً داخل جسم الخزف.',
        },
      },
      {
        code: '03',
        name: { uk: 'Технології Tornado Flush і глазур CeFiONtect', en: 'CeFiONtect Glaze & Tornado Flush Engineering', ru: 'Глазурь CeFiONtect и вихревой смыв Tornado Flush', ar: 'طلاء CeFiONtect وتقنية الدفع المائي Tornado Flush' },
        focus: { uk: 'Гладка нано-поверхня без обідка', en: 'Rimless 360° vortex flush & ultra-smooth dirt-repelling ceramic glaze', ru: 'Безободковая чаша с бесшумным эффективным омывом', ar: 'تصميم خالٍ من الحواف وسطح أملس يطرد الرواسب' },
        description: {
          uk: 'Мікроскопічно гладка емаль перешкоджає осіданню мінералів жорсткої води й підтримує бездоганну гігієну десятиліттями.',
          en: 'Ion-barrier kiln glazing dramatically resists mineral scale and bacterial adhesion even under active residential occupancy.',
          ru: 'Ионная нано-глазурь препятствует отложению минерального налёта и делает смыв максимально тихим.',
          ar: 'طلاء أيوني فائق النعومة يقاوم الترسبات الكلسية في المياه ويحقق غسلاً صامتاً وشاملاً بدرجة 360.',
        },
      },
    ],
    materialsAndTech: {
      heading: {
        uk: 'Електрика 230V, закладні та захист від протікань (DEWA Spec)',
        en: '230V GCC Wiring, DEWA Spec & Plumbing Match',
        ru: 'Технические требования к монтажу TOTO в Дубае',
        ar: 'المتطلبات الفنية والكهربائية للتركيب في دبي',
      },
      intro: {
        uk: 'Наявність нагріву води і сервоприводу вимагає прокладки окремого захищеного живлення ПЗВ/RCBO та точних отворів в інсталяції.',
        en: 'Electronic bidet valves require RCBO circuit protection, accurate conduit locations and concealed backflow isolation.',
        ru: 'Электронные смарт-функции требуют защиты УЗО/RCBO в щитке DEWA, точной высоты вывода 230V и давления в магистрали не ниже 0,1 МПа.',
        ar: 'تتطلب المزايا الإلكترونية حماية قاطع RCBO في لوحة DEWA، ومخارج محكومة للمياه والكهرباء وضغط مياه لا يقل عن الحد المصنعي.',
      },
      specs: [
        {
          label: { uk: 'Специфікація живлення 220–240V / 50Hz', en: '220–240V / 50Hz UAE Certification', ru: 'Строго версии 220–240V / 50Hz (GCC)', ar: 'نسخ الإمارات 220–240 فولت / 50 هرتز' },
          value: { uk: 'Постачання суто офіційних регіональних модифікацій без понижувальних блоків живлення.', en: 'Supplying native 230V units directly—eliminating hazardous step-down transformers inside humid bathrooms.', ru: 'Поставляем только модели с нативным питанием под электросеть Дубая с вилкой/подключением по нормам.', ar: 'توفير الموديلات المعتمدة للعمل المباشر على شبكة 230 فولت في دبي دون أي محولات خارجية.' },
        },
        {
          label: { uk: 'Приховані кабель-канали й заземлення', en: 'Concealed Fused Spur & Wet RCBO', ru: 'Скрытая розетка / клеммник и УЗО 30 мА', ar: 'التوصيل المخفي وحماية RCBO من الرطوبة' },
          value: { uk: 'Виводимо захищений кабель живлення у спеціальний паз позаду рами для «невидимого» підключення.', en: 'Route moisture-sealed junction conduits straight behind the rear ceramic cowl on a dedicated 30 mA RCBO line.', ru: 'Прокладываем точку подключения точно по шаблону TOTO, чтобы при осмотре со стороны не было видно ни единого провода.', ar: 'مد الكابل داخل تجويف الجدار المحمي بقاطع أمان 30 ملي أمبير خلف الهيكل الخزفي بالكامل.' },
        },
        {
          label: { uk: 'Випробування динамічного тиску води', en: 'Dynamic Flow & Pressure Testing', ru: 'Контроль расхода и давления воды', ar: 'فحص ضغط وتدفق المياه اللازمين' },
          value: { uk: 'Для моделей Neorest без настінного бачка перевіряємо мінімальний витрат води в стояку (л/хв).', en: 'For tankless Neorest floor units, verify dynamic flow rate cleanly prior to selecting pipe diameters.', ru: 'Для напольных безбачковых систем Neorest NX заранее закладываем нужный диаметр подводящей трубы для мощного вихревого смыва.', ar: 'التأكد مسبقاً من قطر أنبوب التغذية وضغط التدفق للموديلات الأرضية التي تعمل بدون خزان طرد.' },
        },
        {
          label: { uk: 'Антибактеріальна стерилізація EWATER+', en: 'Chemical-Free EWATER+ Cleansing', ru: 'Электролизная очистка EWATER+', ar: 'تقنية التعقيم EWATER+ بالتحليل الكهربائي' },
          value: { uk: 'Електролізована звичайна вода автоматично очищує форсунку й кераміку після кожного використання без хімії.', en: 'Converts normal tap water via electrolysis into sanitizing mist without harsh chemical additives.', ru: 'Превращает обычную воду в стерилизующий раствор, омывая чашу и форсунку автоматически.', ar: 'تحول المياه العادية كهربائياً إلى سائل معقم للوعاء والفوهة بعد كل استخدام دون منظفات قاسية.' },
        },
      ],
    },
    applications: {
      heading: {
        uk: 'Використання рішень TOTO в елітному житлі',
        en: 'Master & guest wellness zones delivered',
        ru: 'Сценарии оснащения санузлов TOTO',
        ar: 'تطبيقات أنظمة TOTO في الحمامات السكنية',
      },
      intro: {
        uk: 'Встановлюємо смарт-системи в майстер-блоках, дитячих та гостьових санвузлах із повним інженерним комфортом.',
        en: 'Integrating sculpted floor monoliths and sleek concealed wall-hung ceramics across private suites.',
        ru: 'От скульптурного напольного моноблока Neorest NX в мастер-зоне до компактных подвесных комплектов в гостевых санузлах.',
        ar: 'من التثبيت الأرضي المنحوت Neorest NX في الحمام الرئيسي إلى المراحيض المعلقة الأنيقة لغرف الضيوف.',
      },
      spaces: [
        {
          title: { uk: 'Майстер-ванна класу Ultra Luxury (Neorest NX/LS)', en: 'Flagship Master Baths (Neorest NX / LS)', ru: 'Мастер-ванные со скульптурным Neorest NX', ar: 'الحمامات الرئيسية بموديلات Neorest NX' },
          text: { uk: 'Яйцеподібна чи архітектурна форма Neorest доповнюється декоративною підсвіткою та металевою планкою в тон сантехніки.', en: 'Sculptural freestanding silhouettes paired cleanly alongside matte stone walls and brushed brass trim bars.', ru: 'Выразительный центр приватного пространства с сенсорным приветствием и мягким ночником.', ar: 'قطعة فنية مستقلة بإضاءة ليلية هادئة وفتح تلقائي يرحب بالمستخدم مع لمسات معدنية متناسقة.' },
        },
        {
          title: { uk: 'Мінімалістичні санвузли з підвісними Neorest WX', en: 'Wall-Hung Concealed Units (Neorest WX)', ru: 'Подвесные системы в минимализме (WX / AS)', ar: 'المراحيض المعلقة الحديثة Neorest WX' },
          text: { uk: 'Чаша кріпиться на міцну раму в стіні — під нею проходить суцільний мармур підлоги без жодного стику.', en: 'Wall-hung chassis leaves porcelain floating completely off marble floors for quick seamless cleaning.', ru: 'Инсталляция скрывается за каменной плитой, а подвесная форма идеально облегчает уборку.', ar: 'تُثبت داخل الجدار مع بقاء الأرضية الرخامية حرة تماماً لتسهيل التنظيف والاتساع البصري.' },
        },
        {
          title: { uk: 'Гостьові та сімейні санвузли (Washlet RW)', en: 'Guest & Family Washlet Suites', ru: 'Комплекты Washlet RW с плоской крышкой', ar: 'حمامات الضيوف والعائلة بنظام Washlet RW' },
          text: { uk: 'Стильна плоска геометрія з пультом керування в чорному матовому або сріблястому виконанні на стіні.', en: 'Slim silhouette ceramic pairing controlled gracefully via brushed metallic wireless wall remotes.', ru: 'Лаконичная плоская крышка с дистанционным металлическим пультом на магните.', ar: 'مقعد مسطح أنيق مع وحدة تحكم لاسلكية معدنية تُثبت على الحائط بسهولة.' },
        },
      ],
    },
    dubaiProcurement: {
      heading: {
        uk: 'Постачання й монтаж TOTO у Дубаї під ключ',
        en: 'Specification, wiring rough-in & UAE installation',
        ru: 'Этапы комплектации и установки TOTO в ОАЭ',
        ar: 'مراحل التوريد والتأسيس والتركيب في دبي',
      },
      intro: {
        uk: 'Перевіряємо шаблони кріплення, підводимо воду/230V з точністю до міліметра та проводимо пусконаладку сенсорів і пультів.',
        en: 'Managing 230V certification verification, dual rough-in frame positioning, import logistics and multi-mode commissioning.',
        ru: 'От проверки давления в стояках и прокладки скрытых подводок до пусконаладки электроники и обучения пользователей.',
        ar: 'من فحص ضغط المياه وتنسيق مخارج 230V المخفية وحتى الشحن والتركيب ومعايرة أجهزة التحكم عن بعد.',
      },
      inclusions: [
        { uk: 'Закупівля виключно офіційних версій 220–240V/50Hz', en: 'Verified GCC-compatible 230V / 50Hz SKU supply', ru: 'Проверка и заказ только совместимых моделей 230V / 50Hz', ar: 'توفير النسخ المعتمدة 230V / 50Hz للإمارات حصراً' },
        { uk: 'Точні шаблони привʼязки води і живлення за чашею', en: 'Concealed conduit & frame drilling templates', ru: 'Разметка выводов в стене строго по шаблонам скрытого монтажа', ar: 'تطبيق قوالب التأسيس الدقيقة للكهرباء والمياه خلف الهيكل' },
        { uk: 'Рання поставка закладних рам, безпечна доставка кераміки', en: 'Split logistics (rough frame early, ceramic crate safe)', ru: 'Раздельная логистика: инсталляции в стройку, чаши на финиш', ar: 'توريد إطارات التثبيت أولاً ثم شحن الخزف الذكي عند الجاهزية' },
        { uk: 'Встановлення, підключення ПЗВ і перевірка всіх функцій', en: 'Installation, RCBO testing & remote pairing', ru: 'Монтаж, настройка смыва/сушки и проверка защиты УЗО', ar: 'التركيب والربط بقاطع الأمان وبرمجة وحدة التحكم عن بعد' },
      ],
      steps: [
        {
          title: { uk: 'Аудит тиску в стояку та електричної лінії 230V', en: 'Pipe Pressure & Power Rough-In Audit', ru: 'Аудит давления воды и линии 230V УЗО', ar: 'تدقيق ضغط المياه وخط الكهرباء 230 فولت' },
          text: { uk: 'Уточнюємо діаметр труби для безбачкових Neorest і підводимо окрему лінію 230V за нормою DEWA.', en: 'Check standing pipe flow capacity and map concealed waterproof conduit points safely inside wet walls.', ru: 'Проверяем расход воды и прокладываем защищённую линию с УЗО 30 мА ровно по шаблону за чашей.', ar: 'فحص تدفق المياه ومد خط الكهرباء المحمي بقاطع 30 ملي أمبير خلف الخزف بدقة.' },
        },
        {
          title: { uk: 'Постачання сумісних рам та перевірка на обʼєкті', en: 'Concealed Support Frame Delivery', ru: 'Монтаж инсталляции и скрытых подводок', ar: 'توريد وتثبيت هياكل التثبيت المخفية' },
          text: { uk: 'Кріпимо несучі рами і закладні рукави під подачу живлення та води до облицювання каменем.', en: 'Anchor structural frame assemblies and test pipe tightness cleanly ahead of travertine slab installation.', ru: 'Крепим усиленную раму инсталляции и проводим опрессовку систем до укладки мрамора.', ar: 'تثبيت الإطار الحامل داخل الجدار وإجراء فحص الضغط قبل تبليط الحمام بالرخام.' },
        },
        {
          title: { uk: 'Імпорт керамічних корпусів та клімат-склад', en: 'Protected Ceramic Import to Dubai', ru: 'Доставка смарт-унитазов на склад в Дубае', ar: 'شحن المراحيض الذكية وتخزينها بدبي' },
          text: { uk: 'Привозимо електронні кришки й чаші в ОАЕ, перевіряючи цілісність електроніки на складі.', en: 'Clear Dubai customs with vibration-damped crating and hold safe from construction grit.', ru: 'Доставляем хрупкую электронику в оригинальных коробках и храним до завершения укладки полов.', ar: 'تخليص الشحنات وحفظ الخزف الإلكتروني بعيداً عن الأتربة في المستودع المبرد.' },
        },
        {
          title: { uk: 'Акуратний монтаж і тест усіх режимів спа-гігієни', en: 'Mounting, Electronic Commissioning & Handover', ru: 'Установка, калибровка электроники и сдача', ar: 'التركيب الميداني واختبار جميع البرامج الذكية' },
          text: { uk: 'Фіксуємо чашу без видимих дротів, налаштовуємо температуру сидіння/сушки та пульт на стіні.', en: 'Connect concealed power/water neatly, test heated seating, deodorizer and flush timing.', ru: 'Подключаем скрытые разъёмы, калибруем сенсор открытия крышки, смыв Tornado Flush и настенный пульт.', ar: 'توصيل المآخذ المخفية، ومعايرة حساس الغطاء، والتسخين، والدفع المائي، وتثبيت جهاز التحكم الجداري.' },
        },
      ],
    },
    alternativeSlugs: ['dornbracht', 'gessi', 'axor'],
    relatedServices: ['procurement', 'engineering-systems', 'turnkey-construction'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { uk: 'Чи є ви офіційним дилером TOTO в Дубаї?', en: 'Is The Wall Building an official TOTO distributor?', ru: 'Вы официальный представитель TOTO в Дубае?', ar: 'هل The Wall Building موزع رسمي لعلامة TOTO؟' },
        a: {
          uk: 'Ні, ми не заявляємо статус офіційного дилера. Як незалежна будівельно-інжинірингова студія повного циклу ми комплектуємо проєкти замовників суто сертифікованими версіями 230V/50Hz і професійно встановлюємо під ключ.',
          en: 'No. We operate independently as a full-cycle construction, MEP engineering and procurement studio—without claiming official dealer status—supplying verified 230V/50Hz units and handling rough-in and installation cleanly.',
          ru: 'Нет. Мы не заявляем статус официального дилера — работаем как независимая компания комплектации и инженерии, обеспечивая подбор совместимых версий 230V, поставку оригинальной керамики и монтаж в Дубае.',
          ar: 'لا ندّعي صفة الوكيل التجاري الرسمي؛ نعمل كشركة هندسية وبناء وتوريد مستقلة تتولى المخططات وشراء النسخ المتوافقة 230V وشحنها وتركيبها في دبي.',
        },
      },
      {
        q: { uk: 'Чому важливо перевіряти вольтаж 230V при замовленні TOTO в Дубаї?', en: 'Why is 220–240V / 50Hz verification critical when ordering TOTO for Dubai?', ru: 'Почему так важно заказывать версию TOTO именно на 220–240V для ОАЭ?', ar: 'لماذا يُشترط طلب نسخ 220–240 فولت عند تركيب TOTO في دبي؟' },
        a: {
          uk: 'На внутрішньому ринку Японії і США продаються пристрої на 100–120V. Підключення їх у дубайську мережу 230V/50Hz миттєво пошкодить плату живлення — ми перевіряємо код SKU виключно на 220–240V/50Hz.',
          en: 'Domestic Japanese (100V) or US (120V) models fail or trigger safety trips on UAE 230V/50Hz power grids; we strictly procure verified 220–240V/50Hz regional specification units.',
          ru: 'Внутренние модели для Японии (100V) и США (120V) несовместимы с дубайской сетью 230V/50Hz и сгорают без громоздкого понижающего трансформатора; мы везём только нативные версии 220–240V.',
          ar: 'لأن الموديلات اليابانية (100V) والأمريكية (120V) تتعرض للتلف الفوري في شبكة الإمارات 230 فولت؛ لذا نحصر توريدنا في الموديلات المعتمدة للعمل بـ 220–240 فولت / 50 هرتز مباشرة.',
        },
      },
      {
        q: { uk: 'Чи можна заховати кабель і водяний шланг в інсталяції повністю?', en: 'Can water tubing and power cables stay 100% hidden on Neorest & Washlet?', ru: 'Будут ли видны провода и шланги по бокам от унитаза?', ar: 'هل تبقى الأسلاك والأنابيب مخفية تماماً على جانبي المرحاض؟' },
        a: {
          uk: 'Так. Усі моделі з прихованим підключенням (Concealed Connection) дають змогу завести кабель живлення і воду строго всередині контуру стіни позаду керамічного корпусу за умов правильного чорнового шаблону.',
          en: 'Yes — concealed-connection Neorest and Washlet frames route water lines and hardwired electric tails cleanly behind the ceramic skirt when templated properly in rough-in walls.',
          ru: 'Да. При соблюдении оригинального шаблона закладки в стене все подводы воды и кабель питания уходят прямо внутрь задней полости чаши и полностью невидимы снаружи.',
          ar: 'نعم، عند اتباع قوالب التأسيس الصحيحة في مرحلة البناء، تدخل التمديدات الكهربائية والمائية مباشرة خلف جسم الخزف ولا يظهر منها شيء.',
        },
      },
    ],
  },
}

export default { ...brandsMap, ...batchSn3a, ...batchSn3b }

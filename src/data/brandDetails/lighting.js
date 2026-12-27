// Detailed 4-language editorial data for Lighting published brands (Stage 1: Artemide, Occhio, Lutron; Stage 2: Vibia..Davide Groppi)
import batchLt2a from './batches/lt-2a.js'
import batchLt2b from './batches/lt-2b.js'

const brandsMap = {
  artemide: {
    id: 'brand-artemide',
    slug: 'artemide',
    code: '14',
    name: 'Artemide',
    aliases: ['Artemide', 'Артемиде', 'Артеміде', 'أرتيميد'],
    publicationStatus: 'published',
    category: 'lighting',
    categories: ['lighting'],
    founded: '1960',
    country: { uk: 'Італія', en: 'Italy', ru: 'Италия', ar: 'إيطاليا' },
    origin: {
      uk: 'Преньяна-Міланезе (Мілан), Італія · Засновано в 1960 р.',
      en: 'Pregnana Milanese (Milan), Italy · Founded 1960',
      ru: 'Преньяна-Миланезе (Милан), Италия · Основано в 1960 г.',
      ar: 'بريغنانا ميلانيزي (ميلانو)، إيطاليا · تأسست عام 1960',
    },
    leadTime: {
      uk: '6–12 тижнів (декоративні та проєктні архітектурні серії)',
      en: '6–12 weeks Milanese production & air/sea import to Dubai',
      ru: '6–12 недель (поставка декоративных и архитектурных систем)',
      ar: '6–12 أسبوعاً للتصنيع الإيطالي والشحن إلى دبي',
    },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: {
      uk: {
        title: 'Світильники та світлові системи Artemide у Дубаї | The Wall Building',
        description: 'Світлотехнічний проєкт, поставка та монтаж італійського світла Artemide (Tolomeo, La Linea, Discovery, Alphabet of Light) з інтеграцією DALI у Дубаї.',
      },
      en: {
        title: 'Artemide Architectural & Decorative Lighting in Dubai | The Wall Building',
        description: 'Photometric specification, driver rough-in coordination and installation of Artemide systems (Tolomeo, Discovery, La Linea, Yanzi) in Dubai villas.',
      },
      ru: {
        title: 'Освещение и люстры Artemide в Дубае — подбор, DALI и монтаж',
        description: 'Комплектация резиденций в Дубае светильниками Artemide (Tolomeo, Discovery, La Linea, Tizio): расчёт блоков питания 48V, закладка профилей и пусконаладка.',
      },
      ar: {
        title: 'توريد وتركيب أنظمة إضاءة Artemide الإيطالية في دبي | The Wall Building',
        description: 'التصميم الضوئي وتوريد وتركيب وحدات إضاءة Artemide مثل Tolomeo وDiscovery وLa Linea مع التكامل الكامل لأنظمة التعتيم DALI في دبي.',
      },
    },
    heroTitle: {
      uk: 'Artemide — італійська культура людського світла в проєктах Дубая',
      en: 'Artemide — human-centric Italian lighting systems in Dubai',
      ru: 'Artemide — итальянский дизайн и архитектурный свет в Дубае',
      ar: 'Artemide — الإضاءة الإيطالية والهندسة الضوئية في مشاريع دبي',
    },
    heroText: {
      uk: 'Проєктуємо інсталяцію архітектурних ліній La Linea, невагомих кілець Discovery і настільних ікон Tolomeo з розрахунком димування DALI та бездоганним вбудовуванням у стелю.',
      en: 'We plan architectural dimming drivers, gypsum-recessed channels and statement suspensions across Artemide’s human-centric portfolio for villas and penthouses in Dubai.',
      ru: 'Берём на себя полный свет под ключ: увязываем выносные драйверы и закладные узлы ГКЛ под гнущиеся линии La Linea и подвесы Discovery, привозим и программируем сцены.',
      ar: 'نتولى دورة الإضاءة بالكامل لمشروعك في دبي: تأسيس المحولات المخفية وتجاويف الجبس لأنظمة La Linea المنسابة وDiscovery المعلقة وبرمجة المشاهد الضوئية.',
    },
    history: {
      heading: {
        uk: '«The Human Light»: оптика й інженерія світла з 1960 року',
        en: '“The Human Light” philosophy since 1960',
        ru: 'Философия «The Human Light» из Милана с 1960 года',
        ar: 'فلسفة «الإضاءة المتمحورة حول الإنسان» منذ 1960',
      },
      lead: {
        uk: 'Заснована в 1960 році Ернесто Джісмонді й Серджо Маццою компанія Artemide поєднує архітектурну світлотехніку з музейними обʼєктами на кшталт Tolomeo, Tizio та Eclisse.',
        en: 'Founded in 1960 in Milan by aeronautical engineer Ernesto Gismondi and Sergio Mazza, Artemide unites optical science with iconic forms displayed at MoMA and the Centre Pompidou.',
        ru: 'Основанная в 1960 году авиационным инженером Эрнесто Джисмонди и дизайнером Серджо Маццой фабрика превратила свет в науку о комфорте зрения — без слепящего блика и мерцания.',
        ar: 'تأسست Artemide عام 1960 في ميلانو على يد المهندس إرنستو جيزموندي وسيرجيو ماتسا، لتجمع بين الفيزياء البصرية وتصاميم عرضتها أشهر المتاحف العالمية.',
      },
      body: {
        uk: 'Сучасні резиденційні обʼєкти в Дубаї потребують поєднання скульптурних люстр і надтонких безблікових профільних ліній. Системи на кшталт Discovery виглядають прозорим склом у вимкненому стані й наповнюють простір рівномірним світлом ввечері, а гнучка La Linea згинається у тривимірній дузі над сходами чи басейнами.',
        en: 'In modern villas with double-height travertine atriums, transparent Discovery discs preserve daytime sea views before glowing softly across dusk horizons. Meanwhile flexible 3D-bendable La Linea tubes sweep through coffer coves and exterior pool pergolas when structural power boxes and DALI remote drivers are laid cleanly behind gypsum pockets prior to finishing.',
        ru: 'В дубайских интерьерах со вторым светом важно, чтобы светильники не спорили с видом из панорамных окон днём и давали мягкий бестеневой свет ночью. Прозрачный диск Discovery днём почти невидим, а гибкая линия La Linea требует лишь заранее заложенных в гипсокартон каналов и обслуженных трансформаторов.',
        ar: 'في الفلل ذات الأسقف المزدوجة في دبي، تحافظ مصابيح Discovery الشفافة على وضوح الإطلالة نهاراً وتتحول إلى هالة ضوئية ناعمة ليلاً، بينما تتطلب أنابيب La Linea المرنة تجهيز محولات مخفية سهلة الوصول ضمن الجبس قبل التشطيب.',
      },
    },
    collections: [
      {
        code: '01',
        name: { uk: 'Discovery & Yanzi (архітектурна прозорість)', en: 'Discovery & Yanzi Architectural Pendants', ru: 'Discovery и Yanzi (невесомые подвесы)', ar: 'وحدات Discovery وYanzi المعلقة' },
        focus: { uk: 'Ефект зникнення конструкції у вимкненому стані', en: 'Edgelit transparent PMMA emitting uniform glare-free illumination', ru: 'Прозрачное полотно без тени и равномерная диффузия UGR<19', ar: 'انبعاث ضوئي متساوٍ عبر سطح شفاف بدون وهج' },
        description: {
          uk: 'Підвіси Ернесто Джісмонді з периметральними діодами всередині найтоншого кільця, що ідеально тримають великий обʼєм без перекриття огляду.',
          en: 'Micro-engraved optical panels transforming into weightless luminous planes overhead dining tables and galleries.',
          ru: 'Крупноформатные прозрачные круги и прямоугольники для столовых и двойных холлов с панорамным остеклением.',
          ar: 'أقراص ضوئية فائقة الرقة تتحول من زجاج شفاف نهاراً إلى سطح إضاءة متجانس وخالٍ من الوهج ليلاً.',
        },
      },
      {
        code: '02',
        name: { uk: 'La Linea та Alphabet of Light (проєктування обʼєму)', en: 'La Linea & Alphabet of Light Systems', ru: 'La Linea и Alphabet of Light (3D-линии света)', ar: 'أنظمة La Linea وAlphabet of Light' },
        focus: { uk: 'Гнучка вбудована чи відкрита стрічка зі ступенем захисту IP65', en: 'Flexible 360° silicone optical tubing indoor & outdoor', ru: 'Непрерывный свет с изгибами 3D для помещений и ландшафта', ar: 'أنابيب سيليكون مضيئة بمرونة 360 درجة للداخل والخارج' },
        description: {
          uk: 'Абсолютно рівномірний світловий потік без видимих діодних крапок для атріумів, сходів, фасадів і веранд.',
          en: 'Seamless pixel-free linear diffusion sculpted effortlessly along staircases, ceiling arches and terraces.',
          ru: 'Силиконовая оптика позволяет рисовать объёмные кривые и волны непрерывного света без единой видимой точки диода.',
          ar: 'تتيح التقنية رسم منحنيات ضوئية ثلاثية الأبعاد حول الأدراج والأقواس والواجهات دون أي نقاط LED مرئية.',
        },
      },
      {
        code: '03',
        name: { uk: 'Tolomeo, Tizio, Eclisse та Demetra (ікони колекції)', en: 'Tolomeo, Tizio, Demetra & Eclisse Icons', ru: 'Классика: Tolomeo, Tizio, Eclisse и Demetra', ar: 'الأيقونات التصميمية: Tolomeo وTizio وDemetra' },
        focus: { uk: 'Тросова збалансована кінематика і прикроватна функція', en: 'Balanced cantilever tension tables, bedside & reading fixtures', ru: 'Пружинно-тросовые механизмы кабинетов и мастер-спален', ar: 'أذرع موازنة متقنة لغرف النوم والمكاتب' },
        description: {
          uk: 'Культові світильники Мікеле Де Луккі та Річарда Заппера для робочих кабінетів, бібліотек і приватних спалень.',
          en: 'Authentic architectural task lamps crafted in brushed aluminum and dark satin alloys for quiet residential zones.',
          ru: 'Безупречная балансировка шарниров для прикроватных зон чтения, домашних офисов и студий.',
          ar: 'أيقونات إضاءة مكتبية وجانبية للسرير بدقة ميكانيكية تمنح توجيهاً مريحاً للقراءة في الأجنحة الخاصة.',
        },
      },
    ],
    materialsAndTech: {
      heading: {
        uk: 'Світлотехніка, оптика і керування DALI / KNX',
        en: 'Optical precision, CRI 90+ & DALI / App controls',
        ru: 'Технические параметры света для объектов в ОАЭ',
        ar: 'الدقة البصرية ومعايير DALI في مشاريع الإمارات',
      },
      intro: {
        uk: 'Забезпечуємо високу передачу кольору натурального каменю і шпону (CRI >= 90), відсутність мерехтіння й стабільну інтеграцію з «Розумним домом».',
        en: 'Guaranteed high color rendering index for stone/wood preservation paired with clean DALI-2 dimming over UAE 230V/50Hz lines.',
        ru: 'Синхронизируем цветовую температуру (2700K/3000K), высокий индекс CRI >= 90 и драйверы DALI с автоматикой дома.',
        ar: 'نضمن مؤشر تجسيد لوني مرتفع CRI ≥ 90 يبرز فخامة الرخام والأخشاب مع دمج كامل لأنظمة DALI في شبكة الإمارات 230 فولت.',
      },
      specs: [
        {
          label: { uk: 'Специфікація драйверів DALI / KNX', en: 'Remote Driver Engineering', ru: 'Выносные блоки питания (DALI-2)', ar: 'هندسة محولات التعتيم DALI المخفية' },
          value: { uk: 'Прораховуємо довжину траси і падіння напруги 24V/48V до винесення блоків у сервісну зону.', en: 'Size conductor gauges cleanly to avoid DC voltage drops when drivers live in remote corridor closets.', ru: 'Рассчитываем сечение кабеля и ниши вентиляции драйверов, исключая шум и мерцание при диммировании.', ar: 'حساب سماكة الكابلات ومسارات التمديد لمنع فقد الجهد عند تركيب المحولات في غرف الخدمات البعيدة.' },
        },
        {
          label: { uk: 'Безблікова оптика для теплих інтерʼєрів', en: 'Anti-Glare UGR & CRI 90+ Accuracy', ru: 'Индекс цветопередачи CRI ≥ 90 и низкий UGR', ar: 'جودة الألوان ومكافحة الوهج UGR' },
          value: { uk: 'Тепле світло 2700K розкриває глибину горіха й оніксу без «пластикового» холодного відблиску.', en: 'True warm-white spectra render rich travertine fissures, nubuck hides and dark bronzes faithfully.', ru: 'Правильный тёплый спектр раскрывает прожилки травертина и благородство тёмного дерева и металла.', ar: 'طيف ضوئي دافئ 2700K يُظهر تفاصيل الترافرتين والأخشاب الداكنة والجلود بأعلى نقاء.' },
        },
        {
          label: { uk: 'Модифікації IP65 для екстерʼєрів ОАЕ', en: 'Outdoor Heat & Dust Protection', ru: 'Всепогодные линейки для террас Дубая', ar: 'أنظمة محمية للحدائق والمسابح' },
          value: { uk: 'Лінійки La Linea і палубні точки із герметичною силіконовою опліткою проти пилу й високих температур.', en: 'Silicone-encapsulated optical runs withstand desert UV spikes and humid evening pool air safely.', ru: 'Высокая степень защиты оптического силикона от жары, УФ и влажного прибрежного воздуха.', ar: 'مقاومة كاملة للغبار والأشعة فوق البنفسجية والحرارة على التراسات ومحيط المسابح.' },
        },
        {
          label: { uk: 'Інтеграція з Lutron / Artemide App', en: 'Lighting Scene Commissioning', ru: 'Пусконаладка и стыковка со сценариями', ar: 'برمجة مشاهد الإنارة الذكية' },
          value: { uk: 'Налаштування вечірніх, галерейних та прийомних сцен у загальному інтерфейсі резиденції.', en: 'Configure clean circadian and hospitality light scenes synced smoothly into villa touchpanels.', ru: 'Адресация светильников по группам DALI и финальная юстировка яркости после расстановки мебели.', ar: 'عنونة وحدات الإضاءة وتنسيق مستويات التعتيم للمساء والضيافة بعد استكمال التأثيث.' },
        },
      ],
    },
    applications: {
      heading: {
        uk: 'Зони реалізації Artemide на віллах',
        en: 'Residential lighting applications delivered',
        ru: 'Сценарии использования на объектах',
        ar: 'تطبيقات الإضاءة في فلل دبي',
      },
      intro: {
        uk: 'Будуємо драматургію інтерʼєру: поєднуємо невагомий архітектурний фон зі знаковими акцентами читання та їдальні.',
        en: 'Blending soft concealed ambient washing calmly with sculptural focal icons across every villa room.',
        ru: 'Создаём комфортные многослойные сценарии освещения для приёмов гостей, чтения и расслабления.',
        ar: 'توزيع طبقات الإضاءة بدقة بين الإضاءة الغامرة الخفية والوحدات المعلقة المميزة في كل غرفة.',
      },
      spaces: [
        {
          title: { uk: 'Парадні їдальні та другі світла', en: 'Double-Height Dining & Atriums', ru: 'Двойной свет и обеденные столы', ar: 'المناطق المفتوحة وطاولات الطعام الرئيسية' },
          text: { uk: 'Прозора форма Discovery над столом у поєднанні з каскадними композиціями вздовж сходів.', en: 'Hovering transparent Discovery discs align centered over monolithic marble dining tables cleanly.', ru: 'Крупный прозрачный подвес Discovery акцентирует обеденную зону, оставляя открытым вид за окном.', ar: 'تتدلى أقراص Discovery فوق طاولات الطعام بمركز بصري متوازن لا يحجب الإطلالة البانورامية.' },
        },
        {
          title: { uk: 'Спальні сьюти та домашні офіси', en: 'Bedroom Alcoves & Executive Studies', ru: 'Приватные спальни и кабинеты', ar: 'غرف النوم والمكاتب المنزلية' },
          text: { uk: 'Сфокусований комфорт без сліпучого верхнього світла завдяки спрямованим Tolomeo і Demetra.', en: 'Tactile task fixtures keep light localized cleanly to bedside pages and executive timber desks.', ru: 'Локальный направленный свет для чтения и работы, не беспокоящий зрение.', ar: 'إضاءة موجهة ومريحة للقراءة والعمل دون التسبب في توهج الغرفة بأكملها.' },
        },
        {
          title: { uk: 'Криволінійні ніші, арки й перголи терас', en: 'Curved Arches & Landscape Ribbons', ru: 'Криволинейные потолки и террасы', ar: 'الأسقف المنحنية والتراسات الخارجية' },
          text: { uk: 'Силіконові профілі La Linea мʼяко підкреслюють пластику стелі й накриття біля басейну.', en: '3D-flexible continuous silicone lines wash plastered curves and exterior lounge walkways softly.', ru: 'Плавные непрерывные изгибы линии света подчёркивают радиусную геометрию архитектуры.', ar: 'خطوط ضوئية مرنة تبرز الانحناءات المعمارية للأسقف وممرات الحدائق بهدوء.' },
        },
      ],
    },
    dubaiProcurement: {
      heading: {
        uk: 'Етапи комплектації світлом Artemide під ключ',
        en: 'End-to-end specification, rough-in & installation',
        ru: 'Этапы работы со светом Artemide в Дубае',
        ar: 'مسار التوريد والتركيب والبرمجة في دبي',
      },
      intro: {
        uk: 'Від розрахунку світлотехніки та перевірки драйверів до розпакування крихких підвісів і адресації сцен на обʼєкті.',
        en: 'Coordinating driver allocations cleanly ahead of ceiling closing through safe import and DALI scene calibration.',
        ru: 'Увязываем световые профили с чертежами потолков, поставляем оригинальные комплекты из Милана и программируем сцены.',
        ar: 'ربط الرسومات الميكانيكية للأسقف وتوريد الوحدات الأصلية من ميلانو حتى برمجة المشاهد الضوئية بالموقع.',
      },
      inclusions: [
        { uk: 'Специфікація драйверів DALI та сервісних люків', en: 'Driver & ceiling slot rough-in coordination', ru: 'Расчёт блоков питания 24V/48V, длин кабелей и люков', ar: 'حساب المحولات وتجاويف الصيانة بالأسقف' },
        { uk: 'Професійна консолідація і швидкий авіафрахт', en: 'Insured Milan-to-Dubai air/sea delivery', ru: 'Бережная консолидация в Италии и авиадоставка в ОАЭ', ar: 'الشحن الجوي أو البحري المؤمَّن من إيطاليا إلى دبي' },
        { uk: 'Монтаж у гіпсокартон і підвіс на точних висотах', en: 'Precision gypsum framing & luminaire hanging', ru: 'Чистовой монтаж, регулировка высоты и центровка тросов', ar: 'تثبيت المسارات ووزن ارتفاعات الثريات بدقة' },
        { uk: 'Адресація та стикування з системою розумного дому', en: 'DALI commissioning & dimming calibration', ru: 'Адресная пусконаладка и настройка диммирования без мерцания', ar: 'البرمجة الضوئية وضبط مستويات التعتيم دون وميض' },
      ],
      steps: [
        {
          title: { uk: 'Світлотехнічна специфікація та виводи', en: 'Schedule & Power Drop Allocation', ru: 'Аудит потолков и расчёт трансформаторов', ar: 'تدقيق مخطط الأسقف وتوزيع المحولات' },
          text: { uk: 'Звіряємо місця під вбудовані профілі й визначаємо приховані шафи для драйверів DALI.', en: 'Lock ceiling recess channel tolerances and route remote 48V cabling neatly into central panels.', ru: 'Увязываем профили ГКЛ, трассы кабеля и места обслуживания блоков питания до закрытия потолка.', ar: 'مراجعة أبعاد المجاري الغاطسة ومسارات الكابلات وتحديد مواقع لوحات المحولات قبل التقفيل.' },
        },
        {
          title: { uk: 'Контрактація на виробництві в Італії', en: 'Factory Allocation in Milan', ru: 'Размещение заказа в Италии', ar: 'إصدار الطلب في مصنع ميلانو' },
          text: { uk: 'Замовляємо точну кількість драйверів, закладних рамок і декоративних плафонів.', en: 'Match exact color temperatures (2700K/3000K) and dimming protocol specs across every fixture.', ru: 'Фиксируем единую температуру 2700K/3000K и тип управления DALI во всей ведомости.', ar: 'توحيد درجة حرارة اللون 2700K/3000K وبروتوكول التحكم DALI في جميع الوحدات.' },
        },
        {
          title: { uk: 'Імпорт до Дубая і складська перевірка', en: 'Arrival Check & Safe Buffer Storage', ru: 'Доставка в ОАЭ и контроль комплектности', ar: 'الشحن والفحص الميداني في دبي' },
          text: { uk: 'Закладні елементи видаємо завчасно для монтажу стель, а плафони зберігаємо до чистого фінішу.', en: 'Release aluminum trimless frames early for gypsum work while holding glass shades safely until painting concludes.', ru: 'Закладные рамки подаём на стройку первыми, а плафоны и диски храним до конца покраски.', ar: 'تسليم القنوات والأطر التأسيسية أولاً وحفظ الزجاجيات المعلقة حتى انتهاء أعمال الصبغ.' },
        },
        {
          title: { uk: 'Монтаж, налагодження і здавання сцен', en: 'Suspension & Commissioning', ru: 'Финальный монтаж и настройка сцен света', ar: 'التركيب والضبط البرمجي للإضاءة' },
          text: { uk: 'Звіряємо відсутність бліків, регулюємо троси за рівнем і програмуємо комфортне освітлення.', en: 'Verify suspension alignment against dining axes cleanly and commission evening dimming presets.', ru: 'Вешаем светильники по лазерному отвесу, устраняем любые паразитные засветы и сдаём свет.', ar: 'تعليق الوحدات بضبط ليزري دقيق فوق الطاولات ومطابقة مستويات التعتيم للسيناريوهات المسائية.' },
        },
      ],
    },
    alternativeSlugs: ['flos', 'occhio', 'lutron'],
    relatedServices: ['procurement', 'engineering-systems', 'interior-design'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { uk: 'Чи є ви офіційним дистрибʼютором Artemide в ОАЕ?', en: 'Is The Wall Building an official Artemide distributor?', ru: 'Вы официальный представитель Artemide в Дубае?', ar: 'هل شركتكم موزع رسمي لعلامة Artemide في الإمارات؟' },
        a: {
          uk: 'Ні, ми не заявляємо статус офіційного дилера чи дистрибʼютора. Як незалежний генпідрядник повного циклу ми проєктуємо інтеграцію, закуповуємо оригінальні світильники за специфікацією замовника, привозимо і встановлюємо в Дубаї.',
          en: 'No. We operate strictly as an independent construction, engineering and procurement studio—without claiming official distributor status—sourcing authentic luminaires per design schedules and installing them cleanly.',
          ru: 'Нет. Мы не заявляем статус официального дистрибьютора — работаем как независимая компания комплектации и инженерии, обеспечивая световой расчёт, закупку оригинальных изделий по проекту, доставку и профессиональный монтаж.',
          ar: 'لا ندّعي صفة الموزع الرسمي؛ نعمل كشركة هندسية وبناء وتوريد مستقلة تتولى الدراسة الضوئية وشراء المصابيح الأصلية لصالح مشروعكم وشحنها وتركيبها في دبي.',
        },
      },
      {
        q: { uk: 'Чи підходять блоки живлення Artemide для 230V/50Hz у Дубаї?', en: 'Do European Artemide luminaires operate properly on 230V/50Hz DEWA power?', ru: 'Совместимы ли светильники Artemide с напряжением 230V / 50Hz в Дубае?', ar: 'هل تتوافق مصابيح Artemide مع شبكة كهرباء دبي 230V / 50Hz؟' },
        a: {
          uk: 'Так, проєктні версії 220–240V / 50Hz повністю відповідають стандартам мереж DEWA; ми перевіряємо код кожної позиції й сумісність драйверів із DALI чи фазним димуванням до замовлення.',
          en: 'Yes, European 220–240V / 50Hz specification versions match DEWA electricity norms smoothly; we validate every driver SKU and dimming protocol prior to factory release.',
          ru: 'Да. Европейские спецификации 220–240V / 50Hz полностью совместимы с электросетями Дубая; при заказе мы проверяем наличие протоколов DALI/Push-dim на каждый блок.',
          ar: 'نعم، المواصفات الأوروبية (220–240 فولت / 50 هرتز) متوافقة تماماً مع شبكة دبي، ونتحقق من رموز المحولات وبروتوكولات التعتيم لكل وحدة قبل الطلب.',
        },
      },
      {
        q: { uk: 'Коли потрібно встановлювати закладні під гнучкі лінії La Linea?', en: 'When must recessed La Linea housings be delivered to the villa site?', ru: 'На каком этапе подавать на стройку короба для встраиваемого света?', ar: 'متى يجب تسليم مجاري الإضاءة الغاطسة للموقع؟' },
        a: {
          uk: 'Закладні алюмінієві профілі й кабельні вводи встановлюються до фінального зашивання та шпаклювання стелі гіпсокартоном — ми організовуємо їхню випереджальну поставку окремо від декоративних деталей.',
          en: 'Split delivery ships recessed profiles early before gypsum closing, while decorative luminaires ship securely later once dusty site trades finish.',
          ru: 'Мы делим поставку на два этапа: встроенные профили и закладные едут первыми до закрытия потолка ГКЛ, а декоративные светильники — после покраски стен.',
          ar: 'يتم الشحن على مرحلتين: توريد القنوات التأسيسية قبل إغلاق الجبس، وتوريد الوحدات التزيينية بعد انتهاء الصبغ لحمايتها.',
        },
      },
    ],
  },

  occhio: {
    id: 'brand-occhio',
    slug: 'occhio',
    code: '15',
    name: 'Occhio',
    aliases: ['Occhio', 'Оккио', 'Оккіо', 'أوكيو'],
    publicationStatus: 'published',
    category: 'lighting',
    categories: ['lighting'],
    founded: '1999',
    country: { uk: 'Німеччина', en: 'Germany', ru: 'Германия', ar: 'ألمانيا' },
    origin: {
      uk: 'Мюнхен (Баварія), Німеччина · Засновано в 1999 р.',
      en: 'Munich (Bavaria), Germany · Founded 1999',
      ru: 'Мюнхен, Германия · Основано в 1999 г.',
      ar: 'ميونخ، ألمانيا · تأسست عام 1999',
    },
    leadTime: {
      uk: '6–10 тижнів (німецьке складання й авіа/морська доставка)',
      en: '6–10 weeks Munich precision build & UAE import',
      ru: '6–10 недель (комплектация в Германии и доставка в Дубай)',
      ar: '6–10 أسابيع للتصنيع الألماني والشحن إلى دبي',
    },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: {
      uk: {
        title: 'Світильники Occhio у Дубаї — Mito, Luna, Sento із керуванням жестами | The Wall Building',
        description: 'Підбір, інженерне узгодження стельових і вбудованих систем Occhio (Mito, Luna, Sento, Gioia, Più) з високим CRI 97 та інтеграцією в Дубаї.',
      },
      en: {
        title: 'Occhio Luxury Lighting Systems in Dubai — Mito, Luna & Sento | The Wall Building',
        description: 'Specification, architectural ceiling engineering and installation of Occhio German lens luminaires with touchless control and color tune in Dubai.',
      },
      ru: {
        title: 'Светильники Occhio в Дубае — Mito, Luna и Sento под ключ',
        description: 'Комплектация резиденций в Дубае немецким светом Occhio (Mito, Luna, Sento, Più): точный подбор оптики и CRI 97, блоки в потолок, доставка и настройка.',
      },
      ar: {
        title: 'توريد وتركيب إضاءة Occhio الألمانية في دبي (Mito وLuna وSento)',
        description: 'التصميم الضوئي وتوريد وتركيب وحدات Occhio الألمانية بتقنية العدسات الدقيقة والتحكم بالإيماءات واللون القابل للتعديل في دبي.',
      },
    },
    heroTitle: {
      uk: 'Occhio — інтерактивна німецька оптика та серії Mito і Luna в Дубаї',
      en: 'Occhio — interactive German optical lighting in Dubai residences',
      ru: 'Occhio — интерактивный свет, оптика и серии Mito / Luna в Дубае',
      ar: 'Occhio — الإضاءة البصرية والتفاعل الذكي في فلل دبي',
    },
    heroText: {
      uk: 'Комплектуємо вілли й пентхауси системами Occhio із безконтактним керуванням жестами, регулюванням температури Color Tune (2700K–4000K) та ідеальною вбудованою архітектурою стелі.',
      en: 'We plan touchless gesture-dimmed Mito rings, mirrored Luna orbs and CRI 97 Più spots cleanly around villa gypsum cavities, delivering turnkey installation in Dubai.',
      ru: 'Увязываем потолочные чаши up-down и блоки питания в стене/потолке с безупречной точностью, доставляем оригинальные серии Mito, Luna и Sento и настраиваем сценарии Occhio Air.',
      ar: 'ننسق التركيبات الغاطسة والمحولات في الأسقف لوحدات Mito وLuna وSento ذات التوجيه بالعدسات والتحكم بالإيماءة وتقنية Occhio Air في دبي.',
    },
    history: {
      heading: {
        uk: 'Культура модульної оптики Акселя Майзе з 1999 року',
        en: 'Since 1999: Axel Meise’s modular optical philosophy',
        ru: 'С 1999 года: когда один светильник меняет температуру и направление',
        ar: 'منذ عام 1999: فلسفة العدسات الضوئية المتغيرة لأكسل مايزه',
      },
      lead: {
        uk: 'Заснована у 1999 році в Мюнхені Акселем Майзе (разом із першою модульною лінійкою Puro) компанія переосмислила світло як цілісну систему оптики, сенсорів жестів і фінішної обробки.',
        en: 'Established in 1999 in Munich by Axel Meise around the modular Puro head–body system, Occhio treats light as customizable architectural matter—balancing precision lenses with touchless motion sensing.',
        ru: 'Созданная Акселем Майзе в Мюнхене в 1999 году компания построила целую экосистему: одна линейка покрывает весь дом единой оптикой с индексом CRI 97 и управлением жестом руки.',
        ar: 'تأسست Occhio في ميونخ عام 1999 على يد أكسل مايزه مع منظومة Puro المعيارية، لتجعل الإضاءة أداة معمارية موحدة بالعدسات الدقيقة والتحكم بالإيماءة عبر كامل المسكن.',
      },
      body: {
        uk: 'У приватних резиденціях Дубая системи Occhio дають змогу єдиним помахом переводити атмосферу від яскравого денного акцентування (4000K) до теплого вечірнього лаунжу (2700K), зберігаючи візуальний баланс верхнього й нижнього світла («up/down fading»). Наш інженерний відділ завчасно розраховує габарити стельових чаш і тип димування (DALI чи Bluetooth Occhio Air), аби виключити конфлікти з трасами кондиціювання.',
        en: 'Across luxury estates on Palm Jumeirah, Occhio rings let homeowners transition spaces effortlessly from daylight 4000K clarity to warm 2700K evening hospitality via touchless hand gestures or wireless Occhio Air scenes. We dimension plaster-in mounting boxes cleanly against narrow linear AC diffusers and ceiling soffits during structural MEP framing.',
        ru: 'Для вилл Дубая особую ценность представляет переключение теплоты света «color tune» (от 2700K до 4000K) и раздельное управление потоками вверх/вниз одним движением руки или через приложение. Мы тщательно планируем глубину монтажных боксов в гипсокартоне в обход фанкойлов и щелевых решёток.',
        ar: 'تسمح أنظمة Occhio في دبي بتغيير حرارة الضوء (2700K–4000K) والتحكم المستقل بالإضاءة العلوية والسفلية بحركة اليد دون لمس. وندقق أبعاد الصناديق الغاطسة في السقف لتفادي أي تعارض مع فتحات التكييف المخفية.',
      },
    },
    collections: [
      {
        code: '01',
        name: { uk: 'Mito (sospeso, aura, raggio, largo)', en: 'Mito Ring & Arc Luminaires', ru: 'Mito (кольца подвесные, потолочные и торшеры)', ar: 'مجموعة Mito الدائرية الفاخرة' },
        focus: { uk: 'Touchless жести, Up/Down fading і регулювання висоти', en: 'Touchless hand control, up/down split dimming & color tune', ru: 'Бесконтактное диммирование жестом и регулировка подвеса', ar: 'التحكم بالإيماءة وتغيير حرارة الضوء وتوزيعه للأعلى وللأسفل' },
        description: {
          uk: 'Візитівка бренду — досконалі кільця з фрезерованого металу та силіконовими оптичними дифузорами у бронзі, золоті, темному хромі чи графіті.',
          en: 'Flagship annular sculptures delivering synchronized ambient upward reflection and intense glare-free downward illumination over tables and lounges.',
          ru: 'Знаковые кольца над обеденными столами и в гостиных с плавной сменой оттенка от теплого заката до дневного спектра.',
          ar: 'حلقات معلقة أو سقفية بدقة ألمانية تجمع بين الإضاءة السفلية المركزة والإضاءة العلوية المريحة.',
        },
      },
      {
        code: '02',
        name: { uk: 'Luna та Sento (сферні й двосторонні оптичні системи)', en: 'Luna Fireball Spheres & Sento Modularity', ru: 'Luna (парящая сфера) и Sento (линзовая классика)', ar: 'وحدات Luna الكروية وSento المعيارية' },
        focus: { uk: 'Технологія Occhio fireball всередині дзеркального чи прозорого скла', en: 'Floating optical sphere effect in mirrored bronze & smoked glass', ru: 'Эффект парящего источника света и сменные линзы', ar: 'تأثير الضوء العائم داخل الكرة الزجاجية والعدسات البصرية' },
        description: {
          uk: 'Поетичні скляні сфери для прикроватних та фойє-композицій поряд із універсальними бра та точковими світильниками Sento.',
          en: 'Handcrafted vapor-deposited glass spheres and customizable Sento wall/ceiling directional lenses.',
          ru: 'Скульптурные сферы Luna для спален и барных островов и классические линзовые бра Sento с теневой границей.',
          ar: 'كرات زجاجية بلمعة برونزية تعكس الضوء بعمق ساحر إلى جانب مصابيح Sento الجدارية ذات العدسات البصرية.',
        },
      },
      {
        code: '03',
        name: { uk: 'Più, Coro та Gioia (вбудоване світло і торшери)', en: 'Più architectural spots & Gioia reading', ru: 'Più, Coro и настольная серия Gioia', ar: 'إضاءة Più الغاطسة ومصابيح القراءة Gioia' },
        focus: { uk: 'Чистий стельовий архітектурний потік із CRI 97', en: 'High-CRI 97 gallery spot beams & kinetic task lighting', ru: 'Галерейные встроенные споты с максимальной цветопередачей', ar: 'كشافات سقفية دقيقة بدقة لونية CRI 97' },
        description: {
          uk: 'Єдиний безшовний стиль освітлення галерей, вітрин із мистецтвом, кухонь і кабінетів.',
          en: 'Recessed downlights, track mounts and sleek sculptural Gioia desk lamps matched seamlessly to ceiling trim finishes.',
          ru: 'Синхронизация акцентных потолочных светильников под живопись и скульптуру с декоративными моделями.',
          ar: 'توحيد التشطيبات المعدنية بين كشافات اللوحات السقفية والمصابيح المكتبية في جميع أنحاء الفيلا.',
        },
      },
    ],
    materialsAndTech: {
      heading: {
        uk: 'Німецька оптика CRI 97 і фініші PVD',
        en: 'CRI 97 light quality & German PVD finishes',
        ru: 'Оптика CRI 97, стеновые/потолочные чаши и управление',
        ar: 'نقاء اللون CRI 97 والتشطيبات المعدنية PVD',
      },
      intro: {
        uk: 'Високий індекс кольоропередачі, прецизійне PVD-напилення («phantom», «rose gold», «bronze») і бездротовий контроль без зайвої електропроводки.',
        en: 'Museum-grade CRI 97 LED optics matched to rich anodized and PVD metallic surfaces designed to last cleanly in AC climates.',
        ru: 'Реалистичная передача тонов мрамора, текстиля и кожи, прочное PVD-покрытие и гибкие протоколы управления.',
        ar: 'نقاء ضوئي يبرز الألوان الطبيعية للرخام والأقمشة مع تشطيبات PVD المقاومة وتعدد بروتوكولات التحكم.',
      },
      specs: [
        {
          label: { uk: 'Кольоропередача «Sunlight LED» CRI 97', en: 'CRI 97 Full-Spectrum LEDs', ru: 'Сверхвысокая цветопередача CRI 97', ar: 'أعلى دقة لونية CRI 97' },
          value: { uk: 'Справжня передача натурального травертину, картин і тонів деревини без спотворення.', en: 'Reveals natural timber, stone and textile hues cleanly as under pure daylight without green/magenta shift.', ru: 'Оттенки редкого камня, шпона и произведений искусства читаются естественно и глубоко.', ar: 'تجسيد الألوان الأصلية للوحات الفنية والرخام والأخشاب بدقة تضاهي ضوء الشمس الطبيعي.' },
        },
        {
          label: { uk: 'Покриття PVD (phantom, bronze, gold)', en: 'Bespoke PVD Surface Finishes', ru: 'Премиальные покрытия металла PVD', ar: 'تشطيبات معدنية بتقنية PVD' },
          value: { uk: 'Узгоджуються зі змішувачами, дверними ручками й рамками вимикачів у тон «матове золото» чи «бронза».', en: 'Matched tonally alongside bathroom brassware and architectural ironmongery in phantom, matte gold and bronze.', ru: 'Оттенки phantom, матовое золото и бронза перекликаются с сантехникой и дверной фурнитурой.', ar: 'تناسق درجات المطفى والبرونز والفانتوم مع خلاطات الحمام ومقابض الأبواب.' },
        },
        {
          label: { uk: 'Occhio Air (BLE) або шлюз DALI / KNX', en: 'Occhio Air & DALI Bridge Options', ru: 'Управление Occhio Air или DALI', ar: 'بروتوكول Occhio Air أو الربط مع DALI/KNX' },
          value: { uk: 'Можливість бездротових сценаріїв при реновації або прямого підключення до шинної автоматизації вілли.', en: 'Supports either wireless BLE mesh scenes during apartment fit-outs or hardwired DALI gateways in villa builds.', ru: 'Поддерживает как прямую проводную автоматику DALI в новых виллах, так и беспроводной сценарий при ремонте.', ar: 'يدعم الربط السلكي DALI في البناء الجديد أو التحكم اللاسلكي Mesh في عمليات التجديد.' },
        },
        {
          label: { uk: 'Монтажні чаші: врівень vs накладні', en: 'Up vs. Flat Ceiling Bases', ru: 'Варианты баз потолка (flat / up)', ar: 'قواعد التركيب الغاطسة أو الظاهرة' },
          value: { uk: 'Підбираємо правильну модифікацію чаші («flat» у гіпсокартон без бортика чи «up» на бетон).', en: 'Select flat flush plaster-in housings on new ceilings or sleek surface bases where concrete slab space is shallow.', ru: 'До заказа разделяем позиции с утопленной чашей (в гипс) и плоской накладной чашей (под монолит перекрытия).', ar: 'تحديد القواعد الغاطسة في الجبس أو القواعد المسطحة للأسقف الخرسانية قبل إصدار الطلب.' },
        },
      ],
    },
    applications: {
      heading: {
        uk: 'Сценарії впровадження Occhio в житлових проєктах',
        en: 'Architectural placements across villa levels',
        ru: 'Применение Occhio в резиденциях Дубая',
        ar: 'تطبيقات إضاءة Occhio في دبي',
      },
      intro: {
        uk: 'Створюємо інтуїтивну світлову архітектуру, де кожен мешканець може керувати настроєм світла без складних панелей.',
        en: 'Creating intuitive room atmospheres across dining salons, quiet master beds and private art walls.',
        ru: 'Интуитивное зонирование света: от яркой рабочей атмосферы днём до мягкого тёплого ужина.',
        ar: 'تهيئة أجواء ضوئية ذكية وسهلة الاستخدام بين ساعات العمل النهارية وأمسيات الاسترخاء.',
      },
      spaces: [
        {
          title: { uk: 'Головні їдальні з кільцями Mito Sospeso', en: 'Signature Dining Tables (Mito Sospeso)', ru: 'Обеденные зоны под кольцами Mito', ar: 'طاولات الطعام أسفل حلقات Mito' },
          text: { uk: 'Зміна теплоти 4000K → 2700K за одним жестом перетворює ранковий простір на вечірній ресторан.', en: 'Gesture height & warmth tuning adapts dining islands smoothly from daytime workspace to candlelight dinners.', ru: 'Простым жестом свет переводится с дневной нейтрали в камерный тёплый ресторанный режим.', ar: 'تتغير حرارة الإضاءة وارتفاعها بحركة يد لتحويل الطاولة من مساحة عمل نهارية إلى أجواء عشاء حميمية.' },
        },
        {
          title: { uk: 'Прикроватні зони спалень із Luna та Mito Gioia', en: 'Serene Master Bedroom Lighting', ru: 'Спальни с парящим светом Luna', ar: 'أجنحة النوم بإضاءة Luna الهادئة' },
          text: { uk: 'Безблікові сфери створюють мʼяке свічення біля узголівʼя без прямої точки в очі.', en: 'Mirrored fireball spheres frame headboards calmly without harsh direct filament glare.', ru: 'Приглушённое отражение в зеркальных сферах не утомляет зрение перед сном.', ar: 'تعكس الكرات الزجاجية إضاءة خافتة ومريحة للعين بجانب السرير دون أي توهج مباشر.' },
        },
        {
          title: { uk: 'Освітлення мистецтва й камʼяних акцентів', en: 'Gallery Walls & Onyx Highlights', ru: 'Галерейное освещение картин (Più)', ar: 'إبراز اللوحات الفنية والأحجار' },
          text: { uk: 'Сфокусовані лінзи Più без розмитої межі пучка делікатно висвітлюють живопис і текстуру каменю.', en: 'Precision optical lenses shape clean beams specifically onto sculptures and wall artwork.', ru: 'Точная линза с заданным углом пучка и CRI 97 подчёркивает фактуру холстов и мрамора.', ar: 'عدسات دقيقة بزوايا محددة ووضوح لوني فائق لإبراز اللوحات والرخام.' },
        },
      ],
    },
    dubaiProcurement: {
      heading: {
        uk: 'Постачання та монтаж Occhio у Дубаї',
        en: 'Specification, logistics & site fit-out pipeline',
        ru: 'Этапы комплектации и установки Occhio в ОАЭ',
        ar: 'مراحل التوريد والتركيب في دبي',
      },
      intro: {
        uk: 'Точний розбір типу стельових баз («flat»/«up»), контроль вирізів у гіпсокартоні й фінальне програмування сценаріїв.',
        en: 'Preventing mounting conflicts cleanly via driver type auditing, precise plaster cutouts, UAE logistics and calibrated hanging.',
        ru: 'Проверяем глубину запотолочного пространства, поставляем утопленные коробки к зашивке ГКЛ и настраиваем синхронный свет.',
        ar: 'نتحقق من عمق التجويف السقفي، ونورد القواعد التأسيسية قبل إغلاق الجبس، ونبرمج المشاهد في الموقع.',
      },
      inclusions: [
        { uk: 'Підбір точних баз «flat» або «up» і PVD-обробок', en: 'Ceiling base selection & PVD coordination', ru: 'Выбор встроенных/накладных баз и оттенков металла', ar: 'اختيار القواعد الغاطسة أو الظاهرة وتشطيبات PVD' },
        { uk: 'Розводка кабелів живлення і DALI/Air шлюзів', en: 'DEWA 230V wiring & DALI/BLE bridge check', ru: 'Проверка диммеров и разводки под протоколы Occhio', ar: 'التحقق من التمديدات وبروتوكولات التحكم في دبي' },
        { uk: 'Швидка авіалогістика з Німеччини в ОАЕ', en: 'Direct German freight & Dubai clearance', ru: 'Авиа/морская поставка из Мюнхена и таможня в ОАЭ', ar: 'شحن جوي وبحري مؤمن من ألمانيا وتخليص جمركي' },
        { uk: 'Монтаж тросів по лазеру та наладка сцен', en: 'Plumb ceiling installation & scene tuning', ru: 'Монтаж, настройка баланса подвесов и сдача света', ar: 'التركيب الميزاني وضبط الأسلاك والبرمجة النهائية' },
      ],
      steps: [
        {
          title: { uk: 'Аудит стелі та вибір протоколу керування', en: 'Ceiling Depth & Control Audit', ru: 'Аудит запотолочного пространства', ar: 'تدقيق تجويف السقف ونظام التحكم' },
          text: { uk: 'Фіксуємо глибину під плитою для плоских драйверів і вибираємо тип бази під кожну кімнату.', en: 'Check gypsum drop clearance carefully around AC ducts before ordering flush-mount ceiling boxes.', ru: 'Сверяем трассы кондиционирования и высоту опусков ГКЛ, чтобы чаши сошлись ровно с уровнем потолка.', ar: 'مراجعة عمق السقف المستعار مع مجاري التكييف لضمان تساوي القواعد الغاطسة تماماً.' },
        },
        {
          title: { uk: 'Замовлення у Мюнхені та поділ відгрузки', en: 'Factory Ordering & Early Rough-In Ship', ru: 'Заказ в Мюнхене и ранняя подача закладных', ar: 'الطلب في ميونخ وشحن القواعد التأسيسية' },
          text: { uk: 'Стельові монтажні рами надсилаємо одразу до робіт із гіпсокартоном.', en: 'Dispatch ceiling housings early during rough-in while main optical rings travel safely near final finishes.', ru: 'Монтажные боксы едут на объект до шпаклёвки, а кольца и оптика — перед финишным монтажом.', ar: 'نورد العلب السقفية أولاً لأعمال الجبس، ثم تصل الحلقات الضوئية والزجاج عند جاهزية الموقع.' },
        },
        {
          title: { uk: 'Доставка в Дубай і митниця', en: 'Customs Handling & Dust-Free Storage', ru: 'Доставка в Дубай и бережное хранение', ar: 'التخليص الجمركي والتخزين النظيف' },
          text: { uk: 'Приймаємо вантаж в ОАЕ та тримаємо делікатні лінзи до завершення малярних робіт.', en: 'Safeguard matte metallic finishes from abrasive plaster dust until final villa clean finishes.', ru: 'Храним оптику на охраняемом сухом складе до финала генеральной уборки.', ar: 'حفظ العدسات والتشطيبات المطفية بعيداً عن الغبار في مستودع مبرد حتى تنظيف الفيلا.' },
        },
        {
          title: { uk: 'Підвішування, тестування жестів і здача', en: 'Leveling & Occhio Air Calibration', ru: 'Монтаж, настройка жестов и Occhio Air', ar: 'التركيب ومعايرة الإيماءات والبرمجة' },
          text: { uk: 'Виставляємо висоту підвісів Mito, синхронізуємо групові сцени й тестуємо сенсори жестів.', en: 'Balance drop lengths, verify clean upward light washing and pair gesture + smartphone scenes.', ru: 'Регулируем длину тросов, проверяем сенсоры рук и объединяем группы в единые сценарии.', ar: 'ضبط ارتفاعات التعليق واختبار حساسات اليد وبرمجة مجموعات الإضاءة عبر الجداريات والتطبيق.' },
        },
      ],
    },
    alternativeSlugs: ['flos', 'artemide', 'lutron'],
    relatedServices: ['procurement', 'engineering-systems', 'interior-design'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { uk: 'Ви є офіційним дилером Occhio у Дубаї?', en: 'Is The Wall Building an official Occhio flagship dealer?', ru: 'Вы официальный дилер или салон Occhio в Дубае?', ar: 'هل شركتكم وكيل رسمي أو صالة عرض لعلامة Occhio؟' },
        a: {
          uk: 'Ні, ми не заявляємо статус офіційного дилера. Ми виступаємо незалежною будівельно-інжиніринговою компанією повного циклу: підбираємо рішення під проєкт, організовуємо закупівлю в Європі, логістику й точне встановлення.',
          en: 'No. We operate as an independent full-cycle construction and procurement studio without claiming official dealership status—coordinating specification, genuine sourcing and turnkey site installation.',
          ru: 'Нет. Мы не заявляем статус официального дилера — как независимый подрядчик строительства и комплектации, мы подбираем решения по проекту, обеспечиваем поставку оригинальных изделий, монтаж и настройку сцен в Дубае.',
          ar: 'لا ندّعي صفة الوكيل الرسمي؛ نعمل كمقاول هندسي وبناء وتوريد مستقل نوفر المواصفات والشراء المباشر والشحن والتركيب الدقيق لمنتجات Occhio ضمن مشروعكم في دبي.',
        },
      },
      {
        q: { uk: 'У чому різниця між вбудованою базою "flat" та накладною "up" при монтажі?', en: 'When do we choose Occhio "flat" vs "up" mounting bases?', ru: 'Как выбрать потолочное основание "flat" или "up"?', ar: 'متى نختار القاعدة الغاطسة "flat" أو الظاهرة "up"؟' },
        a: {
          uk: 'База «flat» монтується у гіпсокартон без видимої чаші (драйвер ховається над стелею, і потрібен проріз ще до фарбування). Варіант «up» ставиться безпосередньо на готову стелю або бетон без порожнини за перекриттям.',
          en: 'The flush "flat" housing sits recessed inside gypsum before painting with its driver concealed overhead, while the compact "up" surface housing installs directly onto finished concrete ceilings cleanly.',
          ru: 'База «flat» заподлицо скрывает блок питания за гипсокартоном (нужна ранняя врезка до финишной покраски), а накладная «up» компактно ставится прямо на бетонное перекрытие без опуска.',
          ar: 'تُركب قاعدة "flat" داخل الجبس مع إخفاء المحول وتجهيز الفتحة قبل الدهان، بينما تُثبت "up" الأنيقة مباشرة فوق الأسقف الخرسانية الجاهزة دون تجويف عميق.',
        },
      },
      {
        q: { uk: 'Чи сумісний Occhio з настінними вимикачами KNX / Lutron?', en: 'Can Occhio lighting integrate smoothly with villa KNX or Lutron keypads?', ru: 'Можно ли привязать Occhio к существующей системе KNX / Lutron на вилле?', ar: 'هل يمكن ربط إضاءة Occhio بمفاتيح KNX أو Lutron الجدارية؟' },
        a: {
          uk: 'Так. Залежно від проєкту ми комплектуємо світильники під шинні DALI-шлюзи для KNX або синхронізуємо через контрольні модулі Occhio Air.',
          en: 'Yes — depending on your automation architecture, we specify DALI-ready versions integrated straight into KNX/Lutron panels or pair wireless scene gateways cleanly.',
          ru: 'Да. Мы заранее выбираем версии под проводной шлюз DALI для связки с KNX/Lutron, либо дополняем систему интерфейсами управления Occhio Air.',
          ar: 'نعم، نحدد نسخ DALI السلكية للربط المباشر مع لوحات KNX أو Lutron أو نستخدم بوابات الربط الذكية وفق تصميم الأتمتة بالفيلا.',
        },
      },
    ],
  },

  lutron: {
    id: 'brand-lutron',
    slug: 'lutron',
    code: '16',
    name: 'Lutron',
    aliases: ['Lutron', 'Лутрон', 'لوترون'],
    publicationStatus: 'published',
    category: 'lighting',
    categories: ['lighting', 'smart-home'],
    founded: '1961',
    country: { uk: 'США', en: 'United States', ru: 'США', ar: 'الولايات المتحدة' },
    origin: {
      uk: 'Куперсбург (Пенсільванія), США · Засновано в 1961 р.',
      en: 'Coopersburg (Pennsylvania), USA · Founded 1961',
      ru: 'Куперсбург (Пенсильвания), США · Основано в 1961 г.',
      ar: 'كوبرسبورغ (بنسلفانيا)، الولايات المتحدة · تأسست عام 1961',
    },
    leadTime: {
      uk: '8–12 тижнів (комплект процесорів, клавіш і карнизів під обʼєкт)',
      en: '8–12 weeks custom keypad engraving, shades & processors',
      ru: '8–12 недель (процессоры, гравировка клавиш и шторы в ОАЭ)',
      ar: '8–12 أسبوعاً للمعالجات ونقش المفاتيح والستائر الآلية',
    },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: {
      uk: {
        title: 'Системи керування світлом і шторами Lutron у Дубаї (HomeWorks, Palladiom) | The Wall Building',
        description: 'Проєктування щитів димування Lutron HomeWorks QSX, дизайнерських панелей Palladiom та Alisse, тихих моторизованих штор Sivoia і пусконаладка в Дубаї.',
      },
      en: {
        title: 'Lutron HomeWorks QSX, Palladiom & Sivoia Shades in Dubai | The Wall Building',
        description: 'Complete MEP lighting control engineering, brass Alisse/Palladiom keypads, silent Sivoia drapery tracks and DALI commissioning across Dubai villas.',
      },
      ru: {
        title: 'Умный свет и шторы Lutron в Дубае — HomeWorks QSX, Palladiom, Sivoia',
        description: 'Проектирование, сборка щитов, поставка панелей Palladiom / Alisse и бесшумных моторизованных карнизов Sivoia QS с пусконаладкой Lutron HomeWorks в Дубае.',
      },
      ar: {
        title: 'توريد وبرمجة أنظمة Lutron للتحكم بالإضاءة والستائر في دبي (HomeWorks / Palladiom)',
        description: 'هندسة لوحات التعتيم ومفاتيح Palladiom وAlisse ومسارات الستائر الصامتة Sivoia ونظام HomeWorks QSX المتكامل لفلل دبي.',
      },
    },
    heroTitle: {
      uk: 'Lutron — еталонне димування, панелі Palladiom і безшумні штори в Дубаї',
      en: 'Lutron — architectural dimming & silent shading controls in Dubai',
      ru: 'Lutron — архитектурное управление светом и шторами в Дубае',
      ar: 'Lutron — هندسة التعتيم المثالي والستائر الصامتة في دبي',
    },
    heroText: {
      uk: 'Проєктуємо топологію HomeWorks QSX за стандартами DEWA, готуємо ніші під тихі моторизовані штори Sivoia й налаштовуємо безшовне димування без мерехтіння з латунних клавіш Alisse.',
      en: 'We engineer HomeWorks QSX panel schedules compliant with DEWA regulations, frame concealed Sivoia shade pockets and commission flicker-free scenes across Palladiom and Alisse wall keypads.',
      ru: 'Создаём единый нервный центр освещения и солнцезащиты виллы: от ниш скрытых карнизов Sivoia и щитов диммирования 230V до гравировки латунных кнопок Alisse и Palladiom на нескольких языках.',
      ar: 'نصمم وننفذ منظومة الإضاءة والستائر المتكاملة للفيلا: من تجاويف مسارات Sivoia الصامتة ولوحات HomeWorks إلى نقش أزرار Alisse وPalladiom وبرمجتها حسب نمط الحياة.',
    },
    history: {
      heading: {
        uk: 'Винахідники твердотілого димера (1961): тиша, плавність та надійність',
        en: 'Inventors of the solid-state dimmer (1961)',
        ru: 'С 1961 года: абсолютная плавность света и бесшумный ход штор',
        ar: 'مبتكرو مفتاح التعتيم الحديث منذ عام 1961',
      },
      lead: {
        uk: 'Заснована у 1961 році Джоелом та Рут Спіра після винаходу першого напівпровідникового димера, компанія Lutron стала світовим стандартом архітектурного керування світлом і затіненням.',
        en: 'Founded in 1961 by physicist Joel Spira and Ruth Spira following their invention of the solid-state rotary dimmer, Lutron anchors global luxury lighting control and automated drapery engineering.',
        ru: 'Созданная физиком Джоэлом Спира в 1961 году компания подарила миру современный диммер. Сегодня Lutron HomeWorks — мировой бенчмарк надёжного управления светом и моторизованными шторами.',
        ar: 'تأسست على يد الفيزيائي جويل سبيرا وزوجته روث عام 1961 بعد اختراع أول خافت إضاءة إلكتروني، لتصبح المرجع العالمي للتحكم بالإضاءة والستائر المعمارية.',
      },
      body: {
        uk: 'Для панорамних резиденцій у Дубаї сонцезахисна автоматизація і плавне димування нижче 1% — основа щоденного комфорту. Тихий хід карнизів Sivoia QS дає змогу піднімати й опускати багатометрові важкі штори синхронно на одном рівні без стуку реле у стінах — усі димери виносяться в центральні слаботочні сервери, залишаючи на стінах лише ювелірні латунні або скляні панелі.',
        en: 'Against intense UAE coastal glare, synced Sivoia drapery pockets close multi-meter blackout curtains in whisper silence across uniform hem alignments—shielding Italian upholstery and artwork cleanly. Meanwhile placing noise-free HomeWorks processors and dimming modules inside ventilation-cooled closet panels removes clutter completely from marble walls, leaving only slim Alisse or Palladiom metal keypads.',
        ru: 'В жарком солнце Дубая слаженная работа штор и света критически важна: карнизы Sivoia поднимают тяжёлый бархат и тюль в единую линию совершенно бесшумно, защищая мебель от выгорания, а вынесенные в щит модули убирают «гирлянды» лишних выключателей со стен.',
        ar: 'في مواجهة شمس الإمارات، تنساب ستائر Sivoia بصمت تام وبمستوى موحد لحماية الأثاث والأعمال الفنية من الأشعة؛ بينما تُجمع لوحات التعتيم داخل غرف الخدمات وتبقى على الجدران مفاتيح Palladiom أو Alisse المعدنية النحيفة فقط.',
      },
    },
    collections: [
      {
        code: '01',
        name: { uk: 'HomeWorks QSX (центральне ядро резиденції)', en: 'HomeWorks QSX Architectural Core', ru: 'HomeWorks QSX (система управления домом)', ar: 'نظام HomeWorks QSX المركزي' },
        focus: { uk: 'Плавне димування 0.1%, DALI-2 та DMX512', en: 'Ultra-smooth 0.1% digital dimming & circadian scenes', ru: 'Безмерцательное диммирование до 0,1% и DALI-2', ar: 'تعتيم انسيابي حتى 0.1% دون وميض مع DALI-2' },
        description: {
          uk: 'Ексклюзивна житлова платформа для вілл, що керує тисячами світлових груп, лінійними LED та драйверами з резервуванням процесорів.',
          en: 'Flagship villa lighting engine integrating DALI fixtures, phase-cut lamps, circadian sun-tracking and mobile/keypad logic reliably.',
          ru: 'Высоконадежная платформа вилл, управляющая архитектурным, фасадным и декоративным освещением с едиными сценариями.',
          ar: 'العمود الفقري الذكي لإضاءة الفيلا؛ يدير آلاف النقاط الضوئية وتوقيت شروق الشمس وغروبها تلقائياً.',
        },
      },
      {
        code: '02',
        name: { uk: 'Клавіатури Palladiom та Alisse (дизайн інтерʼєру)', en: 'Palladiom & Alisse Signature Keypads', ru: 'Выключатели и панели Alisse / Palladiom', ar: 'مفاتيح Palladiom وAlisse المعمارية' },
        focus: { uk: 'Матова латунь ручної поліровки, скло та термостат', en: 'Handcrafted solid brass plates & flush minimalist buttons', ru: 'Латунь ручной полировки, кнопки с подсветкой гравировки', ar: 'نحاس مصقول يدوياً وحفر ليزري مضيء' },
        description: {
          uk: 'Надтонкі гравіровані кнопкові панелі з підсвічуванням тексту («Morning», «Dinner», «All Off») в єдиному стилі з фурнітурою вілли.',
          en: 'Custom laser-engraved backlit wall stations in Champagne Brass, Champagne Aluminum or Obsidian Glass matching hardware trim.',
          ru: 'Панели со скрытой рамкой и мягкой подсветкой гравировки на английском или арабском языке без выступающих заусенцев.',
          ar: 'لوحات مفاتيح نحاسية أو زجاجية فائقة الرقة محفورة بالليزر ومضاءة بهدوء باللغتين الإنجليزية أو العربية.',
        },
      },
      {
        code: '03',
        name: { uk: 'Sivoia QS та карнизи Palladiom (сонцезахист)', en: 'Sivoia QS & Palladiom Wire-Free/Wired Shades', ru: 'Шторные системы Sivoia QS и Palladiom', ar: 'أنظمة ستائر Sivoia QS وPalladiom' },
        focus: { uk: 'Тиша 38 дБА й ідеальна синхронізація низу полотен', en: 'Ultra-quiet synchronized rolling, Roman & drapery tracks', ru: 'Бесшумный ход (<38 дБА) и синхронное закрытие проёмов', ar: 'هدوء استثنائي وتزامن تام لحركة الستائر' },
        description: {
          uk: 'Електричні карнизи для двоярусних штор, рулонні прозорі екрани й блекаут-ролети висотою до 5–6 метрів у панорамних вітражах.',
          en: 'Precision motorized curtain tracks and solar screen shades handling double-height villa windows uniformly.',
          ru: 'Скрытые карнизы для тяжёлых тканей и двойных портьер с идеальным примыканием без просветов.',
          ar: 'مسارات ستائر صامتة تتحمل الأقمشة الثقيلة والنوافذ المزدوجة الارتفاع حتى 5-6 أمتار بتوازن فائق.',
        },
      },
    ],
    materialsAndTech: {
      heading: {
        uk: 'Електричні щити DEWA та підготовка ніш штор',
        en: 'DEWA Panel Safety & Concealed Pocket Framing',
        ru: 'Техническая интеграция щитов и шторных карманов',
        ar: 'لوحات التوزيع DEWA وتجهيز تجاويف الستائر',
      },
      intro: {
        uk: 'Правильне поєднання кабельної інфраструктури з типом навантажень виключає мерехтіння світлодіодів та шум шторних моторів.',
        en: 'Proper wire-to-load matching, panel cooling and concealed pocket dimensions guarantee noiseless, reliable performance.',
        ru: 'Грамотный расчёт кабеля, вентиляции серверных шкафов и ширины шторных ниш гарантирует безупречную работу десятилетиями.',
        ar: 'التخطيط الصحيح لتمديدات الكابلات وتبريد لوحات التحكم وأبعاد تجاويف الستائر يضمن أداءً صامتاً يدوم لعقود.',
      },
      specs: [
        {
          label: { uk: 'Розміри шторних ніш у гіпсокартоні', en: 'Sivoia Pocket Recess Sizing', ru: 'Глубина и ширина ниши под шторы', ar: 'أبعاد تجاويف الستائر في الجبس' },
          value: { uk: 'Визначаємо чисту ширину кишені (220–260 мм для 2 рядів) і кабель живлення QS заздалегідь.', en: 'Coordinate 220–260 mm ceiling channel pockets cleanly prior to drywall closure for twin sheer + blackout tracks.', ru: 'Закладываем ширину ниши под двойной карниз (тюль + блэкаут) и подводим питание к окну ещё до штукатурки.', ar: 'حجز عمق تجويف 220–260 ملم لستائر التول والعازل المزدوجة مع توصيل كابل التغذية قبل اللياسة.' },
        },
        {
          label: { uk: 'Тест сумісності навантажень і драйверів', en: 'Fixture Load & Driver Testing', ru: 'Тест совместимости ламп и диммеров', ar: 'اختبار توافق المحولات مع التعتيم' },
          value: { uk: 'Кожна декоративна люстра перевіряється за типом навантаження (DALI vs ELV/MLV), щоб не було ривків.', en: 'Test third-party chandelier LEDs directly against HomeWorks modules before locking load circuits.', ru: 'Проверяем паспорта всех дизайнерских светильников заранее, выбирая между DALI и фазным диммером.', ar: 'مراجعة مواصفات كل ثريا ديكورية لاختيار التعتيم المناسب (DALI أو Phase) دون أي اهتزاز.' },
        },
        {
          label: { uk: 'Британські та безрамкові монтажні коробки', en: 'UK/Square & Flush Backboxes', ru: 'Монтажные подрозетники Alisse / Palladiom', ar: 'علب التثبيت الجدارية للوحة المفاتيح' },
          value: { uk: 'Монтуємо оригінальні монтажні підрозетники Lutron точно у площині каменю чи штукатурки.', en: 'Install factory flush masonry/drywall backboxes perfectly plumb in travertine slabs prior to stone polishing.', ru: 'Выставляем оригинальные пластиковые/металлические коробки строго в ноль по камню и стенам.', ar: 'تثبيت العلب الأصلية بمستوى متساوٍ تماماً داخل ألواح الحجر قبل صقلها النهائي.' },
        },
        {
          label: { uk: 'Серверні шафи з охолодженням', en: 'Ventilated Lighting Panel Cabinets', ru: 'Охлаждение щитов освещения (DEWA)', ar: 'تبريد لوحات التحكم في غرف الخدمات' },
          value: { uk: 'Проєктування силових шаф у сервісній зоні вілли з автоматикою захисту за нормами DEWA.', en: 'Design central DIN-rail enclosure spacing inside climate-ventilated utility closets complying with Dubai codes.', ru: 'Собираем щиты по нормам DEWA с запасом теплоотвода и маркировкой каждой линии света.', ar: 'تجميع لوحات توزيع متوافقة مع هيئة كهرباء ومياه دبي (DEWA) داخل غرف مكيفة.' },
        },
      ],
    },
    applications: {
      heading: {
        uk: 'Сценарії впровадження Lutron на віллах у Дубаї',
        en: 'Living scenarios transformed in Dubai homes',
        ru: 'Сценарии автоматизации в премиальных объектах',
        ar: 'تطبيقات نظام Lutron في عقارات دبي',
      },
      intro: {
        uk: 'Єдина філософія комфорту: жодних складних інструкцій — лише 3–4 зрозумілі сценарії на кнопці в кожному приміщенні.',
        en: 'Intuitive architecture: uncluttered walls paired cleanly with astronomical sun-clock shade schedules.',
        ru: 'На стене всего одна-две элегантные клавиши со знакомыми сценами вместо блоков из шести разрозненных кнопок.',
        ar: 'جدران أنيقة خالية من التكدس مع مفاتيح بسيطة تضم سيناريوهات الحياة اليومية ومؤقت شروق وغروب أوتوماتيكي.',
      },
      spaces: [
        {
          title: { uk: 'Парадні вітальні із двоповерховими вітражами', en: 'Solar-Automated Double-Height Views', ru: 'Автоматизация высоких панорамных штор', ar: 'التحكم بالستائر للواجهات الزجاجية المرتفعة' },
          text: { uk: 'Астрономічний таймер автоматично опускає тюль під кутом полуденного сонця у Дубаї, зберігаючи прохолоду в домі.', en: 'Astronomical solar tracking lowers sheer blinds gracefully across afternoon west sun, cutting HVAC cooling loads noticeably.', ru: 'Шторы самостоятельно перекрывают жёсткое полуденное солнце, экономя ресурс кондиционеров и защищая паркет.', ar: 'تنخفض الستائر تلقائياً عند اشتداد شمس الظهيرة لتقليل الحمل الحراري وحماية الباركيه والأثاث.' },
        },
        {
          title: { uk: 'Спальня з функцією «All Off» і тихим ранком', en: 'Single-Touch Master Bedside Controls', ru: 'Кнопка «Выключить всё» у кровати', ar: 'مفتاح الإطفاء الشامل وسيناريو الصباح' },
          text: { uk: 'Одне натискання біля ліжка вимикає світло у всьому будинку та переводить коридори в мʼякий нічний режим.', en: 'One tactile brass press switches off entire house lighting while bringing low walkway step paths to 5% glow.', ru: 'Одним нажатием гаснет весь этаж и активируется ночная подсветка пути в ванную на уровне 3–5%.', ar: 'بضغطة واحدة يُطفأ كامل البيت وتبقى إنارة الممرات الليلية بنسبة خافتة 5%.' },
        },
        {
          title: { uk: 'Кінотеатри, тераси і домашні СПА', en: 'Cinema, Poolscape & Landscape Linking', ru: 'Синхронизация кинозалов и ландшафта', ar: 'ربط السينما المنزلية وإضاءة الحدائق' },
          text: { uk: 'Звʼязка освітлення сцен із медіаконтролерами (Crestron/Control4) для плавного переходу до перегляду.', en: 'Couples cleanly over IP with Savant/Crestron cinema processors so wall sconces dim smoothly over 6 seconds.', ru: 'Плавный уход света в кинозале и активация контурной подсветки бассейна на закате в ОАЭ.', ar: 'تعتيم انسيابي متزامن مع تشغيل السينما المنزلية وتشغيل إنارة المسبح والحديقة تلقائياً عند الغروب.' },
        },
      ],
    },
    dubaiProcurement: {
      heading: {
        uk: 'Повний цикл інженерії Lutron у Дубаї',
        en: 'Engineering, shipping & commissioning workflow',
        ru: 'Этапы проектирования, поставки и пусконаладки',
        ar: 'مسار الهندسة والتوريد والبرمجة في دبي',
      },
      intro: {
        uk: 'Беремо весь шлях від розподілу кабелів DALI і щитів DEWA до кастомізованого гравіювання клавіш та фінального програмування.',
        en: 'Complete turnkey workflow spans cable schedules, shielded QS panels, motorized roller measurement, engraving approval and site commissioning.',
        ru: 'От кабельной матрицы на этапе черновой стройки до гравировки латунных пластин и настройки сцен при заселении.',
        ar: 'من جدول التمديدات الكهربائية وتجميع اللوحات إلى نقش اللوحات المعدنية وضبط التعتيم والستائر عند التسليم.',
      },
      inclusions: [
        { uk: 'Таблиця навантажень і кабельна топологія QS/DALI', en: 'Full QS/DALI load matrix & cabling blueprint', ru: 'Таблица нагрузок, сечения кабеля и адресация щитов', ar: 'مصفوفة الأحمال وتمديدات كابلات QS/DALI' },
        { uk: 'Узгодження гравірування і зразків металу Alisse/Palladiom', en: 'Engraving typography & brass finish approval', ru: 'Согласование текстов гравировки и оттенков металла клавиш', ar: 'اعتماد نصوص النقش وألوان النحاس للمفاتيح' },
        { uk: 'Точний лазерний замір шторних прорізів і тканин', en: 'Shading pocket laser sizing & fabric curation', ru: 'Замер окон для штор Sivoia и подбор тканей солнцезащиты', ar: 'الرفع الليزري للنوافذ واختيار أقمشة الستائر العازلة' },
        { uk: 'Пусконаладка, програмування і навчання власника', en: 'Full QSX programming, balancing & handover', ru: 'Программирование сцен в HomeWorks QSX и обучение хозяев', ar: 'البرمجة الكاملة على QSX وتدريب الملاك على المشاهد' },
      ],
      steps: [
        {
          title: { uk: 'Проєктування щитів та закладання трас', en: 'Panel Layout & Low-Voltage Rough-In', ru: 'Проектирование щитов и прокладка шин', ar: 'تصميم اللوحات وتمديد الخطوط' },
          text: { uk: 'Передаємо електрикам схеми безпомилкового зʼєднання «зірка» до щита і прокладання контрольної шини QS.', en: 'Issue star-wiring load guides and shielded QS low-voltage bus loops cleanly before wall closing.', ru: 'Контролируем разделение линий света, трассировку кабелей QS и глубину ниш штор.', ar: 'الإشراف على تمديد كابلات الأنظمة الذكية وحفر التجاويف الجدارية بدقة.' },
        },
        {
          title: { uk: 'Підтвердження оздоблень, гравірувань та тканин штор', en: 'Engraving & Shading Fabric Lock', ru: 'Заказ оборудования и гравировка клавиш', ar: 'إصدار الطلب ونقش اللوحات والأقمشة' },
          text: { uk: 'Узгоджуємо кожний напис на клавіатурах і виконуємо контрольний замір штор після віконного скління.', en: 'Finalize bespoke bilingual/English keypad engraving proofs and laser-measure glazing spans post-glazing.', ru: 'Утверждаем шрифт гравировки кнопок, собираем щиты и измеряем проёмы после установки окон.', ar: 'تأكيد نصوص النقش وأخذ مقاسات الستائر بالليزر بعد تركيب الزجاج الخارجي.' },
        },
        {
          title: { uk: 'Складання щитів, імпорт та передмонтаж на обʼєкті', en: 'Panel Termination & Motor Fitment', ru: 'Сборка щитов в Дубае и установка карнизов', ar: 'تركيب اللوحات ومسارات الستائر بالموقع' },
          text: { uk: 'Монтуємо сервісні шафи і тихі карнизи Sivoia у підготовлені гіпсокартонні кишені.', en: 'Dress central utility racks neatly and fit whisper-silent tracks smoothly prior to fabric hanging.', ru: 'Коммутируем модули в сервисной и крепим моторизованные рельсы до этапа чистовой уборки.', ar: 'توصيل وحدات التعتيم باللوحات وتثبيت مسارات Sivoia قبل تعليق الأقمشة.' },
        },
        {
          title: { uk: 'Фінальне програмування та здавання сценаріїв', en: 'Scene Programming & Soft-Dimming Test', ru: 'Пусконаладка сцен света и штор', ar: 'البرمجة النهائية ومعايرة السطوع والحركة' },
          text: { uk: 'Прописуємо настрій кімнат, калібруємо мінімальний поріг LED без тремтіння та підʼєднуємо застосунок.', en: 'Eliminate low-level LED flicker cleanly, synchronize drapery hems evenly and hand over mobile control.', ru: 'Проверяем плавный розжиг всех лент и выравниваем нижнюю кромку штор по миллиметру.', ar: 'معايرة أقل مستويات التعتيم دون أي ارتعاش ومطابقة توقف الستائر بدقة وتسليم التطبيق.' },
        },
      ],
    },
    alternativeSlugs: ['occhio', 'flos', 'artemide'],
    relatedServices: ['engineering-systems', 'procurement', 'interior-design'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { uk: 'Ви є офіційним інтегратором чи дилером Lutron?', en: 'Is The Wall Building an official Lutron dealer?', ru: 'Являетесь ли вы официальным дилером Lutron?', ar: 'هل The Wall Building وكيل رسمي لعلامة Lutron؟' },
        a: {
          uk: 'Ні, ми не заявляємо статус офіційного дилера. Як незалежна будівельно-інжинірингова компанія ми виконуємо повний комплекс проєктування, закупівлі обладнання за вашим проєктом, прокладання шин, монтажу та налаштування системи в Дубаї.',
          en: 'No. We operate independently as a full-cycle construction, MEP engineering and procurement firm without claiming official dealer status—managing design blueprints, genuine hardware procurement and turnkey commissioning.',
          ru: 'Нет. Мы не заявляем статус официального дилера — работаем как независимая строительно-инжиниринговая компания, обеспечивая проектирование щитов, закупку оригинального оборудования по проекту, монтаж карнизов и программирование системы в Дубае.',
          ar: 'لا ندّعي صفة الوكيل التجاري الرسمي؛ نعمل كمقاول هندسي وبناء متكامل ومستقل لتصميم اللوحات وتوريد الأجهزة الأصلية والستائر والبرمجة في دبي.',
        },
      },
      {
        q: { uk: 'Чому настінні клавіатури Lutron вимагають планування ще на етапі блоків і штукатурки?', en: 'Why must Lutron backboxes and cabling be mapped before plastering?', ru: 'Почему кабели и коробки под клавиши Lutron нужно закладывать в самом начале ремонта?', ar: 'لماذا يجب تأسيس كابلات وعلب Lutron منذ بداية التشطيب؟' },
        a: {
          uk: 'У класичній схемі живлення світильників дроти йдуть до щитка «зіркою» безпосередньо в демпфери, а на кнопки ведеться лише тонка низьковольтна шина даних — переробити це після фарбування стін майже неможливо.',
          en: 'Because loads pull back straight to remote server room cabinets (star topology) while low-voltage data loops feed wall stations—rewiring finished stone or plaster walls later is disruptive.',
          ru: 'Все группы освещения в HomeWorks сводятся напрямик в центральный щит (топология «звезда»), а к выключателям прокладывается слаботочная шина — поэтому трассировку важно заложить на этапе черновой электрики.',
          ar: 'لأن كافة أحمال الإضاءة تُجمع مباشرة في لوحات الخدمات المركزية بينما يصل لمفاتيح الغرف كابل بيانات منخفض الجهد فقط، مما يستدعي تأسيسه قبل اللياسة وتكسية الرخام.',
        },
      },
      {
        q: { uk: 'Чи сумісна гравіровка клавіатур Alisse з арабською мовою?', en: 'Do Alisse & Palladiom wall keypads support English and Arabic engraving?', ru: 'Возможна ли двуязычная или арабская гравировка на клавишах Lutron?', ar: 'هل يدعم النقش على مفاتيح Lutron اللغة العربية والإنجليزية؟' },
        a: {
          uk: 'Так, на металевих пластинах можна замовляти чисту лазерну підсвічувану гравіровку англійською, арабською або у вигляді лаконічних інтуїтивних іконок.',
          en: 'Yes — factory laser-engraving accommodates crisp English typography, Arabic labels or clean architectural symbols per project suite.',
          ru: 'Да, кнопки заказываются с индивидуальной подсветкой надписей на английском, арабском языке или минималистичными пиктограммами сцен.',
          ar: 'نعم، تتوفر لوحات المفاتيح بنقش ليزري مضيء باللغة العربية أو الإنجليزية أو بالرموز المعمارية البسيطة حسب اختياركم.',
        },
      },
    ],
  },
}

export default { ...brandsMap, ...batchLt2a, ...batchLt2b }

// Detailed 4-language editorial data for Furniture Hardware published brands (Stage 1: Grass; Stage 3: Salice..Sugatsune)
import batchFh3a from './batches/fh-3a.js'

const brandsMap = {
  grass: {
    id: 'brand-grass',
    slug: 'grass',
    code: '20',
    name: 'Grass',
    aliases: ['Grass', 'GRASS', 'Грасс', 'غراس'],
    publicationStatus: 'published',
    category: 'furniture-hardware',
    categories: ['furniture-hardware'],
    founded: '1948',
    country: { uk: 'Австрія', en: 'Austria', ru: 'Австрия', ar: 'النمسا' },
    origin: {
      uk: 'Гьохст (Форарльберг), Австрія · Засновано в 1948 р.',
      en: 'Höchst (Vorarlberg), Austria · Founded 1948',
      ru: 'Хёхст (Форарльберг), Австрия · Основано в 1948 г.',
      ar: 'هوخست (فورارلبرغ)، النمسا · تأسست عام 1948',
    },
    leadTime: {
      uk: '4–8 тижнів (у межах нашого виробництва столярки або окремою комплектацією)',
      en: '4–8 weeks integrated within bespoke joinery or bulk UAE supply',
      ru: '4–8 недель в цикле изготовления мебели или прямой поставкой',
      ar: '4–8 أسابيع ضمن دورة تصنيع النجارة أو التوريد المباشر بدبي',
    },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: {
      uk: {
        title: 'Меблева фурнітура Grass у Дубаї — Vionaro, Tiomos, Kinvaro | The Wall Building',
        description: 'Поставка й інтеграція австрійської фурнітури Grass для кухонь і гардеробних у Дубаї: ультратонкі ящики Vionaro, петлі Tiomos та підйомники Kinvaro.',
      },
      en: {
        title: 'Grass Movement Systems (Vionaro & Tiomos) for Dubai Joinery | The Wall Building',
        description: 'CNC fabrication, sourcing and turnkey joinery installation with Austrian Grass Vionaro V8/V13 metal drawers, Tiomos hinges and Kinvaro lifts in Dubai.',
      },
      ru: {
        title: 'Фурнитура Grass в Дубае — системы выдвижения Vionaro и петли Tiomos',
        description: 'Комплектация элитных кухонь и гардеробных в Дубае австрийской фурнитурой Grass: тонкостенные ящики Vionaro V8/V13, петли Tiomos и направляющие Dynapro.',
      },
      ar: {
        title: 'إكسسوارات ومفصلات الأثاث Grass النمساوية في دبي (Vionaro وTiomos)',
        description: 'توريد ودمج أنظمة حركة الأثاث والمطابخ النمساوية من Grass مثل أدراج Vionaro النحيفة ومفصلات Tiomos وأذرع Kinvaro في دبي.',
      },
    },
    heroTitle: {
      uk: 'Grass — австрійські тонкостінні ящики Vionaro й механіка руху в Дубаї',
      en: 'Grass — Austrian precision Vionaro drawers & Tiomos hinges in Dubai',
      ru: 'Grass — тонкостенная австрийская кинематика Vionaro и Tiomos в Дубае',
      ar: 'Grass — هندسة الأدراج النحيفة Vionaro ومفصلات Tiomos في دبي',
    },
    heroText: {
      uk: 'Використовуємо та постачаємо австрійську фурнітуру Grass (Vionaro V8/V13, Dynapro, Tiomos і Kinvaro) для авторських кухонь, гардеробних та тумб під умивальники в резиденціях ОАЕ.',
      en: 'We engineer CNC custom kitchens and walk-in islands around ultra-slim 8 mm / 13 mm Grass Vionaro drawers, Tiomos soft-close hinges and Dynapro concealed slides.',
      ru: 'Проектируем и изготавливаем премиальную мебель с австрийской механикой Grass: ровные вертикальные борта Vionaro 8–13 мм, бесшумные петли Tiomos и направляющие до 70 кг.',
      ar: 'نصمم وننفذ المطابخ وغرف الملابس الفاخرة بآليات Grass النمساوية من جدران أدراج Vionaro النحيفة بسمك 8-13 ملم ومفصلات Tiomos وسكك Dynapro.',
    },
    history: {
      heading: {
        uk: 'Інженерія руху з Форарльберга з 1948 року',
        en: 'Motion engineering crafted in Vorarlberg since 1948',
        ru: 'С 1948 года: точность австрийских механизмов из Форарльберга',
        ar: 'منذ عام 1948: دقة الحركة النمساوية من فورارلبرغ',
      },
      lead: {
        uk: 'Заснована в 1948 році в Гьохсті (Австрія), компанія Grass стала одним із світових лідерів прецизійної фурнітури, вивівши в індустрію приховані напрямні, монолітні боковини Vionaro й високоточні петлі Tiomos.',
        en: 'Established in 1948 in Höchst, Vorarlberg, Grass pioneered modern concealed cabinet hardware—bridging sculptural minimal geometry with heavy-duty Austrian mechanics.',
        ru: 'С 1948 года предприятие в австрийском Форарльберге разрабатывает механизмы, на которых держатся самые престижные европейские кухни: от строгих прямых боковин Vionaro до сверхточных петель Tiomos.',
        ar: 'منذ تأسيسها عام 1948 في النمسا، تقود Grass ابتكارات آليات الحركة المخفية في الخزائن الأوروبية الفاخرة بدءاً من أدراج Vionaro وحتى مفصلات Tiomos.',
      },
      body: {
        uk: 'Особлива цінність систем Grass для інтерʼєрів Дубая — рекордне співвідношення корисного внутрішнього простору до товщини стінки ящика: металеві боковини Vionaro V8 (товщиною лише 8 мм із суцільної сталі!) дають відчуття ювелірної архітектурності й ідеально поєднуються з камʼяними або скляними фасадами кухонь і гардеробних.',
        en: 'In bespoke villa closets and show kitchens across Dubai, internal storage efficiency meets visual lightness through the razor-slim 8 mm solid steel Vionaro V8 drawer wall—eliminating plastic caps cleanly while sliding on high-load Dynapro undermount runners.',
        ru: 'Особая ценность систем Grass в дизайнерской мебели — уникально тонкий и абсолютно ровный вертикальный борт Vionaro (13 мм и даже цельностальной V8 толщиной 8 мм без единой пластиковой заглушки) на проверенных направляющих Dynapro.',
        ar: 'تتجلى روعة أنظمة Grass في جدار درج Vionaro V8 الفولاذي فائق النحافة بسمك 8 ملم فقط دون أي أغطية بلاستيكية مرئية، محمولاً على سكك Dynapro الفولاذية شديدة التحمل.',
      },
    },
    collections: [
      {
        code: '01',
        name: { uk: 'Vionaro & Vionaro V8 / V13 (тонкі металеві ящики)', en: 'Vionaro V8 / V13 Metal Drawer Platforms', ru: 'Vionaro / Vionaro V8 (супертонкий борт 8 мм)', ar: 'أنظمة أدراج Vionaro V8 وV13 النحيفة' },
        focus: { uk: 'Абсолютно пряма геометрія без видимих кришок регулювання', en: 'Cubist 90° edges with concealed inside/underside adjustment', ru: 'Монолитные боковины 8–13 мм и скрытая регулировка 3D', ar: 'جوانب فولاذية بزاوية قائمة خالية من الأغطية الظاهرة' },
        description: {
          uk: 'Універсальна база для кухонь, гардеробних вітрин і ванних тумб у кольорах Graphite, Stone, Zircon та Silver.',
          en: 'Cubist metal-walled drawers providing clean inner sightlines matched gracefully to dark oak and stone interiors.',
          ru: 'Идеальная прямолинейность внутри ящика в благородных оттенках Graphite, Stone и Silver без пластика.',
          ar: 'جدران أدراج معدنية متصلة بتصميم هندسي حاد باللون الجرافيتي أو الرملي يتناغم مع الجوز والرخام.',
        },
      },
      {
        code: '02',
        name: { uk: 'Tiomos (петлі зі схованим демпфером і 0,9 мм зазором)', en: 'Tiomos Concealed Soft-Close Hinges', ru: 'Tiomos (шарнирные петли с минимальным зазором)', ar: 'مفصلات Tiomos عالية الدقة' },
        focus: { uk: 'Триступеневе регулювання швидкості закривання, тонка фреза', en: 'Integrated 3-stage damper tuning & 0.9 mm gap compatibility', ru: 'Выверенные зазоры от 0,9 мм и регулировка доводчика', ar: 'توافق مع فواصل دقيقة تبدأ من 0.9 ملم وتخميد ثلاثي' },
        description: {
          uk: 'Рекомендовані для важких високих фасадів кухонь, дзеркальних шаф та шпонованих панелей із мінімальним проміжком між дверцятами.',
          en: 'Kinetic hinges allowing tight vertical architectural reveals cleanly across thick marble-clad or heavy solid timber doors.',
          ru: 'Исключают «провал» тяжёлых створок на высоких шкафах до 2,8–3 м и держат чёткий зазор между фасадами.',
          ar: 'تمنع ترهل الأبواب المرتفعة الثقيلة وتحفظ استقامة الفواصل الضيقة بين الواجهات الخشبية والحجرية.',
        },
      },
      {
        code: '03',
        name: { uk: 'Dynapro & Kinvaro (приховані направляючі та підйомники)', en: 'Dynapro Slides & Kinvaro Lift Systems', ru: 'Dynapro (40–70 кг) и подъёмники Kinvaro', ar: 'سكك Dynapro وأذرع الرفع Kinvaro' },
        focus: { uk: 'Механіка Tipmatic без ручок для широких фасадів до 1200 мм', en: 'Synchronized full-extension movement & vertical T-105 lifts', ru: 'Полное синхронизированное выдвижение и плавные откидные системы', ar: 'سحب متزامن كامل وآليات رفع عمودية ناعمة' },
        description: {
          uk: 'Високоресурсна база для висувних полиць гардеробних, масивних ящиків під камʼяні острівні стільниці та верхніх модулів.',
          en: 'Whisper-silent synchronized wood drawer tracks supporting wide luxury vanity and island blocks smoothly.',
          ru: 'Плавный бесшумный ход даже под тяжестью каменного или стеклянного наполнения широких ящиков.',
          ar: 'انزلاق صامت ومتوازن يتحمل الأوزان الثقيلة في الأدراج العريضة وأحواض المغاسل وخزائن المطابخ.',
        },
      },
    ],
    materialsAndTech: {
      heading: {
        uk: 'Точність присаджування на ЧПУ та робота в прибережному кліматі',
        en: 'CNC fabrication precision & coastal hardware resilience',
        ru: 'Присадка на ЧПУ и коррозионная стойкость в Дубае',
        ar: 'الدقة الآلية CNC ومقاومة التآكل في دبي',
      },
      intro: {
        uk: 'Навіть найкращі петлі працюють лише за умови точного проєктування, 3D-присадки на верстаті та дотримання обмежень ваги полотен.',
        en: 'Austrian hardware realizes crisp gap accuracy solely when routed to CAD CNC tolerances and matched cleanly by door weight.',
        ru: 'Фурнитура Grass раскрывает весь ресурс только при точном расчёте рычагов на ЧПУ-станках и соблюдении допусков влажности в ванных.',
        ar: 'تظهر كفاءة مفصلات وسكك Grass بأفضل صورة عند تشغيلها آلياً بمعايير CNC دقيقة واحترام حدود الوزن في الرطوبة.',
      },
      specs: [
        {
          label: { uk: 'Навантаження Dynapro 40 / 70 кг без перекосу', en: '40 kg & 70 kg Heavy-Load Dynapro Rails', ru: 'Нагрузка до 70 кг на пару направляющих', ar: 'تحمل حتى 70 كغ لكل زوج سكك' },
          value: { uk: 'Спеціальні синхронізовані зубчасті передачі дозволяють без заїдань відкривати широкі шухляди шириною до 1,4 м.', en: 'Rack-and-pinion rack stabilization prevents binding even on 1,400 mm wide flatware islands pushed off-center.', ru: 'Синхронизация левой и правой рельсы не даёт широкому ящику перекоситься при открытии за край.', ar: 'مزامنة ميكانيكية تمنع انحراف الأدراج العريضة حتى 140 سم عند سحبها من أحد الأطراف.' },
        },
        {
          label: { uk: 'Vionaro V8 (суцільна сталь без пластику)', en: 'All-Steel V8 Clean Aesthetics', ru: 'Сверхтонкий цельностальной борт V8', ar: 'جدار V8 الفولاذي فائق النحافة' },
          value: { uk: 'Звільняє максимальний корисний обʼєм у шафах під раковинами й у ювелірних островах.', en: 'Slimmer wall profile expands inside net storage capacity across bathroom vanities and watch closets.', ru: 'Увеличивает полезную внутреннюю ширину гардеробных лотков для часов и ювелирных украшений.', ar: 'يزيد المساحة التخزينية الداخلية الفعلية في خزائن المجوهرات والساعات وحمامات الفيلا.' },
        },
        {
          label: { uk: 'Безручкова система Tipmatic Soft-Close', en: 'Mechanical Push-to-Open + Damper', ru: 'Открывание нажатием + доводчик', ar: 'فتح بالضغط مع إغلاق ناعم مدمج' },
          value: { uk: 'Механічне відчинення легким натисканням на фасад із мʼяким плавним доведенням назад — без дротів і моторів.', en: 'Pure mechanical push-to-open plus soft-close damping inside smooth handleless wall cabinetry without wiring.', ru: 'Чистая механика нажатия на фасад с последующей мягкой доводкой без сложной электроники.', ar: 'فتح ميكانيكي بالضغط وإغلاق مخمد بالكامل للأبواب والأدراج الخالية من المقابض بدون توصيلات كهرباء.' },
        },
        {
          label: { uk: 'Точність присаджування на ЧПУ нашого цеху', en: 'Integrated Joinery CAD/CNC Prep', ru: 'Собственная ЧПУ-присадка и сборка', ar: 'تشغيل وحفر بدقة CNC في ورشتنا' },
          value: { uk: 'Переносимо оригінальні шаблони Grass прямо у наші карти розкрою перед запуском меблів.', en: 'Import official Grass 3D CAD boring specifications directly into our cabinetry router toolpaths.', ru: 'При производстве столярки в Дубае фрезеруем отверстия на ЧПУ строго по картам сверловки Grass.', ar: 'إدخال مخططات التثقيب القياسية من Grass مباشرة إلى آلات القطع CNC أثناء تصنيع الخزائن في دبي.' },
        },
      ],
    },
    applications: {
      heading: {
        uk: 'Використання фурнітури Grass на наших обʼєктах',
        en: 'Joinery zones outfitted with Grass in Dubai',
        ru: 'Где мы применяем Grass в проектах',
        ar: 'تطبيقات أنظمة Grass في مشاريع دبي',
      },
      intro: {
        uk: 'Комплектуємо як великі дизайнерські меблеві стінки й кухні, так і приватні бутік-гардеробні на замовлення.',
        en: 'Installed across turnkey villa kitchens, dressing rooms and backlit concealed utility walls.',
        ru: 'От авторских кухонь собственного производства до мастер-гардеробных, винных зон и скрытых барных шкафов.',
        ar: 'من المطابخ المصممة خصيصاً وغرف الملابس الفاخرة إلى خزائن الحمامات والبارات المخفية.',
      },
      spaces: [
        {
          title: { uk: 'Гардеробні кімнати з ящиками Vionaro', en: 'Boutique Closets & Velvet Watch Drawers', ru: 'Гардеробные острова на базе Vionaro', ar: 'جزر غرف الملابس بتقنية Vionaro' },
          text: { uk: 'Графітові ящики з тонкими 8 мм боковинами, шкіряними вкладишами та скляними перегородками.', en: 'Anodized graphite drawer grids framing custom leather valet trays behind low-iron glass fronts.', ru: 'Графитовые боковины с лотками из алькантары, перегородками для ремней и подсветкой внутри секций.', ar: 'أدراج جرافيت نحيفة بسمك 8 ملم مع صواني جلدية وفواصل للساعات والمجوهرات.' },
        },
        {
          title: { uk: 'Шоу-кухні без ручок і технічні зони', en: 'Handleless Island Kitchens & Pantries', ru: 'Минималистичные кухни без ручек', ar: 'مطابخ العرض الحديثة الخالية من المقابض' },
          text: { uk: 'Витривалі 70-кілограмові рейки несуть на собі масивні каструльні ящики та високі висувні колони.', en: 'Heavy-duty 70 kg undermount slides carry stacked stone cookware cleanly across expansive island cabinets.', ru: 'Рельсы 70 кг позволяют без малейшего прогиба выдвигать широкие базы с посудой под столешницей.', ar: 'سكك تتحمل 70 كغ تحمل أواني الطهي الثقيلة بسهولة داخل الجزر العريضة.' },
        },
        {
          title: { uk: 'Ванні консолі та шафи-приховувачі техніки', en: 'Custom Marble Vanities & Pocket Cabinets', ru: 'Подвесные тумбы в ванных комнатах', ar: 'خزائن الحمامات المعلقة تحت الرخام' },
          text: { uk: 'Стійкі напрямні з захистом від вологості та спеціальні вирізи під сифон раковини.', en: 'Compact under-basin drawer cutouts accommodating wall plumbing neatly without compromising stability.', ru: 'Точная механика тумб под тяжелыми мраморными умывальниками в мастер-санузлах.', ar: 'أدراج دقيقة تحت المغاسل الحجرية تتحمل الرطوبة وتتوافق مع مسارات تصريف المياه.' },
        },
      ],
    },
    dubaiProcurement: {
      heading: {
        uk: 'Постачання та впровадження Grass у Дубаї',
        en: 'Specification, CNC integration & UAE delivery',
        ru: 'Комплектация и столярное производство в Дубае',
        ar: 'التوريد والتصنيع الدقيق والتركيب في دبي',
      },
      intro: {
        uk: 'Постачаємо оригінальну австрійську фурнітуру за точним артикулом під проєкт або виготовляємо всю меблеву частину «під ключ» з використанням механізмів Grass.',
        en: 'Supplying exact OEM Grass hardware batches cleanly or integrating them straight into our turnkey joinery production.',
        ru: 'Поставляем оригинальные комплектующие в точном артикуле либо проектируем и собираем всю мебель под ключ в собственном цехе с механикой Grass.',
        ar: 'توريد قطع Grass الأصلية بالكميات والرموز الدقيقة أو دمجها مباشرة ضمن إنتاج ورشة النجارة لدينا في دبي.',
      },
      inclusions: [
        { uk: 'Підбір артикулів під навантаження та товщину фасадів', en: 'OEM SKU load & hinge cup spec schedule', ru: 'Расчёт нагрузок, углов открывания и артикулов фурнитуры', ar: 'حساب الأحمال وزوايا الفتح وأكواد الموديلات' },
        { uk: 'Поставка 100% автентичних механізмів із Австрії', en: 'Direct Austrian sourcing & batch consolidation', ru: 'Закупка и логистика оригинальных систем из Европы', ar: 'تأمين القطع الأصلية من النمسا وتوحيد الشحن' },
        { uk: 'ЧПУ-присадка у власному столярному цеху (або нагляд)', en: 'Precision CNC drilling or contractor QA audits', ru: 'Присадка на ЧПУ и изготовление корпусов мебели', ar: 'التثقيب الآلي CNC وتنفيذ الخزائن والمطابخ' },
        { uk: 'Лазерне регулювання проміжків після збірки', en: 'Laser gap tuning & functional handover', ru: 'Юстировка фасадов в уровень и тест доводчиков', ar: 'ضبط استقامة الواجهات وموازنة الإغلاق الناعم' },
      ],
      steps: [
        {
          title: { uk: 'Специфікація ваги й геометрії фасадів', en: 'Door Weight & Motion Spec Matrix', ru: 'Расчёт нагрузок и спецификация артикулов', ar: 'حساب أوزان الواجهات وإعداد جدول القطع' },
          text: { uk: 'Рахуємо кожний лист каменю чи масиву за площею і густиною, підбираючи правильне зусилля петель і довідників.', en: 'Calculate hinge density and lift-arm tension forces accurately per door leaf size and core weight.', ru: 'Рассчитываем точное количество петель Tiomos и мощность подъёмников Kinvaro для тяжёлых створок.', ar: 'حساب عدد مفصلات Tiomos وقوة أذرع Kinvaro لكل باب وفق ثقله وارتفاعه.' },
        },
        {
          title: { uk: 'Комплектація та прибуття фурнітури в ОАЕ', en: 'OEM Dispatch & Stock Verification', ru: 'Закупка в Австрии и поставка на цех в ОАЭ', ar: 'الشراء من النمسا والتخزين بالموقع' },
          text: { uk: 'Організовуємо доставку повних ящикових комплектів, органайзерів і демпферів без пересорту.', en: 'Batch drawer walls, front brackets and damper clips identically ahead of cabinetry milling.', ru: 'Привозим комплектные наборы боковин, замков и креплений перед раскроем плит.', ar: 'وصول كامل أطقم الأدراج والمقابض الخلفية قبل بدء القص في الورشة.' },
        },
        {
          title: { uk: 'Фрезерування й передзбірка столярних модулів', en: 'CNC Milling & Trial Workshop Assembly', ru: 'Фрезеровка на ЧПУ и контрольная присадка', ar: 'القص والاختبار في الورشة' },
          text: { uk: 'Проводимо точну присадку отворів під шаблон, щоб на віллі монтаж ішов без пересвердлювань.', en: 'Bore hinge cups and rail screw patterns automatically in shop to eliminate on-site drill wobble.', ru: 'Присаживаем всю фурнитуру в цехе на станках с ЧПУ, проверяя плавность хода до выезда на виллу.', ar: 'تنفيذ كافة الفتحات آلياً في الورشة واختبار حركة الأدراج قبل التوريد للفيلا.' },
        },
        {
          title: { uk: 'Фінальне налаштування зазорів 1–2 мм на обʼєкті', en: 'Site Installation & 3D Gap Alignment', ru: 'Монтаж на объекте и лазерная регулировка', ar: 'التركيب الميداني والوزن الثلاثي الأبعاد' },
          text: { uk: 'Регулюємо всі 3D-гвинти петель Tiomos і підйомників, перевіряємо тишу доведення в усіх ящиках.', en: 'Tune micro-adjustment screws uniformly across Vionaro fronts and verify quiet soft-close damping.', ru: 'Настраиваем единую сетку зазоров по всему объекту и сдаём идеальную эргономику.', ar: 'ضبط مسامير الموازنة بدقة عبر كامل الواجهات والتأكد من الإغلاق الصامت في جميع الأدراج.' },
        },
      ],
    },
    alternativeSlugs: ['blum', 'hettich', 'hafele'],
    relatedServices: ['furniture', 'procurement', 'interior-design'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { uk: 'Ви продаєте фурнітуру Grass окремо в роздріб чи працюєте під проєкт?', en: 'Do you sell Grass hardware in single retail pieces, or project procurement?', ru: 'Вы продаёте фурнитуру Grass поштучно или ставите в свои проекты?', ar: 'هل تبيعون إكسسوارات Grass بالتجزئة أم توفرونها ضمن المشاريع؟' },
        a: {
          uk: 'Ми працюємо як будівельно-інжинірингова студія та власне меблеве виробництво — не тримаємо роздрібний магазин, а комплектуємо проєкти за специфікацією та виготовляємо авторські кухні й гардеробні на базі автентичної фурнітури Grass.',
          en: 'We do not operate a retail hardware counter. As a turnkey build and bespoke joinery firm, we source authentic factory hardware schedules per project or fabricate entire kitchens and closets cleanly around Grass systems.',
          ru: 'Мы не занимаемся розничной торговлей фурнитурой с полки — мы комплектуем и изготавливаем авторские кухни, гардеробные и мебель под ключ для вилл в Дубае, устанавливая подлинную механику Grass по точному расчёту нагрузок.',
          ar: 'لا نعمل كمتجر بيع بالتجزئة للقطع المفردة؛ بل نوفر جداول توريد متكاملة للمشاريع ونصنّع المطابخ وغرف الملابس الفاخرة في ورشتنا باستخدام آليات Grass الأصلية.',
        },
      },
      {
        q: { uk: 'Чим відрізняється серія ящиків Grass Vionaro V8 від класичних систем?', en: 'What makes Grass Vionaro V8 drawer walls special compared to standard systems?', ru: 'В чём отличие ящика Vionaro V8 от обычных металлических систем?', ar: 'ما الذي يميز جدران الأدراج Grass Vionaro V8 عن الأنظمة التقليدية؟' },
        a: {
          uk: 'Суцільносталева боковина V8 завтовшки всього 8 мм має суворо прямокутні стінки під 90° без пластикових накладок чи пазів, створюючи монолітний преміальний вигляд усередині шаф і максимум корисного місця.',
          en: 'Vionaro V8 uses an ultra-thin 8 mm solid welded steel drawer side with pure architectural geometry and zero visible plastic trim caps—maximizing usable drawer capacity.',
          ru: 'Стенка Vionaro V8 выполнена из цельного металла толщиной всего 8 мм без единой пластиковой заглушки, что выглядит как единый монолит и добавляет внутреннее место в шкафу.',
          ar: 'يتميز درج V8 بجدار فولاذي مصمت نحيف بسماكة 8 ملم فقط وزوايا قائمة تماماً دون أي قطع بلاستيكية مرئية، مما يمنح مظهرًا فاخراً ومساحة داخلية أوسع.',
        },
      },
      {
        q: { uk: 'Чи можна комбінувати ящики Grass із важкими фасадними панелями зі шпону чи кераміки?', en: 'Can Grass Tiomos & Dynapro support heavy timber veneer or porcelain-clad fronts?', ru: 'Выдержит ли фурнитура Grass тяжёлые фасады из массива или керамогранита?', ar: 'هل تتحمل مفصلات وسكك Grass واجهات الخشب المصمت أو البورسلان الثقيلة؟' },
        a: {
          uk: 'Так, напрямні Dynapro на 70 кг і петлі Tiomos (у т.ч. для тонких або алюмінієво-рамочних фасадів) легко працюють із високими та важкими дверцятами за умови точного розрахунку щільності кріплень.',
          en: 'Yes — 70 kg Dynapro runners and heavy-duty Tiomos cup configurations handle tall timber or stone-laminated panels reliably when calculated to weight spec.',
          ru: 'Да. Направляющие до 70 кг и усиленные петли Tiomos без проблем держат массивные дверцы и широкие тумбы при грамотном подборе числа петель.',
          ar: 'نعم، تتحمل سكك Dynapro حتى 70 كغ ومفصلات Tiomos الأوزان المرتفعة للألواح الخشبية والحجرية عند احتساب التوزيع الصحيح.',
        },
      },
    ],
  },
}

export default { ...brandsMap, ...batchFh3a }

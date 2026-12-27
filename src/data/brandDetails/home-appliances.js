// Detailed 4-language editorial data for Home Appliances published brands (Stage 1: Gaggenau; Stage 3: Miele..Liebherr; Stage 4: Siemens..Fisher & Paykel)
import batchHa3a from './batches/ha-3a.js'
import batchHa4a from './batches/ha-4a.js'

const brandsMap = {
  gaggenau: {
    id: 'brand-gaggenau',
    slug: 'gaggenau',
    code: '25',
    name: 'Gaggenau',
    aliases: ['Gaggenau', 'Гаггенау', 'جاجيناو', 'غاغيناو'],
    publicationStatus: 'published',
    category: 'home-appliances',
    categories: ['home-appliances'],
    founded: '1683',
    country: { uk: 'Німеччина', en: 'Germany', ru: 'Германия', ar: 'ألمانيا' },
    origin: {
      uk: 'Шварцвальд / Мюнхен, Німеччина · Історія з 1683 р.',
      en: 'Black Forest / Munich, Germany · Heritage since 1683',
      ru: 'Шварцвальд / Мюнхен, Германия · С 1683 года',
      ar: 'الغابة السوداء / ميونخ، ألمانيا · منذ عام 1683',
    },
    leadTime: {
      uk: '8–14 тижнів (GCC-версії 230V/50Hz, серії 400 та 200)',
      en: '8–14 weeks GCC 230V/50Hz 400 & 200 Series supply & fit-out',
      ru: '8–14 недель (подтверждённые версии GCC 230V/50Hz в Дубай)',
      ar: '8–14 أسبوعاً لتوريد نسخ الخليج المعتمدة 230V من سلسلتي 400 و200',
    },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: {
      uk: {
        title: 'Вбудована техніка Gaggenau в Дубаї — серії 400/200, EB 333 (GCC Spec) | The Wall Building',
        description: 'Підбір та поставка сертифікованої під мережу ОАЭ техніки Gaggenau (духові шафи EB 333, варильні Vario 400, винні колони) з розрахунком вентиляції та ніш у Дубаї.',
      },
      en: {
        title: 'Gaggenau Built-In Kitchen Appliances (GCC Spec) in Dubai | The Wall Building',
        description: 'Architectural specification, cavity ventilation planning and GCC-certified installation of Gaggenau 400 Series, 200 Series, EB 333 ovens and wine columns in Dubai.',
      },
      ru: {
        title: 'Техника Gaggenau в Дубае (серии 400 / 200, EB 333) — подбор и встройка',
        description: 'Комплектация кухонь в Дубае техникой Gaggenau стандарта GCC (230V/50Hz, тропический класс охлаждения): расчёт ниш, вентиляции, слива воды и монтаж.',
      },
      ar: {
        title: 'توريد ودمج أجهزة Gaggenau للمطابخ الفاخرة في دبي (مواصفات الخليج 230V)',
        description: 'تحديد فتحات الخزائن والتهوية وتوريد وتركيب أجهزة Gaggenau الفئة 400 و200 وأفران EB 333 وثلاجات النبيذ المعتمدة بدبي.',
      },
    },
    heroTitle: {
      uk: 'Gaggenau — професійна вбудована техніка для вілл у Дубаї',
      en: 'Gaggenau — architectural culinary appliances (GCC Spec) in Dubai',
      ru: 'Gaggenau — профессиональная встройка для кухонь в Дубае',
      ar: 'Gaggenau — أجهزة الطهي والتبريد المعمارية (مواصفات الخليج) في دبي',
    },
    heroText: {
      uk: 'Комплектуємо шоу-кухні моделями серій 400, 200 та іконою EB 333 суворо у специфікації ОАЕ (230V/50Hz, кліматичний клас SN-T): вивіряємо вентзазори в шафах, прямі підводи води і трифазне навантаження.',
      en: 'We supply genuine 230V/50Hz GCC-rated Series 400, Series 200 and EB 333 units—aligning cavity heat dissipation, water filtration lines and downdraft exhausts seamlessly inside villa kitchens.',
      ru: 'Подбираем модели исключительно с допусками ОАЭ (GCC 230V/50Hz, класс компрессоров для жары), обеспечиваем скрытый подвод воды к пароваркам/льдогенераторам и точное встраивание в фасад.',
      ar: 'نوفر حصراً أجهزة الخليج (230V/50Hz) المقاومة للحرارة العالية من الفئة 400 و200 وأفران EB 333 مع حساب تهوية الخزائن وتمديدات المياه والتركيب الاحترافي.',
    },
    history: {
      heading: {
        uk: 'Мануфактурна спадщина з 1683 року і кулінарний авангард',
        en: 'Since 1683: German ironworks heritage & culinary mastery',
        ru: 'С 1683 года: от кузницы Шварцвальда к эталону встроенной техники',
        ar: 'منذ عام 1683: إرث الحدادة البافارية وريادة أجهزة المطبخ الفاخرة',
      },
      lead: {
        uk: 'Ведучи історію з кузні 1683 року у Шварцвальді, компанія Gaggenau перейшла від міцної емальованої технології до випуску перших вбудованих печей і культової 90-см духовки EB 333 зі суцільної 3-міліметрової сталі.',
        en: 'Dating back to a 1683 Black Forest hammer and nail forge, Gaggenau pioneered signature blue-enamel oven interiors and flush stainless architectural craftsmanship including the hand-assembled 90 cm EB 333.',
        ru: 'Начав историю в 1683 году со сталелитейной мануфактуры в Шварцвальде, фабрика прославилась фирменной голубой эмалью духовок и вручную собранной 90-см моделью EB 333.',
        ar: 'تعود جذور Gaggenau إلى مصنع حدادة في الغابة السوداء عام 1683، وابتكرت طلاء المينا الأزرق المقاوم للحرارة وفرن EB 333 بواجهة ستيل بسمك 3 ملم.',
      },
      body: {
        uk: 'У житлових проєктах Дубая техніка Gaggenau часто інтегрується в безручкові камʼяні колони високих шоу-кухонь, де двері духовки 400-ї серії автоматично відчиняються натисканням на сенсор. Проте в умовах високих літніх температур критично важливо заздалегідь завести правильні цокольні приточно-витяжні канали (мін. 200 см²) під холодильники та пароварки з прямим водопроводом.',
        en: 'Inside modern handleless villas in Dubai, Series 400 ovens sit flush in solid walnut or stone-clad towers opening smoothly at one TFT touch, while Series 400 Vario cooktops and climate wine columns integrate cleanly—provided kitchen plinth ventilation shafts (200+ cm²) and pure water filters sit safely mapped behind cabinets.',
        ru: 'В элитных кухнях Дубая 400-я серия выбирается ради абсолютно ровного фасада (двери без ручек открываются сенсором) и прямого подключения пара и льда к водопроводу. Чтобы дорогостоящие холодильные колонны не перегревались в нишах, мы заранее закладываем правильные вентиляционные цоколи от 200 см² и сервисные фильтры воды.',
        ar: 'في مطابخ دبي الفاخرة، تبرز الفئة 400 بواجهات خالية من المقابض تفتح باللمس، وتستلزم فتحات تهوية سفلية وعلوية لا تقل عن 200 سم² للثلاجات وخزائن النبيذ مع توصيل مياه مفلترة للأفران البخارية.',
      },
    },
    collections: [
      {
        code: '01',
        name: { uk: '400 Series & EB 333 (безручкова архітектурна флагманка)', en: '400 Series & Iconic 90cm EB 333 Oven', ru: 'Серия 400 и духовка EB 333 (90 см)', ar: 'الفئة 400 وفرن EB 333 الأيقوني (90 سم)' },
        focus: { uk: 'Виступаючий фасад із нержавіючої сталі або скла, автодвері', en: 'Handleless auto-open doors, signature blue enamel & sous-vide', ru: 'Сенсорное открытие, пароконвектоматы с подключением к воде', ar: 'أبواب تفتح باللمس ومينا زرقاء وأفران بخار متصلة بالمياه' },
        description: {
          uk: 'Ексклюзивні комбі-пароварки з підключенням до магістралі води і зливу, висувні вакууматори та легендарна широка духовка EB 333.',
          en: 'Flagship fixed-water combi-steam ovens, warming vacuum drawers and monolithic culinary columns with stainless or solid glass finish.',
          ru: 'Духовые шкафы, пароварки с автоматической подачей/сливом воды и кофемашины без ручек для монументальных колонн.',
          ar: 'أفران بخار متصلة مباشرة بتمديدات المياه والصرف، وأدراج تفريغ هواء، وماكينات قهوة مدمجة بدون مقابض.',
        },
      },
      {
        code: '02',
        name: { uk: 'Vario 400 & 200 Series (модульні поверхні й витяжка у стіл)', en: 'Vario 400 Cooktops & Downdraft Extraction', ru: 'Vario 400 / 200 (индукция, теппаньяки, вытяжки)', ar: 'سلسلة مواقد Vario 400 والشفاط المدمج بالسطح' },
        focus: { uk: 'Модулі індукції full-surface, вок, гриль лава, теппаньякі', en: 'Full-surface induction zones, teppanyaki grills & flush downdrafts', ru: 'Сплошная индукция, теппан, вок-конфорки и настольные вытяжки', ar: 'أسطح حثية كاملة المساحة ومشاوي تيبانياكي وشفط سفلي' },
        description: {
          uk: 'Модульна комбінація 38–90 см із керуванням важкими ручками з нержавіючої сталі або чорного металу на вертикальній кромці острова.',
          en: 'Precision culinary islands assembled cleanly across full-zone induction and stainless knob fronts mounted through stone edges.',
          ru: 'Сборка индивидуального острова под стиль готовки владельца с бесшумной вытяжкой в плоскость столешницы.',
          ar: 'تشكيل جزيرة طهي مخصصة مع مفاتيح فولاذية أو سوداء أمامية ونظام شفط غاطس مستوٍ مع الرخام.',
        },
      },
      {
        code: '03',
        name: { uk: 'Холодильні та винні колони серій 400 і 200', en: 'Modular Cooling, Wine Climate & Espresso Columns', ru: 'Встроенные холодильные и винные колонны', ar: 'أعمدة التبريد والثلاجات وخزائن النبيذ' },
        focus: { uk: 'Деревʼяний фасад чи нержавійка, незалежні 3 клімат-зони вина', en: 'Dual/triple humidity wine columns, stainless interiors & Push-to-Open', ru: 'Внутренняя отделка из стали/ореха, 3 климат-зоны хранения', ar: 'ثلاث مناطق مناخية للنبيذ وداخلية من الستيل أو خشب الجوز' },
        description: {
          uk: 'Повноцінні комбіновані холодильні стіни висотою 212 см з прихованими завісами під камʼяні чи деревʼяні фасади Boffi / Bulthaup.',
          en: 'Floor-integrated cooling walls incorporating dark anodized trim, ice makers and glare-free warm museum showcase lighting.',
          ru: 'Охлаждающие колонны с нулевым выступом, ледогенератором и винными шкафами на амортизируемых дубовых полках.',
          ar: 'جدران تبريد مدمجة بارتفاع 212 سم بواجهات مطابقة للخزائن وصانعات ثلج وإضاءة عرض خالية من الأشعة.',
        },
      },
    ],
    materialsAndTech: {
      heading: {
        uk: 'Вентиляція колон, трифазне живлення й фільтрація в Дубаї',
        en: 'Cavity Ventilation, DEWA Wiring & GCC Specs',
        ru: 'Технические условия для встройки в ОАЭ',
        ar: 'شروط التهوية والتوصيل الكهربائي GCC في دبي',
      },
      intro: {
        uk: 'Будь-яка помилка в зазорі вентиляції або вольтажі приладів (суто 50 Гц!) скорочує ресурс компресорів у спекотному регіоні.',
        en: 'Correct cabinet plinth vents, GCC 50 Hz compressor sizing and water sediment conditioning safeguard flagship appliance life.',
        ru: 'Строгий контроль сечения вентканалов, 3-фазных автоматов в щитке DEWA и смягчителей воды защищает дорогостоящую технику.',
        ar: 'ضبط مقاطع التهوية وتوزيع القواطع الثلاثية المعتمدة من DEWA وفلاتر المياه يحافظ على كفاءة وعمر الأجهزة في الصيف.',
      },
      specs: [
        {
          label: { uk: 'Оригінальна специфікація GCC (220–240V / 50Hz)', en: 'Verified GCC 50 Hz Appliance SKUs', ru: 'Строго модификации для Ближнего Востока (GCC)', ar: 'أجهزة مطابقة لمواصفات الخليج 50Hz' },
          value: { uk: 'Виключені 60-герцові прилади США — кожен SKU перевіряється на підтримку 230V/50Hz і високого клімат-класу.', en: 'Zero grey-market US 60 Hz SKUs; every cooling column carries tropical/subtropical SN-T ambient capability.', ru: 'Поставляем только модели с допусками частоты 50 Гц и климатическим классом работы при высокой жаре.', ar: 'نورّد الموديلات المخصصة لشبكة 50 هرتز وفئة التحمل المناخي الاستوائي SN-T.' },
        },
        {
          label: { uk: 'Вентиляційні перерізи цоколя (200+ см²)', en: '200 cm² Cabinet Plinth Airflow Channels', ru: 'Вентиляция ниши холодильных/винных колонн', ar: 'قنوات تهوية لا تقل عن 200 سم² للأعمدة' },
          value: { uk: 'Організовуємо приток прохолодного повітря знизу і відведення тепла над шафою за схемою виробника.', en: 'Ensure uninterrupted toe-kick intake and top canopy relief slots cleanly so fridge compressors never run hot.', ru: 'Контролируем реальное сечение пропила цоколя и верхнего щита в столярке еще до прихода колонн.', ar: 'فتح مسارات سحب هواء أسفل القاعدة وطرد الحرارة من أعلى الخزانة لحماية الضواغط.' },
        },
        {
          label: { uk: 'Підключення пароварок і льодогенераторів до води', en: 'Direct Water Supply & Floor Drain Routing', ru: 'Подвод фильтрованной воды и слив для пароварок', ar: 'تمديد المياه المفلترة والصرف لأفران البخار' },
          value: { uk: 'Вбудовуємо картриджні фільтри та встановлюємо окремі запірні вентилі в сусідньому цоколі.', en: 'Route shut-off valves and scale-reduction cartridges cleanly inside adjacent accessible lower cabinets.', ru: 'Выводим краны перекрытия, фильтры умягчения (от накипи парогенератора) и термостойкий слив рядом со шкафом.', ar: 'وضع محابس العزل وفلاتر إزالة الكلس وتصريف البخار المقاوم للحرارة في خزانة مجاورة يسهل الوصول إليها.' },
        },
        {
          label: { uk: 'Глибина прорізів та 3-фазна автоматика DEWA', en: 'Flush Cutouts & Dedicated DEWA Isolators', ru: 'Фрезеровка ниш в камне и электрика DEWA', ar: 'التثقيب المدمج بالرخام وقواطع الأمان DEWA' },
          value: { uk: 'Фрезеровка чверті («в рівень») в стільниці Dekton/мармур під індукцію та окремий автомат на кожний блок.', en: 'Mill flush perimeter rebates accurately in stone islands alongside clearly labeled 20A/32A wall isolators.', ru: 'Вырезаем посадочную четверть в столешнице под монтаж варочных «в ноль» с камнем без бортика.', ar: 'حفر حافة غاطسة في الرخام لتثبيت أسطح الطهي بمستوى مسطح تماماً مع ربطها بقواطع DEWA.' },
        },
      ],
    },
    applications: {
      heading: {
        uk: 'Використання техніки Gaggenau у шоу- та робочих кухнях',
        en: 'Culinary suites integrated across Dubai villas',
        ru: 'Сценарии оснащения кухонь Gaggenau',
        ar: 'تطبيقات أجهزة Gaggenau في فلل دبي',
      },
      intro: {
        uk: 'Техніка стає органічним продовженням меблевих систем Boffi, Bulthaup або нашої власної столярки.',
        en: 'Fusing precision German appliances smoothly inside Boffi, Bulthaup or our own bespoke architectural millwork.',
        ru: 'От открытых парадных кухонь с винным баром и тёппаньяки до полностью оснащённых зон для частного шефа.',
        ar: 'من مطابخ العرض المفتوحة المزودة بخزائن النبيذ وألواح تيبانياكي إلى مطابخ التحضير الخاصة.',
      },
      spaces: [
        {
          title: { uk: 'Монументальні шоу-кухні у вітальнях вілл', en: 'Monolithic Show Kitchen Walls', ru: 'Парадные шоу-кухни с колоннами 400 серии', ar: 'واجهات مطابخ العرض المتكاملة بالفئة 400' },
          text: { uk: 'Чорна або матова сталь приладів без ручок утворює симетричну архітектурну лінію по всій стіні.', en: 'Handleless combi-steam ovens, espresso walls and warming drawers grouped cleanly in balanced columns.', ru: 'Безупречная симметрия из двух духовых блоков, пароварки, вакууматора и встроенной кофемашины.', ar: 'تناظر مذهل بين الأفران البخارية وماكينة القهوة وأدراج التسخين وتفريغ الهواء دون مقابض.' },
        },
        {
          title: { uk: 'Острівні станції для інтерактивної кулінарії', en: 'Live Entertaining Cooking Islands', ru: 'Острова с индукцией, грилем и вытяжкой в стол', ar: 'جزر الطهي المباشر مع الشفط السفلي' },
          text: { uk: 'Відсутність стельового короба витяжки залишає вид на бухту відкритим завдяки вбудованій у стільницю системі.', en: 'Table-integrated extraction removes overhead rangehood bulk, leaving sea and skyline sightlines unbroken.', ru: 'Выдвижная/встроенная в столешницу вытяжка оставляет открытой панораму гостиной и окна.', ar: 'إلغاء شفاط السقف التقليدي عبر الشفط الغاطس في الجزيرة للحفاظ على انفتاح الرؤية بالصالة.' },
        },
        {
          title: { uk: 'Винні кімнати і домашні лаунж-бари', en: 'Bespoke Wine Cellars & Lounge Bars', ru: 'Винные зоны и бары гостиных', ar: 'غرف المشروبات والبارات المنزلية' },
          text: { uk: 'Трьохзонні скляні шафи з низьковібраційними компресорами і теплим дубом для колекційних вин.', en: 'Low-vibration triple-climate oak-shelved wine towers presenting collections calmly through UV glass.', ru: 'Устойчивый к УФ тонированный стеклопакет и отсутствие вибрации сохраняют коллекционные напитки.', ar: 'أبواب زجاجية عازلة للأشعة ورفوف خشبية خالية من الاهتزاز لحفظ المجموعات بأعلى استقرار.' },
        },
      ],
    },
    dubaiProcurement: {
      heading: {
        uk: 'Постачання та вбудовування Gaggenau в Дубаї',
        en: 'End-to-end GCC sourcing, MEP & commissioning',
        ru: 'Этапы комплектации, встройки и запуска в ОАЭ',
        ar: 'مراحل التوريد والتأسيس والتركيب في دبي',
      },
      intro: {
        uk: 'Ведемо технічний процес від перевірки точок води/сили струму до фрезерування каменю та першого запуску приладів.',
        en: 'Bridging kitchen cabinetry milling tolerances cleanly with GCC-verified supply, electrical/plumbing hookup and operational testing.',
        ru: 'Полная увязка чертежей с мебельщиками и каменщиками: прокладываем коммуникации, вырезаем четверти и запускаем технику.',
        ar: 'ترابط هندسي بين ورشة الرخام والنجارة والتأسيس الكهربائي المائي وحتى التركيب والتشغيل النهائي.',
      },
      inclusions: [
        { uk: 'Верифікація кодів 230V/50Hz та потужності вводів DEWA', en: 'GCC voltage & DEWA breaker load audit', ru: 'Аудит спецификации GCC 230V и расчёт автоматов DEWA', ar: 'تدقيق أكواد 230V ومصفوفة القواطع الكهربائية DEWA' },
        { uk: 'Вентиляційні та сантехнічні схеми для виробника кухні', en: 'Kitchen cabinetry cavity & vent blueprints', ru: 'Схемы вентиляционных зазоров и воды для мебельщиков', ar: 'مخططات فتحات التهوية وتأسيسات المياه للخزائن' },
        { uk: 'Організація закупівлі, страхування і доставки в ОАЕ', en: 'Verified sourcing, export crating & Dubai storage', ru: 'Закупка, логистика, таможня в ОАЭ и бережный занос', ar: 'الشراء الموثوق والتخليص الجمركي والتخزين بدبي' },
        { uk: 'Точне встановлення «в ноль» і тестування режимів', en: 'Flush fitting, seam sealing & appliance commissioning', ru: 'Монтаж в камень/мебель, тест воды/пара и сдача', ar: 'التركيب المسطح بالرخام وفحص دورة البخار والتشغيل' },
      ],
      steps: [
        {
          title: { uk: 'Інженерний паспорт приладів для будівельників', en: 'Utility Rough-In & Ventilation Sizing', ru: 'Схема электрики, воды и вентиляции ниш', ar: 'مخطط التمديدات الكهربائية والتهوية والمياه' },
          text: { uk: 'Подаємо точну карту розеток (поза проекцією корпусу), води, дренажу й витяжки до оздоблення.', en: 'Issue exact recessed back-pocket power/drain positions outside rear appliance depth limits before tiling.', ru: 'Выводим розетки в соседний цоколь или строго в допуск ниши, чтобы прибор встал вровень с фасадом.', ar: 'وضع نقاط الكهرباء والمياه في التجاويف المعتمدة أو الخزانة المجاورة حتى تدخل الأجهزة بمستوى واحد.' },
        },
        {
          title: { uk: 'Закупівля і перевірка партії техніки 50Hz GCC', en: 'GCC-Spec Procurement & Pre-Fit Check', ru: 'Закупка моделей стандарта ОАЭ и проверка комплекта', ar: 'تأمين نسخ الإمارات 50Hz وفحص الملحقات' },
          text: { uk: 'Бронюємо всю лінійку приладів разом із монтажними рамками, фільтрами й декоративними планками.', en: 'Order appliances alongside dedicated stainless joiner trim kits, downdraft duct reducers and water kits.', ru: 'Укомплектовываем заказ соединительными планками (для парных колонн), фильтрами и переходниками.', ar: 'طلب الأجهزة مع شرائح التوصيل التجميلية وفلاتر المياه وملحقات الشفط الكاملة.' },
        },
        {
          title: { uk: 'Передача шаблонів каменщикам для вирізу врівень', en: 'Stone Countertop Milling Coordination', ru: 'Фрезеровка слэба под монтаж заподлицо', ar: 'تثقيب الرخام للتركيب المسطح التام' },
          text: { uk: 'Контролюємо фізичну наявність техніки перед вирізанням чвертей в мармурі й Dekton для ідеальної посадки.', en: 'Supply physical cooktop templates to stone CNC workshops cleanly before final slab edge routing.', ru: 'Передаём реальные габариты варочных и вытяжек каменщикам до выреза в столешнице (допуск 0,5 мм).', ar: 'تزويد ورشة الرخام بالقياسات الفعلية للأجهزة قبل قص فتحات السطح لضمان دقة 0.5 ملم.' },
        },
        {
          title: { uk: 'Встановлення, підключення й пуск систем', en: 'Installation, Flush Aligning & Start-Up Test', ru: 'Встройка, калибровка дверей и первый пуск', ar: 'التركيب المدمج وموازنة الأبواب والتشغيل' },
          text: { uk: 'Встановлюємо колони, налаштовуємо петлі дверей в один рівень із кухнею, тестуємо пару, тиск і індукцію.', en: 'Level stainless hinges cleanly with surrounding doors, purge steam/ice water loops and test every burner.', ru: 'Выставляем двери в единый зазор с фасадами кухни, промываем систему пара/льда и тестируем нагрузку.', ar: 'موازنة أبواب الثلاجات والأفران مع الخزائن، وشطف خطوط المياه، واختبار كامل وحدات الطهي.' },
        },
      ],
    },
    alternativeSlugs: ['boffi', 'bulthaup', 'valcucine'],
    relatedServices: ['procurement', 'engineering-systems', 'furniture'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { uk: 'Чи є ви офіційним дилером або сервісом Gaggenau у Дубаї?', en: 'Is The Wall Building an official Gaggenau retailer?', ru: 'Вы официальный дилер или магазин Gaggenau в Дубае?', ar: 'هل The Wall Building وكيل أو معرض رسمي لعلامة Gaggenau؟' },
        a: {
          uk: 'Ні, ми не заявляємо статус офіційного дилера чи магазину. Як незалежна будівельно-інжинірингова студія ми комплектуємо проєкти клієнтів сумісною технікою GCC-стандарту, готуємо комунікації і встановлюємо під ключ.',
          en: 'No. We operate independently as a full-cycle construction, MEP engineering and procurement firm without claiming official retail dealership—coordinating GCC-spec sourcing, rough-ins and turnkey fit-out cleanly.',
          ru: 'Нет. Мы не заявляем статус официального дилера или магазина — как независимая компания комплектации и строительства под ключ, мы подбираем совместимые версии стандарта ОАЭ, готовим ниши/инженерию и выполняем установку.',
          ar: 'لا ندّعي صفة الوكيل التجاري أو المعرض الرسمي؛ نعمل كشركة هندسية وبناء وتوريد مستقلة تتولى تجهيز التمديدات وتوفير الموديلات المتوافقة مع معيار الإمارات وتركيبها في دبي.',
        },
      },
      {
        q: { uk: 'Чи можна монтувати варильну панель і витяжку в стільницю строго на одному рівні без виступу?', en: 'Can Gaggenau Vario induction and downdraft units sit 100% flush with stone?', ru: 'Можно ли встроить варочную панель Gaggenau заподлицо без бортиков?', ar: 'هل يمكن تركيب مواقد Gaggenau والشفاط بمستوى واحد مسطح مع الرخام دون حواف بارزة؟' },
        a: {
          uk: 'Так, модифікації «flush» встановлюються у спеціально вибрану на ЧПУ чверть слэбу з мінімальним термошвом, тому поверхня плити переходить у мармур абсолютно гладко.',
          en: 'Yes — flush-mount Vario and full-surface induction SKUs nest neatly inside CNC-milled perimeter steps sealed in high-temp silicone flush with the countertop plane.',
          ru: 'Да. Версии без рамок (Flush) вклеиваются на высокотемпературный герметик в заранее отфрезерованную на ЧПУ ступеньку слэба точно в уровень столешницы.',
          ar: 'نعم، تدخل الإصدارات المخصصة للتركيب المسطح (Flush) داخل حفر محيطي دقيق بالرخام وتُختم بسليكون حراري لتصبح بمستوى السطح تماماً.',
        },
      },
      {
        q: { uk: 'Які вимоги для пароварок із прямим підключенням до водопроводу в ОАЕ?', en: 'What plumbing is required for fixed-water Gaggenau combi-steam ovens?', ru: 'Что нужно предусмотреть для пароконвектомата с прямым подключением к воде?', ar: 'ما التمديدات المطلوبة لأفران البخار المتصلة مباشرة بالمياه؟' },
        a: {
          uk: 'Потрібен окремий підвід холодної води (запірний кран і редуктор із помʼякшуючим фільтром у сусідній секції) та високотемпературний дренаж (до 95 °C) через спеціальний сифон.',
          en: 'Provide a cold supply isolation tap, scale-softening filter cartridge in an adjacent cabinet and dedicated high-temp (95°C) waste trap plumbing behind the cabinet spine.',
          ru: 'Необходим отсечной кран холодной воды с картриджем умягчения (защита от жёсткой воды ОАЭ) в доступном цоколе/шкафу и высокотемпературный сифон слива до 95 °C.',
          ar: 'مخرج ماء بارد مزود بمحبس وفلتر لإزالة الكلس في الخزانة المجاورة، بالإضافة إلى صرف مائي يتحمل درجات حرارة حتى 95 درجة مئوية.',
        },
      },
    ],
  },
  ...batchHa3a,
  ...batchHa4a,
}

export default brandsMap

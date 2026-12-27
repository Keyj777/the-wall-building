// Detailed 4-language editorial data for Stone & Surfaces published brands (Stage 1: Cosentino..Antolini; Stage 3: Dekton..Technistone)
import batchSt3a from './batches/st-3a.js'
import batchSt3b from './batches/st-3b.js'

const brandsMap = {
  cosentino: {
    id: 'brand-cosentino',
    slug: 'cosentino',
    code: '21',
    name: 'Cosentino',
    aliases: ['Cosentino', 'Dekton', 'Silestone', 'Косентино', 'Дектон', 'كوسنتينو'],
    publicationStatus: 'published',
    category: 'stone-surfaces',
    categories: ['stone-surfaces'],
    founded: '1979',
    country: { uk: 'Іспанія', en: 'Spain', ru: 'Испания', ar: 'إسبانيا' },
    origin: {
      uk: 'Канторія (Альмерія), Іспанія · Засновано в 1979 р.',
      en: 'Cantoria (Almería), Spain · Founded 1979',
      ru: 'Кантория (Альмерия), Испания · Основано в 1979 г.',
      ar: 'كانتوريا (ألميريا)، إسبانيا · تأسست عام 1979',
    },
    leadTime: {
      uk: '4–8 тижнів (поставка слэбів, ЧПУ-розкрій та монтаж у Дубаї)',
      en: '4–8 weeks slab procurement, CNC fabrication & UAE installation',
      ru: '4–8 недель (резерв слэбов, ЧПУ-раскрой и монтаж под ключ)',
      ar: '4–8 أسابيع لتأمين الألواح والقص الآلي والتركيب في دبي',
    },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: {
      uk: {
        title: 'Слэби Cosentino (Dekton, Silestone) у Дубаї — різка та монтаж під ключ',
        description: 'Поставка великоформатних ультракомпактних плит Dekton і мінеральних поверхонь Silestone від Cosentino для кухонь, басейнів, підлог та фасадів у Дубаї.',
      },
      en: {
        title: 'Cosentino Dekton & Silestone Stone Surfaces in Dubai | The Wall Building',
        description: 'Architectural slab curation, 45° CNC mitre fabrication and installation of Cosentino Dekton & Silestone for kitchens, villas and outdoor facades in Dubai.',
      },
      ru: {
        title: 'Поверхности Cosentino (Dekton, Silestone) в Дубае — слэбы и монтаж под ключ',
        description: 'Подбор слэбов Cosentino Dekton (ультракомпакт) и Silestone (кварц HybriQ+): цифровой крой, запил под 45°, облицовка кухонь, санузлов и фасадов в Дубае.',
      },
      ar: {
        title: 'توريد وتركيب أسطح Cosentino في دبي (Dekton وSilestone) | The Wall Building',
        description: 'انتقاء ألواح Dekton الملبدة وSilestone من Cosentino مع القص الدقيق بزاوية 45 والتركيب للمطابخ والواجهات الخارجية في دبي.',
      },
    },
    heroTitle: {
      uk: 'Cosentino — ультракомпактний камінь Dekton та Silestone для Дубая',
      en: 'Cosentino — Dekton & Silestone architectural surfaces in Dubai',
      ru: 'Cosentino — ультракомпактные слэбы Dekton и Silestone в Дубае',
      ar: 'Cosentino — ألواح Dekton وSilestone المعمارية في دبي',
    },
    heroText: {
      uk: 'Підбираємо цілі партії слэбів Dekton та Silestone HybriQ+, виконуємо високоточний гідроабразивний крой і запил під 45° та монтуємо на кухонні острови, стіни й спекотні тераси.',
      en: 'We handle slab batch locking, precision waterjet & 45° mitred fabrication and structural S2 installation of Cosentino Dekton and Silestone across Dubai kitchens, pools and facades.',
      ru: 'Комплектуем виллы плитами Dekton (устойчивыми к прямому солнцу Дубая +55 °C) и кварцем Silestone: делаем цифровой раскрой, невидимый запил 45° и профессиональный монтаж.',
      ar: 'نتولى انتقاء دفعات الألواح وقصها بالماء والليزر بزوايا 45 مدمجة وتركيبها على جزر المطابخ وحواف المسابح وواجهات فلل دبي.',
    },
    history: {
      heading: {
        uk: 'Інженерна революція каменю з Іспанії з 1979 року',
        en: 'Architectural surface engineering from Spain since 1979',
        ru: 'С 1979 года: от мраморного дела в Альмерии к спечённым плитам',
        ar: 'منذ عام 1979: من استخراج الرخام إلى تقنية التلبيد الحجرية',
      },
      lead: {
        uk: 'Виростаючи з родинного підприємства мармуру в Альмерії у 1979 році, концерн Cosentino створив кварц Silestone (1990) та ультракомпактний камінь Dekton шляхом спікання мінералів (PST).',
        en: 'Evolving from a 1979 family marble quarry enterprise in Almería into a global surface pioneer, Cosentino introduced hybrid mineral Silestone (1990) and carbon-neutral sintered Dekton (PST).',
        ru: 'Зародившись в 1979 году как семейное мраморное предприятие в Альмерии, концерн создал легендарный кварц Silestone (1990) и прорывной ультракомпакт Dekton, заменяющий натуральный камень на жарких фасадах и у барбекю.',
        ar: 'تطورت شركة عائلية للرخام في ألميريا منذ عام 1979 لتصبح رائدة الأسطح الهندسية بإطلاقها كوارتز Silestone ثم ألواح Dekton الملبدة الخالية من المسام.',
      },
      body: {
        uk: 'Для клімату ОАЕ плита Dekton вирізняється тим, що не містить полімерних смол: вона абсолютно байдужа до ультрафіолету на відкритих кухнях біля басейну, витримує розпечені сковороди, перепади холодної/гарячої води і може різатися в єдиних тонах завтовшки від 4 мм для фасадів меблів до 20–30 мм для монолітних стільниць.',
        en: 'Unlike resin-bound composites that yellow under harsh Gulf sunlight, zero-resin sintered Dekton stays 100% UV-stable outdoors around pool bars and sun-drenched terrace kitchens—paired indoors with smooth HybriQ+ Silestone bathroom vanities and monolithic waterfall island joins.',
        ru: 'Для дубайских террас и патио ультракомпакт Dekton идеален тем, что производится без полиэфирных смол под экстремальным давлением и спеканием: он никогда не выцветает на солнце +50 °C, не боится раскалённой посуды, царапин и перепадов температур у гриля или бассейна.',
        ar: 'بفضل التصنيع دون راتنجات بوليمرية تحت ضغط وحرارة فائقين، لا يتأثر Dekton بأشعة شمس الخليج الحارقة ولا يتغير لونه عند حواف المسابح ومطابخ الشواء الخارجية، بينما يكمل Silestone الأسطح الداخلية بنعومة فائقة.',
      },
    },
    collections: [
      {
        code: '01',
        name: { uk: 'Dekton (ультракомпактні спечені плити PST)', en: 'Dekton Sintered Ultracompact Slabs', ru: 'Dekton (спечённые ультракомпактные слэбы 4–30 мм)', ar: 'ألواح Dekton الملبدة الفائقة التحمل' },
        focus: { uk: '100% стійкість до УФ, вогню, подряпин та води (<0.05%)', en: 'Zero-resin UV immunity, zero porosity & extreme heat shock proof', ru: 'Для уличных кухонь, фасадов, полов и монолитных моек', ar: 'مقاومة تامة للشمس والحرارة والخدش وللواجهات الخارجية' },
        description: {
          uk: 'Ідеальна заміна пористого каменю у вологих, гарячих та сонячних зонах — доступні великі формати 3200×1440 мм із наскрізним малюнком.',
          en: 'Large 3200 × 1440 mm architectural slabs engineered seamlessly across countertops, ventilated facades and seamless indoor-to-pool transitions.',
          ru: 'Крупноформатные плиты 3200×1440 мм разной толщины (4, 8, 12, 20 мм) под единый дизайн от фасада шкафа до столешницы.',
          ar: 'ألواح كبيرة بمقاس 3200 × 1440 ملم وسماكات متنوعة تغطي الجزر، والواجهات الخزانية، وأرضيات الصالات والحدائق.',
        },
      },
      {
        code: '02',
        name: { uk: 'Silestone HybriQ+ (гібридний мінеральний кварц)', en: 'Silestone HybriQ+ Mineral Surfaces', ru: 'Silestone (гибридные минеральные слэбы)', ar: 'أسطح Silestone المعدنية HybriQ+' },
        focus: { uk: 'Еластична ударостійкість, низький вміст кремнію та багатство текстур', en: 'Impact-resilient bathroom & kitchen countertops in suede & polished', ru: 'Абсолютно непористая защита от пятен масла, кофе и косметики', ar: 'مقاومة الصدمات والبقع للمغاسل والمطابخ الداخلية' },
        description: {
          uk: 'Класика кухонних островів і тумб санвузлів із оксамитовою фактурою Suede, глибоким промальовуванням мармурових жил і безшовними інтегрованими мийками.',
          en: 'Refined marble-veined interiors featuring velvety Suede textures and seamless integrated Integrity wash basins.',
          ru: 'Приятные на ощупь матовые (Suede) и глянцевые слэбы для домашних кухонь и спа-ванных комнат с нежной фактурой.',
          ar: 'ملمس حريري مطفي Suede أو مصقول بعمق عروق الرخام، مع خيارات أحواض مدمجة بدون فواصل.',
        },
      },
      {
        code: '03',
        name: { uk: 'Sensa & Scalea (захищений натуральний камінь)', en: 'Sensa Stain-Protected Granite & Quartzite', ru: 'Sensa (природный камень с молекулярной защитой)', ar: 'أحجار Sensa الطبيعية المحمية ضد البقع' },
        focus: { uk: 'Довготривала просочка Senguard проти олії та вин', en: 'Natural Brazilian granite & Taj Mahal quartzite pre-treated chemically', ru: 'Натуральный кварцит с заводской защитой пор на 15 лет', ar: 'كوارتزيت وجرانيت طبيعي معالج كيميائياً لمقاومة السوائل' },
        description: {
          uk: 'Натуральні ексклюзивні породи з інтегрованим невидимим молекулярним барʼєром без плівкового блиску.',
          en: 'Authentic quarried quartzite slabs bonded chemically against oils and staining without altering raw stone patina.',
          ru: 'Редкий природный камень с фабричной защитой поверхности от впитывания соусов и кофе без потери натуральной матовости.',
          ar: 'ألواح كوارتزيت وجرانيت طبيعية مزودة بحماية جزيئية مدمجة تمنع البقع دون تغيير الملمس الطبيعي للحجر.',
        },
      },
    ],
    materialsAndTech: {
      heading: {
        uk: 'Високоточне ЧПУ-різання, клей S2 та термокомпенсація',
        en: 'CNC Waterjet Mitering, S2 Adhesives & UAE Expansion',
        ru: 'ЧПУ-раскрой, запил 45° и монтаж на виллах',
        ar: 'القص الآلي والالتحام بزاوية 45 وفواصل التمدد',
      },
      intro: {
        uk: 'Спечена кераміка вимагає дотримання радіусів внутрішніх кутів та використання епоксидних чи високоеластичних клеїв класу S2.',
        en: 'Sintered surfaces demand CNC internal radius fillets near cooktops and high-polymer S2 adhesives on exterior facades.',
        ru: 'Работа с крупными слэбами Dekton 3,2 метра требует снятия напряжений (внутренние радиусы у варочных) и прочных деформационных клеёв класса C2TES2.',
        ar: 'يتطلب قص الألواح الملبدة تقنيات تخفيف الإجهاد في فتحات المواقد واستخدام لواصق مرنة فئة S2 لتحمل الحرارة.',
      },
      specs: [
        {
          label: { uk: 'Запил під 45° («невидимий моноліт»)', en: '45° CNC Mitred Monolithic Waterfall Edges', ru: 'Невидимая склейка 45° (водопад / монолит)', ar: 'حواف شلالية ملحومة بزاوية 45 مدمجة' },
          value: { uk: 'Колерована в тон прожилки епоксидна смола створює враження цільної камʼяної брили 60–100 мм.', en: 'Color-tinted structural resin creates crisp seamless stone slab islands with uninterrupted waterfall veining.', ru: 'Стыкуем слэбы на ус 45° с колерованным двухкомпонентным клеем, повторяя переход прожилок вниз по боковине острова.', ar: 'لحام الحواف بزاوية 45 ملم باستخدام راتنج مطابق للون العروق ليبدو الجزيرة ككتلة حجرية مصمتة.' },
        },
        {
          label: { uk: 'Безпечні радіусні вирізи під варильні поверхні', en: 'Thermal-Stress Radius Cutouts', ru: 'Радиусные пропилы под индукцию и мойки', ar: 'فتحات منحنية الأركان لمنع التشقق الحراري' },
          value: { uk: 'Заводські округлі внутрішні кути R≥5 мм виключають термотріщини при нагріві сковороди чи гриля.', en: 'Machined R5–R8 curved internal corners eliminate stress concentrations cleanly around high-power induction rings.', ru: 'Никогда не режем острые внутренние углы 90° под технику — строго ЧПУ-фрезеровка с радиусом снятия напряжения.', ar: 'تُنفذ جميع الفتحات للمواقد والأحواض بزوايا مستديرة آلياً لتجنب الإجهاد الحراري وتمدد الحجر.' },
        },
        {
          label: { uk: 'Антиковзний Dekton Grip+ біля басейну', en: 'R11 Anti-Slip Pool Deck Finishes', ru: 'Противоскользящая обработка для террас ОАЭ', ar: 'معالجة مقاومة للانزلاق لمحيط المسابح' },
          value: { uk: 'Сертифіковане зчеплення поверхні на сходах та краях переливних басейнів інфініті.', en: 'Grip+ micro-textured finish stays barefoot safe across wet pool copings and shaded garden stairs.', ru: 'Специальная микрофактура для безопасности босых ног вокруг мокрой чаши бассейна.', ar: 'ملمس خاص مانع للانزلاق على الأسطح المبللة حول المسابح وسلالم الحدائق.' },
        },
        {
          label: { uk: 'Клеї класу S2 для зовнішніх стін і сонячних зон', en: 'Exterior S2 Adhesive Spec', ru: 'Деформационный клей S2 для фасадов Дубая', ar: 'لواصق مرنة من فئة S2 لتحمل الحرارة الخارجية' },
          value: { uk: 'Гарантуємо відсутність відшарувань великих плит при добовому нагріві фасаду в ОАЕ.', en: 'Full-bed buttering using compliant Mapei/Sika S2 flexible adhesives accommodates exterior thermal cycles.', ru: 'На фасадах и уличных зонах применяем исключительно эластичный клей S2 и двойное нанесение без пустот.', ar: 'تغطية مزدوجة كاملة بلواصق S2 المرنة لاستيعاب التمدد الحراري اليومي دون فك أو فراغات.' },
        },
      ],
    },
    applications: {
      heading: {
        uk: 'Застосування Cosentino в архітектурі вілл Дубая',
        en: 'Residential applications across interior & outdoor zones',
        ru: 'Сценарии использования на объектах',
        ar: 'تطبيقات ألواح Cosentino في فلل دبي',
      },
      intro: {
        uk: 'Єдиний безшовний камінь переходить з кухонного острова й підлоги вітальні прямо на сходи тераси і зону біля басейну.',
        en: 'Extending uniform architectural stone patterns effortlessly from inside salons straight out onto poolside decks.',
        ru: 'Создаём бесшовную каменную среду от кухонного острова и акцентных стен до уличной зоны барбекю и хаммама.',
        ar: 'امتداد متواصل لنفس نقش الحجر من جزيرة المطبخ الداخلية إلى التراس ومنطقة الشواء والمسبح.',
      },
      spaces: [
        {
          title: { uk: 'Кухонні острови, інтегровані мийки й фартухи', en: 'Seamless Countertops & Backsplashes', ru: 'Столешницы, фартуки и мойки из камня', ar: 'أسطح المطابخ والأحواض المدمجة' },
          text: { uk: 'Ефект «bookmatch» із цілого слэба, коли малюнок вільно перетікає зі стіни на горизонталь острова.', en: 'Vein-matched kitchen waterfall islands paired effortlessly with full-height slab splashbacks.', ru: 'Переход прожилок со стеновой панели на остров со скрытой интеграцией мойки.', ar: 'استمرارية العروق من الخلفية الجدارية إلى سطح الجزيرة وحوافها بأسلوب مدمج.' },
        },
        {
          title: { uk: 'Зовнішні барбекю-станції й бари біля басейну', en: 'Al Fresco Villa BBQ & Poolside Counters', ru: 'Уличные кухни и бары у инфинити-бассейна', ar: 'مطابخ التراس الخارجية وبارات المسابح' },
          text: { uk: 'Dekton абсолютно не вигорає і не псується під гарячим вугіллям чи бризками солоної чи хлорованої води.', en: 'UV-proof, burn-proof and weather-sealed Dekton islands built cleanly to thrive outdoors year-round.', ru: 'Уличные острова из Dekton, которым не страшен открытый огонь гриля и палящее солнце ОАЭ.', ar: 'مقاومة كاملة للشمس المباشرة وحرارة الشواء ورذاذ المسبح دون أي تغير باللون.' },
        },
        {
          title: { uk: 'Стіни великого формату й облицювання фасадів/сходів', en: 'Full-Height Lobby Walls & Villa Facades', ru: 'Акцентные стены и бесшовные санузлы', ar: 'تجليد الحوائط الكبرى والحمامات الكاملة' },
          text: { uk: 'Плити 4 мм для фасадів меблів і дверей прихованого монтажу та 8–12 мм для монолітних стін ванних.', en: 'Combine slim 4 mm cladding cleanly across concealed doors with matching 12 mm vanity surfaces.', ru: 'Тонкий слой 4 мм позволяет зашить даже полотна скрытых дверей заподлицо со стеной из такого же слэба.', ar: 'كسوة الأبواب المخفية بسماكة 4 ملم لتختفي تماماً وسط الحائط الحجري المتواصل.' },
        },
      ],
    },
    dubaiProcurement: {
      heading: {
        uk: 'Етапи закупівлі, крою і монтажу Cosentino',
        en: 'End-to-end slab curation, CNC work & fitting in UAE',
        ru: 'Этапы подбора, резки и монтажа в Дубае',
        ar: 'مراحل الانتقاء والقص والتركيب في دبي',
      },
      intro: {
        uk: 'Оглядаємо партії слэбів наживо, погоджуємо 3D-схему розкладки жилок (nesting), ріжемо на ЧПУ і монтуємо штатними майстрами.',
        en: 'Handling physical slab block booking, vein-aligned CNC waterjet diagrams, safe A-frame transport and precision jointing.',
        ru: 'От живого отбора партии слэбов и цифровой карты раскроя прожилок до доставки на пирамидах и склейки стыков на объекте.',
        ar: 'من المعاينة المباشرة للألواح ومخطط توزيع العروق الرقمي إلى الشحن والتركيب الميداني الدقيق.',
      },
      inclusions: [
        { uk: 'Відбір конкретної партії слэбів (фото/відео чи огляд)', en: 'Exact slab lot selection & vein nesting layout', ru: 'Живой выбор партии слэбов и цифровая раскладка', ar: 'انتقاء دفعة الألواح الفعلية ومخطط توزيع العروق' },
        { uk: 'Шаблонування лазерним сканером прямо по меблях', en: 'On-site laser templating after joinery installation', ru: 'Лазерный шаблон по готовой кухне до резки', ar: 'رفع المقاسات بالليزر فوق الخزائن قبل القص' },
        { uk: 'Гідроабразивна ЧПУ-різка і запил під 45°', en: 'Precision waterjet cutting & 45° factory mitering', ru: 'Гидроабразивная резка на ЧПУ и полировка торцов', ar: 'القص بالماء والليزر وتنعيم الحواف بزاوية 45' },
        { uk: 'Монтаж на еластичні клеї і герметизація стиків', en: 'Site slab handling, S2 bonding & joint finishing', ru: 'Подъём, монтаж, затирка эпоксидом и сдача с гарантией', ar: 'التركيب الميداني بلواصق S2 ومعالجة الفواصل' },
      ],
      steps: [
        {
          title: { uk: 'Бронювання партії слэбів і цифрова розкладка', en: 'Batch Allocation & Digital Slab Nesting', ru: 'Резерв партии слэбов и карта раскроя', ar: 'حجز الدفعة وتخطيط القص الرقمي' },
          text: { uk: 'Фіксуємо потрібну кількість листів однієї серії, щоб прожилки і відтінок збігалися на 100%.', en: 'Reserve uniform dye-lot slabs from local UAE stock or Spanish dispatch to match continuous veins.', ru: 'Бронируем необходимое число слэбов из одной тоновой партии, сверяя стыковку узора.', ar: 'حجز العدد الكافي من نفس الدفعة الإنتاجية لضمان تطابق اللون واستمرارية العروق.' },
        },
        {
          title: { uk: 'Лазерний замір по змонтованих корпусах чи стінах', en: 'On-Site Laser Templating', ru: 'Лазерный замер установленной базы', ar: 'القياس بالليزر في الموقع' },
          text: { uk: 'Знімаємо точні контури стін, приладів та мийок після монтажу меблевих баз або підготовки стяжки.', en: 'Capture actual millimeter cutouts around walls, Gaggenau/Miele appliances and basins prior to cutting.', ru: 'Снимаем точный шаблон по готовым тумбам и фактической кривизне стен перед передачей на станок ЧПУ.', ar: 'أخذ القوالب الليزرية الدقيقة لفتحات الأحواض والأجهزة على الطبيعة قبل بدء القص الآلي.' },
        },
        {
          title: { uk: 'Високоточне оброблення у цеху та логістика', en: 'CNC Fabrication & Protected A-Frame Transit', ru: 'Резка на ЧПУ и бережная транспортировка', ar: 'التشغيل الآلي والنقل الآمن للألواح' },
          text: { uk: 'Виконуємо запили, вирізи з радіусами R5 і доставляємо на спеціальних стійках на обʼєкт.', en: 'Mill waterfall joints cleanly in fabrication workshop and ship vertically strapped onto site.', ru: 'Фрезеруем фаски, склеиваем фартуки и подаём готовые элементы на пирамидах.', ar: 'قص الحواف وزوايا التخفيف وشحن القطع عمودياً على حوامل مبطنة إلى الفيلا.' },
        },
        {
          title: { uk: 'Монтаж, примикання і колерування швів', en: 'Fitting, Color-Matched Jointing & Handover', ru: 'Установка, стыковка 45° и сдача поверхности', ar: 'التركيب واللحام اللوني وتسليم السطح' },
          text: { uk: 'Фіксуємо стільниці/стіни без пустот, шліфуємо мікростиковий шов та перевіряємо площину.', en: 'Level joints flush smoothly, cure matched resins and inspect satin texture under site lighting.', ru: 'Выставляем плиту по уровню, затираем шов тон в тон и проверяем отсутствие перепадов под светом.', ar: 'تثبيت الألواح بميزان الليزر، ومعالجة الفواصل، وفحص استواء السطح تحت الإضاءة.' },
        },
      ],
    },
    alternativeSlugs: ['antolini', 'boffi', 'bulthaup'],
    relatedServices: ['procurement', 'turnkey-construction', 'interior-design'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { uk: 'Чи є ви офіційним дилером чи представником Cosentino?', en: 'Is The Wall Building an official Cosentino distributor?', ru: 'Вы официальный дилер Cosentino в Дубае?', ar: 'هل The Wall Building وكيل رسمي لشركة Cosentino؟' },
        a: {
          uk: 'Ні, ми не заявляємо статус офіційного дилера. Ми працюємо як незалежна будівельно-інжинірингова компанія повного циклу: підбираємо слэби за дизайн-проєктом, викуповуємо, ріжемо на ЧПУ й монтуємо на обʼєктах в ОАЕ.',
          en: 'No. We operate independently as a full-cycle construction, fit-out and procurement contractor—not an official dealer—arranging slab sourcing, precision CNC work and site installation.',
          ru: 'Нет. Мы не заявляем статус официального дилера — работаем как независимая строительная компания полного цикла, подбирая слэбы под проект, организуя резку на ЧПУ и монтаж под ключ.',
          ar: 'لا ندّعي صفة الوكيل الرسمي؛ نعمل كشركة مقاولات هندسية وبناء وتوريد مستقلة تتولى اختيار الألواح والقص الآلي والتركيب الدقيق في دبي.',
        },
      },
      {
        q: { uk: 'Що вибрати для вуличної кухні в Дубаї: Dekton чи кварц Silestone?', en: 'Should we choose Dekton or Silestone for an outdoor Dubai terrace kitchen?', ru: 'Что выбрать для террасы и барбекю в Дубае: Dekton или Silestone?', ar: 'أيهما نختار لمطبخ التراس الخارجي في دبي: Dekton أم Silestone؟' },
        a: {
          uk: 'Виключно Dekton: це 100% мінеральний спечений камінь без полімерних смол, тому він не вицвітає під прямим сонцем ОАЕ та не боїться високої температури від гриля. Silestone чудово підходить для внутрішніх інтерʼєрів.',
          en: 'Always choose Dekton outdoors: its zero-resin sintered composition withstands fierce UAE UV exposure and thermal barbecue spikes permanently, whereas resin-bound quartz Silestone stays intended for shaded interiors.',
          ru: 'Для улицы — однозначно Dekton: в нём нет полиэфирных смол, поэтому он не желтеет и не выгорает под прямым дубайским солнцем. Silestone рекомендуется строго внутри помещений.',
          ar: 'اختر Dekton بلا تردد للمناطق الخارجية؛ فهو خالٍ تماماً من الراتنجات ولا يصفر أو يتأثر بشمس الخليج المباشرة أو حرارة الشواء، بينما يُخصص Silestone للداخل.',
        },
      },
      {
        q: { uk: 'Чи робите ви інтегровані камʼяні мийки зі скошеним дном із тієї самої плити?', en: 'Can vanity or kitchen basins be built monolithically from the exact slab?', ru: 'Изготавливаете ли вы встроенные раковины из того же слэба Dekton / Silestone?', ar: 'هل يمكن تصنيع مغسلة أو حوض مدمج من نفس اللوح؟' },
        a: {
          uk: 'Так, на ЧПУ ми склеюємо стільницю та прихований похилий жолоб мийки в єдиний безшовний камінь під 45°, що створює ефект вирізаного моноліту.',
          en: 'Yes. We fabricate precision concealed-drain slot basins directly from matching slab cuts cleanly via UV-cured epoxy joins.',
          ru: 'Да. Склеиваем встроенные щелевые умывальники и фартуки из одной и той же плиты с невидимыми швами.',
          ar: 'نعم، نصمم وننفذ أحواض المغاسل والمطابخ ذات الصرف المخفي من نفس اللوح بلحام مدمج بزاوية 45.',
        },
      },
    ],
  },

  antolini: {
    id: 'brand-antolini',
    slug: 'antolini',
    code: '22',
    name: 'Antolini',
    aliases: ['Antolini', 'Антолини', 'Антоліні', 'أنتوليني'],
    publicationStatus: 'published',
    category: 'stone-surfaces',
    categories: ['stone-surfaces'],
    founded: '1956',
    country: { uk: 'Італія', en: 'Italy', ru: 'Италия', ar: 'إيطاليا' },
    origin: {
      uk: 'СантʼАмброджо-ді-Вальполічелла (Верона), Італія · Засновано в 1956 р.',
      en: 'Sant’Ambrogio di Valpolicella (Verona), Italy · Founded 1956',
      ru: 'Сант-Амброджо-ди-Вальполичелла (Верона), Италия · Основано в 1956 г.',
      ar: 'فيرونا، إيطاليا · تأسست عام 1956',
    },
    leadTime: {
      uk: '6–14 тижнів (відбір слэбів у Вероні, фрахт в ОАЕ та обробка)',
      en: '6–14 weeks Verona block selection, protected import & fitting',
      ru: '6–14 недель (отбор слэбов в Вероне, логистика и монтаж в ОАЭ)',
      ar: '6–14 أسبوعاً لانتقاء الألواح في فيرونا والشحن والتركيب بدبي',
    },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: {
      uk: {
        title: 'Ексклюзивний натуральний камінь Antolini у Дубаї — кварцит, онікс, Precioustone | The Wall Building',
        description: 'Поставка й інженерний монтаж унікального італійського каменю Antolini (Exclusive, Precioustone, Azerocare Plus): відеовідбір слэбів, підсвітка оніксу та bookmatch у Дубаї.',
      },
      en: {
        title: 'Antolini Rare Marble, Quartzite & Backlit Onyx in Dubai | The Wall Building',
        description: 'Private block selection in Verona, live slab video curation, backlit LED onyx engineering and bookmatch stone fitting across luxury Dubai estates.',
      },
      ru: {
        title: 'Натуральный камень и оникс Antolini в Дубае — отбор слэбов и монтаж',
        description: 'Комплектация вилл в Дубае редким камнем Antolini (Precioustone, Exclusive Collection, защита Azerocare): отбор слэбов по видео из Вероны и монтаж bookmatch.',
      },
      ar: {
        title: 'توريد وتركيب الرخام النادر والأحجار الكريمة Antolini في دبي | The Wall Building',
        description: 'انتقاء الألواح الحصرية من فيرونا بإيطاليا وتركيب الأونيكس المضيء ومجموعة Precioustone وBookmatch للفلل والقصور في دبي.',
      },
    },
    heroTitle: {
      uk: 'Antolini — ексклюзивні породи натурального каменю, кварциту й оніксу в Дубаї',
      en: 'Antolini — rare Italian natural stone & backlit onyx in Dubai',
      ru: 'Antolini — коллекционный мрамор, кварцит и оникс с подсветкой в Дубае',
      ar: 'Antolini — أندر ألواح الرخام الإيطالي والكوارتزيت والأونيكس المضيء في دبي',
    },
    heroText: {
      uk: 'Супроводжуємо відбір індивідуальних слэбів у галереях Верони (навіть дистанційно по відео), проєктуємо світлові матриці за напівпрозорим оніксом Precioustone та реалізуємо бездоганний bookmatch.',
      en: 'We curate live Verona slab veins (even remotely by HD video review), engineer backlit heat-free onyx cavities and execute mirror-clean bookmatched stone fitting in Dubai.',
      ru: 'Проводим дистанционный или очный выбор конкретных слэбов из Италии, рассчитываем равномерную матрицу подсветки за ониксом без «световых пятен» и стыкуем «бабочку» bookmatch под 0,5 мм.',
      ar: 'نوفر معاينة الألواح الفردية في فيرونا (ولو عن بُعد بالفيديو)، ونصمم إضاءة الأونيكس الخلفية المتجانسة مع مطابقة Bookmatch الدقيقة في دبي.',
    },
    history: {
      heading: {
        uk: 'Мистецтво каменю з Верони з 1956 року',
        en: 'Curating Earth’s rarest stone blocks since 1956',
        ru: 'С 1956 года: мировая галерея редких минералов в Вероне',
        ar: 'منذ عام 1956: صالة العرض العالمية لأندر أحجار الطبيعة في فيرونا',
      },
      lead: {
        uk: 'Заснований Луїджі Антоліні в 1956 році під Вероною дім Antolini вибирає по всьому світу унікальні родовища кварциту (на кшталт Amazonite або Taj Mahal), прозорого оніксу й напівдорогоцінних плит Precioustone.',
        en: 'Founded by Luigi Antolini in 1956 outside Verona, Antolini scouts Earth’s most dramatic mineral quarries—offering hand-finished Exclusive marbles, translucent onyxes and semi-precious Precioustone slabs.',
        ru: 'Созданный Луиджи Антолини в 1956 году дом из Вероны стал мировым лидером по добыче, обработке и защите экзотических слэбов кварцита, полупрозрачного оникса и полудрагоценных пород.',
        ar: 'تأسست دار Antolini عام 1956 على يد لويجي أنتوليني قرب فيرونا، وتختص بانتقاء أندر الكتل الجيولوجية من الكوارتزيت والأونيكس الشفاف ومجموعة الأحجار شبه الكريمة Precioustone.',
      },
      body: {
        uk: 'Робота з екзотичними породами на обʼєктах Дубая вимагає інженерної уваги: напівпрозорі плити вимагають спеціальних матових розсіювачів із доступом до світлодіодної матриці для обслуговування без демонтажу каменю, а натуральний мармур у шоу-кухнях і ванних потребує захисту поверхні (як-от фірмова обробка Azerocare проти кислот лимона чи вина).',
        en: 'Translucent onyx and semi-precious mineral feature walls require serviceable diffused LED lightboxes behind slabs—never non-serviceable buried strips—while culinary marble tops benefit immensely from factory Azerocare protection against citrus and oil etching.',
        ru: 'При монтаже редких камней критически важны две детали: правильная матрица подсветки за ониксом с дистанционным доступом к драйверам (чтобы камень светился равномерно без точек диодов), а также защита мягкого мрамора в кухнях пропиткой и обработкой типа Azerocare Plus от пятен лимона, кофе и масла.',
        ar: 'يتطلب تركيب الأونيكس المضيء تصميم صناديق إضاءة موزعة بالتساوي مع منفذ صيانة مخفي، بينما تستلزم أسطح الرخام الطبيعي في المطابخ معالجة حماية مثل تقنية Azerocare لمقاومة البقع والحمضيات.',
      },
    },
    collections: [
      {
        code: '01',
        name: { uk: 'Exclusive Collection (кварцити та рідкісний мармур)', en: 'Exclusive Collection (Amazonite & Exotics)', ru: 'Exclusive Collection (редкий кварцит и мрамор)', ar: 'المجموعة الحصرية (الكوارتزيت والرخام النادر)' },
        focus: { uk: 'Кварцит Taj Mahal, Amazonite, Patagonia, Dover White', en: 'High-hardness crystalline quartzites & bookmatch marbles', ru: 'Твёрдый кристаллический кварцит и выразительные жилы', ar: 'كوارتزيت بلوري صلب وعروق رخام متناظرة Bookmatch' },
        description: {
          uk: 'Унікальні за кольором та малюнком блоки з Бразилії, Італії й усього світу для акцентних стін і монументальних кухонних островів.',
          en: 'One-of-a-kind natural blocks curated directly for double-height lobby focal walls and bespoke culinary islands.',
          ru: 'Индивидуальные нумерованные блоки натурального камня, где каждый слэб существует в единственном экземпляре.',
          ar: 'ألواح فردية مرقمة لا يتكرر نقشها مخصصة للجدران الرئيسية المزدوجة الارتفاع وجزر المطابخ الفاخرة.',
        },
      },
      {
        code: '02',
        name: { uk: 'Precioustone & Translucent Onyx (плити під підсвітку)', en: 'Precioustone Gems & Translucent Onyx', ru: 'Precioustone (полудрагоценные камни и оникс)', ar: 'مجموعة Precioustone والأونيكس الشفاف' },
        focus: { uk: 'Аметист, гірський кришталь, блакитний агат, онікс', en: 'Amethyst, Blue Agate, Quartz & Onyx slabs engineered for backlighting', ru: 'Натуральные кристаллы и просвечивающий оникс для световых стен', ar: 'ألواح الجمشت والعقيق والأونيكس المهيأة للإضاءة الخلفية' },
        description: {
          uk: 'Ювелірні плити з натуральних напівкоштовних мінералів для барних стійок, майстер-ванн і гостьових порталів із мʼяким теплим світлом.',
          en: 'Thin translucent gemstone-bonded slabs crafted explicitly to glow smoothly over warm dimmable light walls.',
          ru: 'Тонкие просвечивающие слэбы из настоящих минералов для светящихся барных стоек, лифтовых холлов и спа.',
          ar: 'ألواح رقيقة مجمعة من الأحجار شبه الكريمة تمنح توهجاً دافئاً ساحراً للبارات وأجنحة الحمامات.',
        },
      },
      {
        code: '03',
        name: { uk: 'Azerocare Plus & фінішні фактури Lether/Strato', en: 'Azerocare Plus & Sculpted Texture Finishes', ru: 'Защита Azerocare и фактурные обработки (Hydro / Leather)', ar: 'تقنية حماية Azerocare والتشطيبات المنحوتة' },
        focus: { uk: 'Барʼєр від кислот для натурального мармуру й оніксу', en: 'Non-coating deep etching shield & waterjet tactile textures', ru: 'Защита от пятен и травления на матовых/глянцевых поверхностях', ar: 'حماية عميقة للرخام من الأحماض والبقع مع الحفاظ على الملمس' },
        description: {
          uk: 'Запатентована фабрична обробка, що дозволяє використовувати справжній світлий мармур навіть на активних робочих кухнях.',
          en: 'Patented factory protection preserving natural stone feel while shielding calcium marbles from food stains.',
          ru: 'Инновационная фабричная защита мрамора, сохраняющая тактильность камня даже на рабочей кухонной поверхности.',
          ar: 'معالجة وقائية تمنع تآكل الرخام الكلسي بالليمون والزيوت وتسمح باستخدامه بأمان في المطابخ.',
        },
      },
    ],
    materialsAndTech: {
      heading: {
        uk: 'Інженерія підсвітки оніксу і кріплення слэбів',
        en: 'Backlit LED Matrix & Heavy-Slab Structural Engineering',
        ru: 'Подсветка оникса, армирование и монтаж слэбов',
        ar: 'هندسة الإضاءة الخلفية وتدعيم الألواح الثقيلة',
      },
      intro: {
        uk: 'Кварцити й онікс мають різну пористість і вагу — ми закладаємо безпечне анкерне кріплення, білі клеї без плям та знімний доступ до світла.',
        en: 'Translucent stones require spotless white adhesives, thermal expansion relief and serviceable backlit diffuser access.',
        ru: 'Недопустимо клеить просвечивающий оникс на тёмный цемент или хоронить диодную ленту за глухой плитой — мы строим правильный световой короб.',
        ar: 'يُمنع تثبيت الأونيكس الشفاف باللواصق الرمادية أو حبس شرائط LED خلفه دون صيانة؛ لذا ننفذ هياكل إضاءة مخصصة وآمنة.',
      },
      specs: [
        {
          label: { uk: 'Матриця розсіяного світла без «точок»', en: 'Dot-Free LGP Backlighting Engineering', ru: 'Равномерная матрица подсветки оникса', ar: 'لوح نشر ضوئي متجانس خلف الأونيكس' },
          value: { uk: 'Застосовуємо акрилові світлорозсіювальні панелі LGP з дистанційною заміною драйвера 24V.', en: 'Install acrylic Light Guide Panels with balanced 2700K–4000K dimmable LEDs and accessible remote service drivers.', ru: 'Ставим акриловые светорассеивающие панели (LGP) и съёмные боковые профили, исключая световые пятна и перегрев.', ar: 'استخدام ألواح نشر ضوئية مع إضاءة قابلة للتعتيم دون أي نقاط ساطعة أو ارتفاع حرارة.' },
        },
        {
          label: { uk: 'Білі нефарбувальні клеї S2', en: 'Stain-Free White Polymer Bonding', ru: 'Белые эластичные составы без проступания', ar: 'لواصق بيضاء ناصعة مانعة لتغير اللون' },
          value: { uk: 'Запобігаємо проступанню вологих сірих плям на світлому мармурі чи кристалічному кварці.', en: 'Zero-discoloration rapid white stone adhesives safeguard translucent calcite and white quartzite hues permanently.', ru: 'Специальные белые клеевые составы исключают потемнение полупрозрачного камня со временем.', ar: 'لواصق بيضاء سريعة الجفاف تحافظ على نقاء لون الرخام الأبيض والكوارتزيت الشفاف للأبد.' },
        },
        {
          label: { uk: 'Розкладка «метеликом» (Bookmatch 4-way)', en: 'Digital Bookmatch Vein Pre-Layout', ru: 'Цифровая стыковка Bookmatch по фото блоков', ar: 'مخطط Bookmatch الرقمي لتطابق العروق' },
          value: { uk: 'Складаємо фотографічну 2D-карту розвороту ще до приїзду каменю у Дубай для затвердження замовником.', en: 'Present exact photographed block mirror seams across full wall widths to lock homeowner sign-off.', ru: 'Согласуем с заказчиком цифровую карту склейки «бабочки» в реальном масштабе до начала резки.', ar: 'عرض خريطة تجميع وتناظر الألواح المصورة على المالك للموافقة قبل البدء بالقص.' },
        },
        {
          label: { uk: 'Механічне підстрахування важких високих плит', en: 'Concealed Stainless Steel Anchors (>3m)', ru: 'Скрытый механический крепёж на высоту 3+ м', ar: 'تثبيت ميكانيكي مخفي للألواح المرتفعة' },
          value: { uk: 'Висотні слэби в двосвітних залах дублюються прихованими штифтами в каркас стіни.', en: 'Full-height villa slabs above 3 m receive concealed rear steel anchor pins alongside structural adhesive beds.', ru: 'Крупные слэбы высотой выше 3 метров страхуются скрытыми анкерами в стену помимо клея.', ar: 'الألواح التي يتجاوز ارتفاعها 3 أمتار تُدعَّم بمسامير فولاذية مخفية إلى جانب اللاصق المرن.' },
        },
      ],
    },
    applications: {
      heading: {
        uk: 'Використання Antolini у знакових інтерʼєрах Дубая',
        en: 'Architectural focal points delivered',
        ru: 'Применение редкого камня Antolini в проектах',
        ar: 'تطبيقات الرخام النادر Antolini في دبي',
      },
      intro: {
        uk: 'Натуральний камінь стає живою картиною у просторих вітальнях, барах, ліфтових холах та спа-ванних.',
        en: 'Transforming master bathrooms, tall entrance foyers and dramatic entertaining lounges into bespoke geological galleries.',
        ru: 'Когда редкий слэб выступает главным художественным полотном парадного холла, бара или спа-комплекса.',
        ar: 'تحويل الردهات الفخمة والحمامات الرئيسية وبارات الضيافة إلى معارض فنية طبيعية نادرة.',
      },
      spaces: [
        {
          title: { uk: 'Парадні стіни віталень і двосвітні камінні портали', en: 'Double-Height Living Feature Walls', ru: 'Парадные стены Bookmatch во второй свет', ar: 'جدران الصالات المزدوجة بنظام Bookmatch' },
          text: { uk: 'Симетричні композиції 4-way bookmatch висотою до 6 метрів у супроводі тонованого горіха.', en: 'Mirror-matched exotic quartzites rising cleanly beside warm smoked walnut vertical paneling.', ru: 'Цельная симметрия рисунка «бабочка» с тонким подгоном шва менее 0,5 мм в диалоге со шпоном.', ar: 'ألواح متناظرة بارتفاع يصل إلى 6 أمتار محاطة بتكسيات الجوز الإيطالي الدافئ.' },
        },
        {
          title: { uk: 'Світлові барні стійки з оніксу та Precioustone', en: 'Illuminated Onyx & Gemstone Bar Islands', ru: 'Светящиеся барные острова из оникса', ar: 'بارات الأونيكس والأحجار الكريمة المضيئة' },
          text: { uk: 'Мʼяке тепле димування просвічує глибину кристалів аметисту, агату чи медового оніксу ввечері.', en: 'Dimmable warm backlighting turns natural onyx and semi-precious quartz bars into luminous dusk focal pieces.', ru: 'Плавная регулировка яркости LGP-матрицы превращает бар в живой тёплый арт-объект вечером.', ar: 'تعتيم دافئ متدرج يضيء بلورات العقيق والأونيكس من الداخل كتحفة مسائية فريدة.' },
        },
        {
          title: { uk: 'СПА-ванни в єдиному блоці каменю', en: 'Monolithic Spa Bath Environments', ru: 'Мастер-ванные в цельном слэбе с Azerocare', ar: 'حمامات السبا الرخامية المتكاملة' },
          text: { uk: 'Оздоблення стін, подиуму ванни і раковин зі спільною фактурою з мінімальним вбиранням вологи.', en: 'Continuous stone slab lining around sculptural tubs and twin integrated stone basins.', ru: 'Бесперебойный рисунок камня по всей высоте душевой и консольных умывальников.', ar: 'استمرارية العروق الحجرية حول حوض الاستحمام ومنطقة الدش والمغاسل المنحوتة.' },
        },
      ],
    },
    dubaiProcurement: {
      heading: {
        uk: 'Повний шлях відбору, доставки і монтажу Antolini',
        en: 'Verona slab curation, crating & UAE fitting workflow',
        ru: 'Этапы отбора и установки в Дубае',
        ar: 'مسار الانتقاء من فيرونا والشحن والتركيب بدبي',
      },
      intro: {
        uk: 'Проводимо пряме відео- або особисте узгодження жилок у Вероні, страхуємо крихкі кристалічні слэби та монтуємо із ювелірною точністю.',
        en: 'Ensuring exact visual approval of individual numbered slabs prior to shipping, reinforced crating and dust-free installation.',
        ru: 'Полностью исключаем сюрприз «отличия цвета» — утверждаем конкретные номера слэбов из Вероны, доставляем и монтируем под ключ.',
        ar: 'إلغاء أي مفاجآت في اختلاف العروق عبر معاينة الألواح المرقمة قبل الشحن وتأمين التركيب المثالي.',
      },
      inclusions: [
        { uk: 'Пряме відео/фото-узгодження номерних слэбів у Вероні', en: 'Verona numbered slab video & live inspection', ru: 'Живой отбор слэбов в Вероне (онлайн или лично)', ar: 'معاينة الألواح المرقمة في فيرونا بالصورة والفيديو' },
        { uk: 'Архітектурний план швів і освітлювальних матриць', en: 'Seam diagram & removable LGP light framing', ru: 'Карта стыков Bookmatch и матриц подсветки без точек', ar: 'مخطط التناظر وهياكل الإضاءة الخلفية القابلة للصيانة' },
        { uk: 'Армоване пакування слэбів та митниця в ОАЕ', en: 'Reinforced wooden slab crating & UAE import', ru: 'Усиленная упаковка хрупких слэбов и таможня в Дубае', ar: 'صناديق شحن مدعمة للألواح الثمينة وتخليص دبي' },
        { uk: 'Стикування під 0,5 мм і фінішне просочення/полірування', en: 'Precision bookmatch fitting & crystal honing', ru: 'Бесшовный монтаж, полировка стыков и защита поверхности', ar: 'تركيب الفواصل بدقة 0.5 ملم والتلميع والعزل النهائي' },
      ],
      steps: [
        {
          title: { uk: 'Пошук блоку і затвердження живих фото/відео слэбів', en: 'Quarry Lot Curation & Block Locking', ru: 'Выбор редкого блока и фиксация номеров слэбов', ar: 'انتقاء الكتلة الجيولوجية وحجز الألواح' },
          text: { uk: 'Презентуємо реальні фото доступних номерів одного блоку Antolini та перевіряємо розкладку.', en: 'Review exact HD photography of consecutive cut slabs in Verona and build full room mockups.', ru: 'Показываем живую съёмку конкретных слэбов подряд для идеальной «бабочки» Bookmatch.', ar: 'مراجعة صور وفيديو الألواح المتتالية في فيرونا ورسم محاكاة الجدار الكامل للموافقة.' },
        },
        {
          title: { uk: 'Підготовка підстави, каркасів і світлових коробів', en: 'Substrate & Backlight Frame Prep', ru: 'Подготовка стен и матриц LGP под оникс', ar: 'تجهيز الجدران وصناديق الإضاءة للأونيكس' },
          text: { uk: 'Монтуємо світлові коробки та підсилені анкерні профілі до прибуття каменю на обʼєкт.', en: 'Install tested dimmable LGP backlit frames and flat stone-ready wall backings ahead of delivery.', ru: 'Выставляем и проверяем равномерность подсветки LGP, оставляя удобный люк к драйверу.', ar: 'تركيب واختبار ألواح الإضاءة الخلفية وتجهيز نقطة صيانة لمحولات الكهرباء قبل تثبيت الحجر.' },
        },
        {
          title: { uk: 'Доставка з Італії на пирамидах і прийом на віллі', en: 'Protected Verona Freight & Site Unpacking', ru: 'Защищённая логистика в Дубай и резка', ar: 'الشحن المحمي من إيطاليا والقص الدقيق' },
          text: { uk: 'Організовуємо фрахт слэбів з армувальною сіткою, митне очищення і ЧПУ-крой за лазерним заміром.', en: 'Clear UAE customs with rear-fiberglass mesh intact and fabricate exact laser-scanned wall joins.', ru: 'Берём таможню, проверяем сохранность тыльной сетки и делаем чистовую подгонку на ЧПУ.', ar: 'التخليص الجمركي وفحص شبكة التدعيم الخلفية وتنفيذ القص الليزري حسب مقاسات الموقع.' },
        },
        {
          title: { uk: 'Встановлення, шліфування стиків і захисна обробка', en: 'Installation, Seam Honing & Sealer Handover', ru: 'Монтаж, стыковка и финишная сдача', ar: 'التركيب الميداني وصقل الفواصل والتسليم' },
          text: { uk: 'Акуратно монтуємо, поліруємо переходи смоли в рівень каменю й передаємо рекомендації догляду.', en: 'Set slabs on stain-free white adhesives, polish seams flush cleanly and confirm lighting warmth.', ru: 'Клеим на белый состав S2 без пятен, полируем микростыки и тестируем вечерний свет за ониксом.', ar: 'التثبيت باللاصق الأبيض S2 وصقل المفاصل وضبط إضاءة الأونيكس المسائية.' },
        },
      ],
    },
    alternativeSlugs: ['cosentino', 'gessi', 'boffi'],
    relatedServices: ['procurement', 'interior-design', 'turnkey-construction'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { uk: 'Ви є офіційним дилером Antolini в Дубаї?', en: 'Is The Wall Building an official Antolini representative?', ru: 'Вы официальный дилер Antolini в ОАЭ?', ar: 'هل The Wall Building ممثل رسمي لعلامة Antolini؟' },
        a: {
          uk: 'Ні, ми не заявляємо статус офіційного дилера. Як незалежна будівельно-інжинірингова студія ми організовуємо відбір слэбів за проєктом, закупівлю в Італії, доставку в ОАЕ та фаховий камʼяний монтаж.',
          en: 'No. We operate independently as a full-cycle construction and procurement studio without claiming official dealership status—curating specific slabs, handling international logistics and fitting them on site.',
          ru: 'Нет. Мы не заявляем статус официального дилера — работаем как независимый подрядчик строительства и комплектации, организуя подбор слэбов в Италии, доставку, резку и профессиональный монтаж в Дубае.',
          ar: 'لا ندّعي صفة الوكيل الرسمي؛ نعمل كشركة مقاولات هندسية وتوريد مستقلة تدير اختيار الألواح في إيطاليا وشحنها وقصها وتركيبها في دبي.',
        },
      },
      {
        q: { uk: 'Як переконатися, що обрані жилки каменю збігатимуться з візуалізацією?', en: 'How do we guarantee the delivered stone veins match approved designs?', ru: 'Как гарантируется, что рисунок живого слэба оправдает ожидания?', ar: 'كيف نضمن تطابق عروق الرخام الفعلي مع التصور التصميمي؟' },
        a: {
          uk: 'Оскільки натуральний камінь унікальний, ми не замовляємо «за каталожною картинкою»: завжди отримуємо фото й відео конкретних доступних номерів блоків у Вероні і складаємо розкладку bookmatch під затвердження до відвантаження.',
          en: 'Never buy rare stone by generic stock swatch alone—we organize live photos and video of the exact numbered Verona slabs reserved for your villa and render the seam bookmatch before export.',
          ru: 'Мы никогда не закупаем редкий камень вслепую: клиент утверждает живое видео и фото конкретных пронумерованных слэбов одного блока прямо из Вероны, включая 2D-раскладку «бабочки».',
          ar: 'لا نشتري الأحجار النادرة بناءً على عينة صغيرة فقط؛ بل نعرض صوراً وفيديو حي للألواح الفعلية المرقمة في فيرونا ونضع مخطط Bookmatch للموافقة قبل الشحن.',
        },
      },
      {
        q: { uk: 'Що робити, якщо перегорить світлодіодна підсвітка за прозорим оніксом?', en: 'How is LED backlighting serviced later behind mounted Antolini onyx walls?', ru: 'Как обслуживать подсветку, если она смонтирована за слэбом оникса?', ar: 'كيف تُصان الإضاءة الخلفية إذا تعطل شريط أو محول خلف جدار الأونيكس؟' },
        a: {
          uk: 'Ми ніколи не замуровуємо драйвери й стрічки наглухо: проєктуємо висувну або бокову сервісну рамку й встановлюємо блоки живлення 24V у доступний шафовий чи стельовий люк.',
          en: 'Drivers always locate outside inside serviceable utility closets or hinged crown pockets, while structural stone margins use removable access frames where required—avoiding risky slab removal.',
          ru: 'Мы всегда выносим блоки питания 24V в доступный шкаф/люк и применяем надёжные LGP-матрицы с теплоотводом и боковым съёмным доступом, чтобы камень никогда не пришлось ломать.',
          ar: 'نضع المحولات 24V دائماً في غرف الخدمات أو فتحات صيانة مجاورة يسهل الوصول إليها مع إطارات جانبية ذكية، لتجنب فك الرخام نهائياً.',
        },
      },
    ],
  },
}

export default { ...brandsMap, ...batchSt3a, ...batchSt3b }

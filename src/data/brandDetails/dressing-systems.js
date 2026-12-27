// Detailed 4-language editorial data for Dressing Systems & Partitions published brands (Stage 1: Rimadesio; Stage 3: Lema..Pianca)
import batchDs3a from './batches/ds-3a.js'

const brandsMap = {
  rimadesio: {
    id: 'brand-rimadesio',
    slug: 'rimadesio',
    code: '24',
    name: 'Rimadesio',
    aliases: ['Rimadesio', 'Римадезио', 'Рімадезіо', 'ريماديسيو'],
    publicationStatus: 'published',
    category: 'dressing-systems',
    categories: ['dressing-systems', 'doors-partitions'],
    founded: '1956',
    country: { uk: 'Італія', en: 'Italy', ru: 'Италия', ar: 'إيطاليا' },
    origin: {
      uk: 'Дезіо (Бріанца), Італія · Засновано в 1956 р.',
      en: 'Desio (Brianza), Italy · Founded 1956',
      ru: 'Дезио (Брианца), Италия · Основано в 1956 г.',
      ar: 'ديسيو (بريانزا)، إيطاليا · تأسست عام 1956',
    },
    leadTime: {
      uk: '14–18 тижнів (виробництво на замовлення в Італії та монтаж у Дубаї)',
      en: '14–18 weeks millimeter-bespoke aluminum/glass crafting & fitting',
      ru: '14–18 недель (индивидуальное изготовление в Италии и сборка в Дубае)',
      ar: '14–18 أسبوعاً للتصنيع المخصص والشحن والتركيب في دبي',
    },
    heroImage: null,
    cardImage: null,
    imageStatus: 'needs_google_flow',
    seo: {
      uk: {
        title: 'Гардеробні та скляні перегородки Rimadesio у Дубаї | The Wall Building',
        description: 'Повний інженерний супровід систем Rimadesio (Cover, Modulor, Zenit, Velaria, Daimon): закладні в стелю, точний лазерний обмір і монтаж без порогів у Дубаї.',
      },
      en: {
        title: 'Rimadesio Glass Closets, Cover & Modulor Partitions in Dubai',
        description: 'Structural ceiling framing, post-plaster laser survey and precision installation of Rimadesio Cover wardrobes, Zenit walk-ins and Velaria zero-threshold doors in Dubai.',
      },
      ru: {
        title: 'Гардеробные и перегородки Rimadesio в Дубае — Cover, Modulor, Velaria',
        description: 'Комплектация резиденций в Дубае системами Rimadesio (гардеробные Cover и Zenit, перегородки Velaria, панели Modulor): закладные в потолок и точный монтаж.',
      },
      ar: {
        title: 'توريد وتركيب أنظمة خزائن وأبواب Rimadesio الإيطالية في دبي | The Wall Building',
        description: 'تجهيز تدعيم الأسقف والمسح الليزري الدقيق وتركيب خزائن Cover وZenit والقواطع الزجاجية Velaria بدون عتبات من Rimadesio في دبي.',
      },
    },
    heroTitle: {
      uk: 'Rimadesio — архітектура скла й алюмінію без нижніх порогів у Дубаї',
      en: 'Rimadesio — architectural glass wardrobes & partitions in Dubai',
      ru: 'Rimadesio — стеклянные гардеробные и перегородки в потолок в Дубае',
      ar: 'Rimadesio — خزائن الزجاج والفواصل المعمارية بدون عتبات في دبي',
    },
    heroText: {
      uk: 'Встановлюємо гардеробні Cover, стійки Zenit, стінові панелі Modulor та розсувні перегородки Velaria з інтеграцією закладних рейок у гіпсокартон і живленням LED 24V.',
      en: 'Seamless integration of ceiling-recessed Velaria gliding partitions, Cover wardrobe fronts and Modulor aluminum wall systems engineered around Dubai’s luxury villas.',
      ru: 'Закладываем несущие металлические балки в потолок под раздвижные полотна Velaria без нижнего порога, делаем контрольный обмер проёмов и монтируем Cover и Zenit под ключ.',
      ar: 'نجهز الجسور الفولاذية داخل الأسقف لتثبيت أبواب Velaria المنزلقة بدون سكة أرضية، مع الرفع الليزري وتركيب خزائن Cover وZenit بدقة تامة.',
    },
    history: {
      heading: {
        uk: 'Екологічна філософія скла та алюмінію з 1956 року',
        en: 'Pure aluminum & architectural glass craft since 1956',
        ru: 'С 1956 года: чистое стекло, переработанный алюминий и геометрия',
        ar: 'منذ عام 1956: براعة الزجاج المعماري والألمنيوم النقي',
      },
      lead: {
        uk: 'Заснована у 1956 році в Дезіо (первісно Rima Vetraria), компанія Rimadesio перетворила скло й тонкостінний екструдований алюміній на високоточні архітектурні системи зонування та зберігання.',
        en: 'Founded in 1956 as Rima Vetraria by Francesco Malberti and Luigi Riboldi, Rimadesio champions ultra-thin extruded aluminum and tempered glass across seamless residential division.',
        ru: 'Основанная в 1956 году как стекольное производство Rima Vetraria в Брианце фабрика создала узнаваемый язык невесомых конструкций из закалённого стекла и алюминия.',
        ar: 'منذ تأسيسها عام 1956 كمصنع زجاج في بريانزا (Rima Vetraria)، طورت Rimadesio أنظمة عالمية من الألمنيوم المسحوب الدقيق والزجاج المقسّى.',
      },
      body: {
        uk: 'Використання високих 3-метрових скляних систем у Дубаї вимагає ідеально підготовленої інфраструктури: оскільки важкі розсувні двері Velaria та модулі Cover часто кріпляться верхнім підвісом без нижнього рельса на підлозі, ще при монтажі гіпсокартону в стелі закладається несуча сталева балка із рівнем площини ±1,5 мм по всьому прольоту.',
        en: 'Zero-threshold 3 m+ glass room dividers leave stone slab flooring completely uncut, shifting heavy suspension loads overhead into concealed ceiling tracks. Our engineers erect welded steel lintel framing strictly plumb within ±1.5 mm prior to plaster completion so doors glide featherlight.',
        ru: 'Чтобы тяжёлые 3-метровые стеклянные перегородки Velaria ходили одним пальцем без нижней рельсы по дорогому мрамору, вся нагрузка переносится в верхний трек. Мы заранее устанавливаем стальную силовую балку в запотолочном пространстве с контролем горизонта ±1,5 мм.',
        ar: 'لأن الأبواب الزجاجية المرتفعة مثل Velaria تنساب دون أي مجرى أرضي فوق الرخام، فإن كامل وزنها يُعلَّق بالمسار العلوي؛ لذا يركّب فريقنا جسراً فولاذياً متيناً داخل السقف المستعار باستقامة ±1.5 ملم.',
      },
    },
    collections: [
      {
        code: '01',
        name: { uk: 'Cover / Cover Freestanding (скляні гардеробні в стіні)', en: 'Cover & Cover Freestanding Wardrobes', ru: 'Cover (встроенная архитектура гардеробных)', ar: 'نظام خزائن Cover الزجاجية المتكاملة' },
        focus: { uk: 'Пряме кріплення на внутрішній каркас без бічних коробок', en: 'Hinged glass fronts anchored inside seamless structural uprights', ru: 'Остекление фасадами вровень со стеной и встроенным LED-светом', ar: 'واجهات زجاجية بمفصلات غاطسة وإضاءة LED مدمجة' },
        description: {
          uk: 'Унікальна система без видимих задніх стінок: тонке димчасте, рифлене чи лаковане скло на прихованих петлях зі вбудованим 24V світлом прямо у профілі.',
          en: 'Concealed linear illumination etched along anodized structural verticals pairing smoke, fluted and lacquered glass options smoothly.',
          ru: 'Фронтальная система хранения с магнитными замками, светодиодами внутри алюминиевых стоек и богатым выбором фактурного стекла.',
          ar: 'خزائن بتصاميم زجاج مدخن أو مضلّع مع إضاءة خطية داخل قوائم الألمنيوم، دون سماكات خشبية زائدة.',
        },
      },
      {
        code: '02',
        name: { uk: 'Modulor & Zenit (буазері та розпірні стійки підлога-стеля)', en: 'Modulor Wall Panels & Zenit Walk-In', ru: 'Modulor (стеновые панели) и Zenit (стойки)', ar: 'نظام Modulor الجداري وZenit للأدراج والأرفف' },
        focus: { uk: 'Швидке регулювання висоти полиць без отворів на стійках', en: 'Floor-to-ceiling pressure columns with adjustable hanging brackets', ru: 'Свободная планировка открытых полок, комодов и буазери', ar: 'قوائم أرضية للسقف مع تعليق حر للرفوف دون ثقوب' },
        description: {
          uk: 'Архітектурна стінна обвʼязка зі скла, шпону й штучної шкіри Lite, поєднана з відкритими парящими гардеробними Zenit.',
          en: 'Customizable architectural boiserie framing flush doors smoothly alongside open floor-to-ceiling Zenit closet towers.',
          ru: 'Эстетика невесомых парящих тумб и полок на стойках в потолок в сочетании с бесшовными стеновыми панелями.',
          ar: 'ألواح جدارية مدمجة مع أبواب مخفية إلى جانب أعمدة Zenit الخفيفة التي تحمل الرفوف والوحدات بمرونة.',
        },
      },
      {
        code: '03',
        name: { uk: 'Velaria, Daimon, Sail & Moon (розсувні двері й перегородки)', en: 'Velaria, Sail & Moon Architectural Doors', ru: 'Перегородки Velaria, Sail и двери Moon', ar: 'أبواب وفواصل Velaria وSail وMoon' },
        focus: { uk: 'Потайні верхні рейки у стелі та магнітні замки без шуму', en: 'Ceiling-recessed sliders & magnetic acoustic perimeter sealing', ru: 'Нулевой порог на полу и тихое магнитное закрывание', ar: 'انزلاق معلق بالكامل دون عتبة أرضية وأقفال مغناطيسية' },
        description: {
          uk: 'Монументальне скляне зонування між їдальнею, кухнею, гардеробною та кабінетом із тонким профілем 20–30 мм.',
          en: 'Large-format bi-parting acoustic glass panes dividing kitchens, living lounges and offices gently with hidden pocket tracks.',
          ru: 'Тончайшие алюминиевые рамы с двойным остеклением или сеткой ткани внутри триплекса без накладок на мрамор пола.',
          ar: 'فواصل زجاجية مزدوجة أو مطعمة بالنسيج داخل الزجاج بإطارات نحيفة لعزل الروائح والضوضاء بين المطبخ والصالة.',
        },
      },
    ],
    materialsAndTech: {
      heading: {
        uk: 'Вимоги до стелі, скла і підлоги у проєктах Дубая',
        en: 'Zero-Threshold Structural Prep & Glass Specs',
        ru: 'Технические требования монтажа без порога',
        ar: 'متطلبات التأسيس السقفي وزجاج الأمان في دبي',
      },
      intro: {
        uk: 'Застосування безпечного триплексу й загартованого скла у житловому будівництві потребує мінімальних перепадів стяжки і посиленого верху.',
        en: 'Overhead sliding hardware concentrates weight in the ceiling plenum while leaving floor surfaces uncut—requiring strict plumb alignment.',
        ru: 'Подвесные системы переносят вес стеклянных полотен на перекрытие, требуя жёсткой закладной и ровного чистового пола.',
        ar: 'تتركز أحمال الأبواب المعلقة في السقف لحماية الرخام الأرضي، مما يستلزم استواءً دقيقاً للأرضية وجسوراً حديدية علوية.',
      },
      specs: [
        {
          label: { uk: 'Закладна силова балка у стелі ±1,5 мм', en: 'Structural Overhead Lintel Precision', ru: 'Стальная закладная балка в потолке', ar: 'عوارض تثبيت معدنية داخل السقف' },
          value: { uk: 'Монтуємо сталеву трубу до перекриття ще до монтажу гіпсокартонних стель із нішею під вбудований трек.', en: 'Install steel I-beams or square tube spans braced straight into concrete slabs cleanly prior to plaster finishing.', ru: 'Вывариваем жёсткий металлический каркас в перекрытие с проёмом строго под утопленный алюминиевый профиль.', ar: 'لحام وتثبيت جسر فولاذي متصل بالسقف الخرساني لتعليق المسار الغاطس للأبواب.' },
        },
        {
          label: { uk: 'Загартоване безпечне скло і тканини в триплексі', en: 'Tempered & Laminated Fabric Glass', ru: 'Безопасное стекло 8–10 мм и триплекс', ar: 'الزجاج المقسّى والمطعم بالأنسجة' },
          value: { uk: 'Оздоблювальне скло Ecolorsystem на водній основі, дзеркала й сітка, герметично запаяна всередині скла.', en: 'Water-based low-emission lacquered glasses alongside metallic mesh-laminated safety panels built cleanly for families.', ru: 'Водно-экологичные лаковые стёкла и безопасный триплекс с металлической или текстильной сеткой внутри.', ar: 'زجاج مطلي بألوان مائية صحية وزجاج ثلاثي الطبقات آمن مطعم بشبك معدني أو حرير.' },
        },
        {
          label: { uk: 'Сумісне розведення слабкого струму 24V (Cover/Zenit)', en: 'Concealed Vertical LED Wiring', ru: 'Скрытая электрика подсветки Cover / Zenit', ar: 'تمديدات الإضاءة الخفية 24V في الأعمدة' },
          value: { uk: 'Приховані сервісні траси під блоки живлення гардеробних у шафах або за верхньою панеллю Modulor.', en: 'Hide dimmable vertical profile transformers inside upper crown plenums matching bedroom Lutron scenes.', ru: 'Питание вертикальных диодных стоек заводится сверху без единого видимого разъёма на полочке.', ar: 'إدخال كابلات الإضاءة من الأعلى داخل القوائم المعدنية دون أي أسلاك ظاهرة على الأرفف.' },
        },
        {
          label: { uk: 'Двостороннє мʼяке демпфування ходу', en: 'Hydraulic Soft-Closing Brakes', ru: 'Плавный доводчик в обе стороны', ar: 'مخمدات إغلاق ناعمة بالاتجاهين' },
          value: { uk: 'Механізм зупиняє і мʼяко підтягує полотно вагою до 100+ кг у кінцевій точці без стуку про стіну.', en: 'Damped carriage runners slow heavy full-height sliding doors smoothly over the last 8 cm cleanly.', ru: 'Двери весом до 100 кг мягко замедляются в конце хода и беззвучно фиксируются в ответной планке.', ar: 'تتباطأ الأبواب الثقيلة بانسيابية في السنتيمترات الأخيرة وتغلق بصمت تام.' },
        },
      ],
    },
    applications: {
      heading: {
        uk: 'Простори, переосмислені системами Rimadesio',
        en: 'Architectural zones defined by glass & aluminum',
        ru: 'Сценарии применения в резиденциях Дубая',
        ar: 'تطبيقات أنظمة Rimadesio في منازل دبي',
      },
      intro: {
        uk: 'Прозорі й рифлені площини зберігають світло наскрізь по всьому поверху, чітко розмежовуючи зони шуму й запахів.',
        en: 'Maintaining open daylight flow cleanly while isolating acoustic or culinary zones across luxury villas.',
        ru: 'Прозрачные и рифлёные перегородки пропускают свет залива вглубь помещения, отсекая звук и запахи кухни.',
        ar: 'الحفاظ على مرور ضوء النهار الطبيعي داخل الفيلا مع عزل روائح المطبخ أو ضجيج الصالة عند الحاجة.',
      },
      spaces: [
        {
          title: { uk: 'Розмежування шоу-кухні й парадної їдальні (Velaria)', en: 'Show Kitchen-to-Dining Acoustic Dividers', ru: 'Изоляция кухни от гостиной без утери объёма', ar: 'فصل المطبخ المفتوح عن الصالة بشفافية' },
          text: { uk: 'Двостулкові прозорі двері заїжджають у стіну на 100% при прийомах гостей та ізолюють кухню при готуванні.', en: 'Pocket sliding doors retract cleanly into hollow wall cavities for open dinner gatherings or close cleanly when frying.', ru: 'Раздвижные полотна полностью уезжают в пенал стены во время банкета или закрываются для тишины и изоляции.', ar: 'تنسحب الأبواب داخل الجدار تماماً عند استقبال الضيوف أو تغلق لعزل روائح الطهي.' },
        },
        {
          title: { uk: 'Прохідні скляні гардеробні майстер-блоків (Cover)', en: 'Museum-Lit Master Dressing Rooms (Cover)', ru: 'Гардеробные-витрины класса бутика', ar: 'غرف الملابس الزجاجية المضاءة بتصميم البوتيك' },
          text: { uk: 'Темне димчасте або бронзове скло перетворює колекцію одягу й сумок на підсвічену галерею без пилу.', en: 'Reflected bronze vitrines shield couture wardrobes against coastal dust while highlighting interior textures calmly.', ru: 'Стекло в цвете темная бронза защищает гардероб от пыли и деликатно подсвечивает вещи.', ar: 'واجهات زجاجية برونزية تحمي المقتنيات والأزياء من الغبار مع إضاءة داخلية هادئة تبرز التفاصيل.' },
        },
        {
          title: { uk: 'Монолітні дверні блоки врівень із панелями (Moon / Modulor)', en: 'Flush Wall-Clad Passages (Modulor & Moon)', ru: 'Единая плоскость стен буазери и скрытых дверей', ar: 'جدران متواصلة بأبواب متساوية المستوى' },
          text: { uk: 'Скляні стінові модулі Modulor у поєднанні з двосторонніми дверима Moon без видимих наличників.', en: 'Coordinated glazed wall cladding aligned flush around concealed aluminum jambs cleanly.', ru: 'Цельная плоскость стен в отделке матового стекла или шпона, в которой скрыта дверь в санузел или спальню.', ar: 'ألواح جدارية زجاجية أو خشبية تخفي مدخل الجناح أو الحمام دون أي إطارات بارزة.' },
        },
      ],
    },
    dubaiProcurement: {
      heading: {
        uk: 'Етапи інтеграції та монтажу Rimadesio в ОАЕ',
        en: 'Structural lintel, survey & glass fitting workflow',
        ru: 'Этапы проектирования, доставки и монтажа в Дубае',
        ar: 'مراحل التجهيز والمسح والتركيب في دبي',
      },
      intro: {
        uk: 'Найважливіше у роботі з Rimadesio — ідеальна будівельна підготовка отворів і симетричне вирівнювання профілів без напруги скла.',
        en: 'Achieving effortless gliding depends directly on ceiling lintel rigidity, plumb laser floor surveying and factory-trained fitting.',
        ru: 'Сопровождаем каждый шаг: от сварки потолочных балок на стройке до выверения лазерного уровня перед заказом и чистовой юстировки.',
        ar: 'من تجهيز الجسور الحديدية بالسقف وأخذ المقاسات الليزرية بعد التشطيب إلى التثبيت والوزن النهائي للأبواب.',
      },
      inclusions: [
        { uk: 'Проєкт силової балки в перекритті під верхні рейки', en: 'Structural overhead steel framing blueprint', ru: 'Чертежи и монтаж силовых балок под подвесные рельсы', ar: 'مخططات وتثبيت الجسور الفولاذية العلوية' },
        { uk: '3D-лазерне обмірювання після стяжки й мармуру', en: 'Post-floor laser dimensional sign-off', ru: 'Контрольный лазерный замер по чистовому камню/паркету', ar: 'المسح الليزري الدقيق بعد تركيب الرخام والباركيه' },
        { uk: 'Заводське пакування та страхування великих стекол до ОАЕ', en: 'A-frame glass shipping & UAE customs hold', ru: 'Специальный импорт крупного закалённого стекла в Дубай', ar: 'شحن خاص لألواح الزجاج المقسّى والتخليص في دبي' },
        { uk: 'Налагодження демпферів і приймання зазору полотен', en: 'Hydraulic soft-close calibration & plumb setup', ru: 'Чистовой монтаж, калибровка магнитов и сдача без порога', ar: 'معايرة الإغلاق الصامت والأقفال المغناطيسية والتسليم' },
      ],
      steps: [
        {
          title: { uk: 'Закладання балки та вбудованого стельового профілю', en: 'Ceiling Lintel & Track Pocket Integration', ru: 'Закладка балки и скрытого верхнего профиля', ar: 'تأسيس الجسر المعدني والمجرى السقفي' },
          text: { uk: 'Закріплюємо сталевий каркас до перекриття й монтуємо чорновий трек урівень із майбутнім гіпсокартоном.', en: 'Bolt structural steel header beams cleanly into ceiling soffits and embed flush ceiling profiles.', ru: 'Монтируем потолочный несущий профиль до чистового потолка ГКЛ строго по лазерному горизонту.', ar: 'تثبيت العوارض الحديدية ومسار الألمنيوم المخفي بميزان الليزر قبل إغلاق الجبس.' },
        },
        {
          title: { uk: 'Лазерний обмір прорізів та запуск в Дезіо', en: 'Post-Floor Survey & Brianza Production', ru: 'Чистовой обмер и заказ на заводе в Дезио', ar: 'المسح بعد التشطيب والتصنيع في ديسيو' },
          text: { uk: 'Знімаємо точні висоти (до 0,5 мм) вже після укладання каменю й паркету для випуску точного скла.', en: 'Capture height variations cleanly once finished flooring cures before Italian factory glazing cuts.', ru: 'Измеряем чистовой проём от готового пола до потолка и запускаем пошив/резку под индивидуальный размер.', ar: 'قياس الارتفاع الصافي بعد انتهاء الأرضيات والأسقف قبل إطلاق تصنيع الزجاج والألمنيوم في إيطاليا.' },
        },
        {
          title: { uk: 'Логістика великих полотен на спеціалізованих стійках', en: 'Protected Glass Freight & UAE Clearance', ru: 'Доставка в Дубай на пирамидах и склад', ar: 'الشحن المؤمن للأبواب والتخزين بدبي' },
          text: { uk: 'Доставляємо панелі висотою 3+ м із перевіркою герметичності триплексу і зберігаємо до фіналу.', en: 'Ship tall 3 m+ glass slabs upright inside climate crates, holding safely until house painters finish.', ru: 'Привозим полотна вертикально на усиленных рамах, исключая удары углов.', ar: 'نقل الزجاج عمودياً على حوامل مبطنة وتخزينه بأمان حتى انتهاء كافة أعمال الصبغ.' },
        },
        {
          title: { uk: 'Монтаж, налаштування демпферів і LED-світла', en: 'Installation & Soft-Close Balancing', ru: 'Монтаж, балансировка хода и подключение света', ar: 'التركيب الميزاني وضبط الانزلاق والإضاءة' },
          text: { uk: 'Регулюємо каретки, налаштовуємо мʼяке гальмування в кінці ходу та здаємо бездоганний результат.', en: 'Hang doors plumb, verify uniform vertical sightlines and connect 24V closet profile dimmers cleanly.', ru: 'Выставляем двери без затирания, настраиваем доводчики и подключаем внутреннюю подсветку.', ar: 'تعليق الألواح، وضبط التوقف الهادئ والفواصل الموحدة، وربط إضاءة الخزائن.' },
        },
      ],
    },
    alternativeSlugs: ['poliform', 'molteni-c', 'hafele'],
    relatedServices: ['procurement', 'interior-design', 'furniture'],
    relatedProjects: ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    faq: [
      {
        q: { uk: 'Чи є ви офіційним салоном чи дилером Rimadesio?', en: 'Is The Wall Building an official Rimadesio showroom?', ru: 'Вы официальный дилер или салон Rimadesio в Дубае?', ar: 'هل The Wall Building صالة عرض أو وكيل رسمي لعلامة Rimadesio؟' },
        a: {
          uk: 'Ні, ми не заявляємо статус офіційного дилера. Як незалежна будівельно-інжинірингова компанія повного циклу ми готуємо вузли прорізів, закуповуємо оригінальні системи за дизайн-проєктом і монтуємо під ключ.',
          en: 'No. We operate independently as a full-cycle construction, fit-out and procurement contractor without claiming official dealership status—managing structural rough-in, European import and precision installation.',
          ru: 'Нет. Мы не заявляем статус официального дилера — работаем как независимая компания строительства и комплектации, подготавливая проёмы на стройке, закупая оригинальные системы по проекту и выполняя точный монтаж в Дубае.',
          ar: 'لا ندّعي صفة الوكيل الرسمي أو صالة العرض؛ نعمل كشركة هندسية وبناء وتوريد مستقلة تتولى تجهيز الجسور السقفية وشراء الأنظمة الأصلية وتركيبها في دبي.',
        },
      },
      {
        q: { uk: 'Чи залишаються якісь поріжки або рельси на мармуровій підлозі при розсувних перегородках?', en: 'Do Rimadesio Velaria sliding room dividers require floor tracks cut into marble?', ru: 'Нужно ли пилить мрамор пола под нижнюю рельсу для перегородок Rimadesio?', ar: 'هل تتطلب أبواب Rimadesio قص الرخام الأرضي لتثبيت سكة سفلية؟' },
        a: {
          uk: 'Ні. Підвісна конструкція працює виключно на прихованому верхньому треку у стелі — на підлозі може кріпитися лише крихітний непомітний напрямний штифт збоку біля прорізу або система взагалі обходиться без доріжок на мармурі.',
          en: 'No cutting along your floor span cleanly—doors suspend completely from hidden ceiling rollers, using only one discreet floor guide pin tucked strictly inside the jamb edge out of sight.',
          ru: 'Нет. Полотна полностью подвешены сверху — по всей ширине прохода мрамор или паркет остаётся абсолютно целым без пропилов и рельс, а боковая направляющая скрывается за краем откоса.',
          ar: 'لا، تُعلَّق الأبواب بالكامل في المسار السقفي المخفي، وتبقى الأرضية الرخامية متواصلة بالكامل دون أي مجرى أو قص على طول الفتحة.',
        },
      },
      {
        q: { uk: 'Чи можна монтувати систему Cover без ідеально рівних оштукатурених стін позаду?', en: 'What wall tolerances are required before measuring Cover or Velaria systems?', ru: 'Насколько ровными должны быть проёмы и полы для систем Rimadesio?', ar: 'ما مستوى استواء الجدران والأرضية المطلوب لأنظمة Rimadesio؟' },
        a: {
          uk: 'Перегородки і вбудовані гардеробні в алюмінієвому профілі вимагають високої точності (±1,5–2 мм по вертикалі та рівню підлоги). Наш технічний нагляд контролює штукатурку та стяжку до проведення фінального лазерного обміру.',
          en: 'Architectural aluminum framing performs best within strict ±1.5–2 mm plumb and floor flatness tolerances—verified directly by our technical supervision team prior to releasing production.',
          ru: 'Минималистичный профиль не допускает кривых стен: перепад уровня по полу и откосам должен укладываться в ±1,5–2 мм. Наша бригада контролирует штукатурку и стяжку заранее.',
          ar: 'تتطلب الإطارات الألمنيومية النحيفة استواءً دقيقاً في حدود ±1.5–2 ملم للفتحات والأرضية؛ وهو ما يضبطه إشرافنا الفني قبل الرفع الليزري.',
        },
      },
    ],
  },
  ...batchDs3a,
}

export default brandsMap

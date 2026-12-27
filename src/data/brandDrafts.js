/**
 * Centralized draft manufacturer database across all 25 categories (§11).
 * Shared builders keep the bundle lean while providing full 4-language metadata,
 * multi-category membership (zero duplicates) and search indexing.
 * Draft records are NEVER emitted to sitemap.xml or standalone /brands/:slug pages.
 */

const C = {
  IT: { uk: 'Італія', en: 'Italy', ru: 'Италия', ar: 'إيطاليا' },
  DE: { uk: 'Німеччина', en: 'Germany', ru: 'Германия', ar: 'ألمانيا' },
  CH: { uk: 'Швейцарія', en: 'Switzerland', ru: 'Швейцария', ar: 'سويسرا' },
  AT: { uk: 'Австрія', en: 'Austria', ru: 'Австрия', ar: 'النمسا' },
  ES: { uk: 'Іспанія', en: 'Spain', ru: 'Испания', ar: 'إسبانيا' },
  FR: { uk: 'Франція', en: 'France', ru: 'Франция', ar: 'فرنسا' },
  UK: { uk: 'Велика Британія', en: 'United Kingdom', ru: 'Великобритания', ar: 'المملكة المتحدة' },
  US: { uk: 'США', en: 'United States', ru: 'США', ar: 'الولايات المتحدة' },
  DK: { uk: 'Данія', en: 'Denmark', ru: 'Дания', ar: 'الدنمارك' },
  BE: { uk: 'Бельгія', en: 'Belgium', ru: 'Бельгия', ar: 'بلجيكا' },
  NL: { uk: 'Нідерланди', en: 'Netherlands', ru: 'Нидерланды', ar: 'هولندا' },
  SE: { uk: 'Швеція', en: 'Sweden', ru: 'Швеция', ar: 'السويد' },
  NO: { uk: 'Норвегія', en: 'Norway', ru: 'Норвегия', ar: 'النرويج' },
  JP: { uk: 'Японія', en: 'Japan', ru: 'Япония', ar: 'اليابان' },
  KR: { uk: 'Південна Корея', en: 'South Korea', ru: 'Южная Корея', ar: 'كوريا الجنوبية' },
  AE: { uk: 'ОАЕ', en: 'UAE', ru: 'ОАЭ', ar: 'الإمارات' },
  PT: { uk: 'Португалія', en: 'Portugal', ru: 'Португалия', ar: 'البرتغال' },
  CZ: { uk: 'Чехія', en: 'Czechia', ru: 'Чехия', ar: 'التشيك' },
  CA: { uk: 'Канада', en: 'Canada', ru: 'Канада', ar: 'كندا' },
  LU: { uk: 'Люксембург', en: 'Luxembourg', ru: 'Люксембург', ar: 'لوكسمبورغ' },
  PL: { uk: 'Польща', en: 'Poland', ru: 'Польша', ar: 'بولندا' },
  IL: { uk: 'Ізраїль', en: 'Israel', ru: 'Израиль', ar: 'إسرائيل' },
  NZ: { uk: 'Нова Зеландія', en: 'New Zealand', ru: 'Новая Зеландия', ar: 'نيوزيلندا' },
}

const d = (slug, name, countryKey, categories, spec, aliases = []) => {
  const c = C[countryKey]
  return {
    id: `draft-${slug}`,
    slug,
    name,
    aliases: [name, ...aliases],
    publicationStatus: 'draft',
    country: c,
    categories,
    category: categories[0],
    subcategories: {
      uk: [spec.uk],
      en: [spec.en],
      ru: [spec.ru],
      ar: [spec.ar],
    },
    productTypes: spec,
    cardMeta: {
      uk: `${c.uk} · ${spec.uk}`,
      en: `${c.en} · ${spec.en}`,
      ru: `${c.ru} · ${spec.ru}`,
      ar: `${c.ar} · ${spec.ar}`,
    },
    seoTitle: null,
    seoDescription: null,
    heroImage: null,
    cardImage: null,
    gallery: [],
    faq: [],
    relatedBrands: [],
    relatedServices: ['procurement', 'interior-design'],
  }
}

export const draftBrands = [
  // 01. Премиальная мебель (Minotti is published)
  d('molteni-c', 'Molteni&C', 'IT', ['premium-furniture'], { uk: 'Модульні вітальні та меблеві системи', en: 'Architectural living & joinery systems', ru: 'Модульные гостиные и системы', ar: 'أنظمة المعيشة والخزائن المعمارية' }, ['Molteni', 'Молтени']),
  d('poliform', 'Poliform', 'IT', ['premium-furniture', 'dressing-systems'], { uk: 'Меблі, кухні та гардеробні системи', en: 'Architectural living, wardrobes & systems', ru: 'Мебель, кухни и гардеробные', ar: 'المعيشة الفاخرة وغرف الملابس' }, ['Полиформ', 'بوليفورم']),
  d('bb-italia', 'B&B Italia', 'IT', ['premium-furniture'], { uk: 'Сучасні мʼякі меблі та архітектурні дивани', en: 'Contemporary designer living furniture', ru: 'Современная дизайнерская мебель', ar: 'أثاث معيشي معاصر وأرائك مصممة' }, ['BB Italia', 'Би энд Би']),
  d('flexform', 'Flexform', 'IT', ['premium-furniture'], { uk: 'Італійські дивани й вітальні преміум-класу', en: 'Tailored Italian sofas & living', ru: 'Итальянские диваны и гостиные', ar: 'أرائك إيطالية مفصّلة لغرف المعيشة' }, ['Флексформ']),
  d('cassina', 'Cassina', 'IT', ['premium-furniture'], { uk: 'Авангардні та ліцензовані класичні меблі', en: 'Iconic modernist & living collections', ru: 'Знаковая итальянская мебель', ar: 'تصاميم أيقونية حديثة للمعيشة' }, ['Кассина']),
  d('giorgetti', 'Giorgetti', 'IT', ['premium-furniture'], { uk: 'Скульптурні меблі з масиву дерева й шкіри', en: 'Cabinetmaking & timber sculpture luxury', ru: 'Скульптурная мебель из массива', ar: 'نجارة فاخرة ومنحوتات خشبية وجلدية' }, ['Джорджетти']),
  d('baxter', 'Baxter', 'IT', ['premium-furniture'], { uk: 'Елітна шкіра ручної обробки і мармур', en: 'Hand-crafted leather & natural stone seating', ru: 'Кожаная мебель ручной работы', ar: 'أثاث جلدي مشغول يدوياً مع الرخام' }, ['Бакстер']),
  d('maxalto', 'Maxalto', 'IT', ['premium-furniture'], { uk: 'Неокласична колекція житлових інтерʼєрів', en: 'Contemporary classic Italian residences', ru: 'Современная классика (B&B Group)', ar: 'أثاث كلاسيكي معاصر للمجالس والغرف' }, ['Максальто']),
  d('living-divani', 'Living Divani', 'IT', ['premium-furniture'], { uk: 'Ультрамінімалістичні дивани й мʼякі групи', en: 'Architectural minimalist upholstered systems', ru: 'Минималистичные диваны и кресла', ar: 'أرائك معمارية فائقة البساطة' }, ['Ливинг Дивани']),
  d('porro', 'Porro', 'IT', ['premium-furniture', 'dressing-systems'], { uk: 'Столи, вітрини і модульні гардеробні системи', en: 'Precision wooden tables, cabinets & wardrobes', ru: 'Столы, шкафы и гардеробные системы', ar: 'طاولات خشبية وأنظمة خزائن دقيقة' }, ['Порро']),
  d('riva-1920', 'Riva 1920', 'IT', ['premium-furniture'], { uk: 'Масив дерева, каурі та авторські столи', en: 'Solid timber dining tables & woodcraft', ru: 'Массив редкой древесины и столы', ar: 'طاولات خشب طبيعي مصمت وأعمال فنية' }, ['Рива 1920']),

  // 02. Кухни
  d('boffi', 'Boffi', 'IT', ['kitchens'], { uk: 'Архітектурні кухні та ванні системи', en: 'Architectural monolithic kitchen systems', ru: 'Архитектурные кухни и моноблоки', ar: 'مطابخ معمارية إيطالية متكاملة' }, ['Боффи', 'بوفي']),
  d('bulthaup', 'Bulthaup', 'DE', ['kitchens'], { uk: 'Інженерні кухні класу b3 і b2', en: 'Architectural precision kitchen engineering', ru: 'Инженерные немецкие кухни b3', ar: 'مطابخ ألمانية بدقة هندسية متناهية' }, ['Бультхауп', 'بولتوب']),
  d('valcucine', 'Valcucine', 'IT', ['kitchens'], { uk: 'Скляні й ультратонкі кухні зі спеченого каменю', en: 'Lightweight architectural glass & stone kitchens', ru: 'Стеклянные и ультралёгкие кухни', ar: 'مطابخ زجاجية ومبتكرة خفيفة الوزن' }, ['Валькучине']),
  d('siematic', 'SieMatic', 'DE', ['kitchens'], { uk: 'Кухонні системи Pure, Urban і Classic', en: 'German handleless & classic bespoke kitchens', ru: 'Немецкие кухни без ручек и классика', ar: 'مطابخ ألمانية بدون مقابض وكلاسيكية' }, ['Зиматик', 'سيماتيك']),
  d('poggenpohl', 'Poggenpohl', 'DE', ['kitchens'], { uk: 'Елітні кухонні острови та архітектура фасадів', en: 'Bespoke architectural kitchen manufacturing', ru: 'Люксовые немецкие кухни на заказ', ar: 'أعرق مصانع المطابخ الألمانية الفاخرة' }, ['Поггенполь']),
  d('scavolini', 'Scavolini', 'IT', ['kitchens'], { uk: 'Сучасні італійські кухні та житлові системи', en: 'Contemporary modular Italian kitchens', ru: 'Современные итальянские кухни', ar: 'مطابخ إيطالية معيارية حديثة' }, ['Скаволини']),
  d('arclinea', 'Arclinea', 'IT', ['kitchens'], { uk: 'Професійні домашні шоу-кухні з нержавіючої сталі', en: 'Gourmet stainless steel architectural kitchens', ru: 'Профессиональные шоу-кухни из стали и камня', ar: 'مطابخ عرض احترافية من الستيل والحجر' }, ['Арклинеа']),
  d('dada', 'Dada', 'IT', ['kitchens'], { uk: 'Кухонний напрям Molteni&C|Dada Engineered', en: 'Molteni Group architectural kitchens', ru: 'Кухонное подразделение Molteni Group', ar: 'قسم المطابخ المعمارية لمجموعة Molteni' }, ['Дада', 'Dada Engineered']),
  d('ernestomeda', 'Ernestomeda', 'IT', ['kitchens'], { uk: 'Високотехнологічні італійські кухні', en: 'Engineered Italian contemporary kitchens', ru: 'Дизайнерские технологичные кухни', ar: 'مطابخ إيطالية بتقنيات تصميم متطورة' }, ['Эрнестомеда']),
  d('pedini', 'Pedini', 'IT', ['kitchens'], { uk: 'Округлі та модульні кухонні острови', en: 'Curved & bespoke Italian kitchen cabinetry', ru: 'Радиусные и модульные итальянские кухни', ar: 'جزر مطابخ إيطالية منحنية ومخصصة' }, ['Педини']),

  // 03. Освещение (Flos is published)
  d('artemide', 'Artemide', 'IT', ['lighting'], { uk: 'Дизайнерське і світлотехнічне освітлення', en: 'Iconic architectural & decorative lighting', ru: 'Дизайнерский и архитектурный свет', ar: 'إضاءة معمارية وديكورية إيطالية رائدة' }, ['Артемиде']),
  d('vibia', 'Vibia', 'ES', ['lighting'], { uk: 'Мінімалістичні світильники й світлові стрічки', en: 'Minimalist spatial lighting compositions', ru: 'Минималистичные световые инсталляции', ar: 'تركيبات إضاءة مكانية إسبانية حديثة' }, ['Вибиа']),
  d('occhio', 'Occhio', 'DE', ['lighting'], { uk: 'Модульні преміальні світильники з оптикою і жестами', en: 'Precision lens luminaires & touchless control', ru: 'Премиальный свет с оптикой и управлением жестами', ar: 'وحدات إضاءة ألمانية بعدسات وتوجيه ذكي' }, ['Оккио']),
  d('delta-light', 'Delta Light', 'BE', ['lighting'], { uk: 'Вбудований безрамний і фасадний світлодіодний світ', en: 'Trimless recessed architectural & landscape light', ru: 'Встраиваемый безрамочный архитектурный свет', ar: 'إضاءة معمارية غاطسة وخارجية بدون إطار' }, ['Дельта Лайт']),
  d('iguzzini', 'iGuzzini', 'IT', ['lighting'], { uk: 'Професійна оптична інженерія інтерʼєрів', en: 'Museum-grade architectural indoor/outdoor light', ru: 'Профессиональный архитектурный и галерейный свет', ar: 'إضاءة معمارية ومتحفية بمعايير دقيقة' }, ['Игуццини']),
  d('foscarini', 'Foscarini', 'IT', ['lighting'], { uk: 'Скульптурні дизайнерські люстри й торшери', en: 'Sculptural statement lighting fixtures', ru: 'Скульптурные люстры, бра и торшеры', ar: 'ثريات ومنحوتات ضوئية معاصرة' }, ['Фоскарини']),
  d('tom-dixon', 'Tom Dixon', 'UK', ['lighting'], { uk: 'Світильники з полірованої латуні, міді та скла', en: 'Brass, copper & blown glass decorative lighting', ru: 'Светильники из латуни, стекла и меди', ar: 'إضاءة بريطانية من النحاس والزجاج المنفوخ' }, ['Том Диксон']),
  d('bocci', 'Bocci', 'CA', ['lighting'], { uk: 'Каскадні скляні арт-люстри для других світів', en: 'Hand-blown cascading chandelier installations', ru: 'Каскадные арт-люстры ручной выдувки', ar: 'ثريات زجاجية شلالية مخصصة للأسقف العالية' }, ['Боччи']),
  d('lasvit', 'Lasvit', 'CZ', ['lighting'], { uk: 'Монументальні світлові інсталяції з богемського скла', en: 'Bespoke architectural Bohemian crystal lighting', ru: 'Световые инсталляции из богемского стекла', ar: 'تركيبات وثريات الكريستال البوهيمي الفاخرة' }, ['Ласвит']),
  d('preciosa', 'Preciosa', 'CZ', ['lighting'], { uk: 'Кришталеві люстри та світлові інсталяції', en: 'Bespoke Czech crystal architectural chandeliers', ru: 'Хрустальные люстры и композиции на заказ', ar: 'ثريات الكريستال التشيكي والتصاميم الخاصة' }, ['Прециоза']),
  d('louis-poulsen', 'Louis Poulsen', 'DK', ['lighting'], { uk: 'Скандинавські безблікові світильники PH', en: 'Danish glare-free architectural icons', ru: 'Скандинавский дизайн-свет (PH Series)', ar: 'أيقونات الإضاءة الدنماركية الخالية من الوهج' }, ['Луис Поульсен']),
  d('davide-groppi', 'Davide Groppi', 'IT', ['lighting'], { uk: 'Тонкі архітектурні акценти й бездротові лінії', en: 'Minimalist poetic light wires & spots', ru: 'Сверхлёгкие акценты и световые композиции', ar: 'إضاءة معمارية دقيقة بتصاميم شاعرية' }, ['Давиде Гроппи']),
  d('lutron', 'Lutron', 'US', ['lighting', 'smart-home'], { uk: 'Диммування освітлення, автоматика штор і сцени HomeWorks', en: 'HomeWorks lighting dimming & motorized shade controls', ru: 'Системы диммирования, штор и автоматизации HomeWorks', ar: 'أنظمة التحكم وتعتيم الإضاءة والستائر الآلية' }, ['Лутрон', 'لوترون']),

  // 04. Сантехника (Gessi is published)
  d('dornbracht', 'Dornbracht', 'DE', ['sanitaryware'], { uk: 'Німецькі вбудовані змішувачі й душові спа-модулі', en: 'Architectural precision brassware & spa', ru: 'Премиальные немецкие смесители и СПА-модули', ar: 'خلاطات ألمانية معمارية فائقة الدقة والسبا' }, ['Дорнбрахт', 'دورنبرخت']),
  d('axor', 'AXOR', 'DE', ['sanitaryware'], { uk: 'Дизайнерська сантехніка (бренд Hansgrohe SE)', en: 'Designer bathroom collections (Hansgrohe Group)', ru: 'Дизайнерские коллекции (группа Hansgrohe SE)', ar: 'مجموعات خلاطات مصممة من مجموعة هانزجروهي' }, ['Аксор']),
  d('hansgrohe', 'Hansgrohe', 'DE', ['sanitaryware'], { uk: 'Душові системи й інженерія iBox', en: 'Rainfinity showers & iBox universal rough-ins', ru: 'Душевые системы и встраиваемая база iBox', ar: 'أنظمة الدش الألمانية ووحدات iBox المخفية' }, ['Хансгрое']),
  d('grohe', 'Grohe', 'DE', ['sanitaryware'], { uk: 'Інсталяції, смарт-системи та серія Atrio / Allure', en: 'Architectural brassware & concealed cisterns', ru: 'Смесители Grohe Spa, термостаты и инсталляции', ar: 'خلاطات Grohe Spa وأنظمة التأسيس المخفية' }, ['Грое']),
  d('fantini', 'Fantini', 'IT', ['sanitaryware'], { uk: 'Дизайнерські італійські змішувачі з озера Орта', en: 'Architectural Italian faucets & bath valves', ru: 'Дизайнерские итальянские смесители', ar: 'خلاطات إيطالية مصممة لدورات المياه الفاخرة' }, ['Фантини']),
  d('vola', 'VOLA', 'DK', ['sanitaryware'], { uk: 'Данський мінімалізм вбудованих змішувачів із 1968 року', en: 'Modular Scandinavian architectural taps', ru: 'Датские минималистичные встроенные смесители', ar: 'خلاطات دنماركية مدمجة بتصميم أيقوني بسيط' }, ['Вола']),
  d('thg-paris', 'THG Paris', 'FR', ['sanitaryware'], { uk: 'Ювелірна сантехніка із золота, кришталю й каменю', en: 'Haute-couture French crystal, gold & porcelain taps', ru: 'Французские ювелирные смесители для вилл и дворцов', ar: 'خلاطات فرنسية مرصعة بالكريستال والذهب' }, ['ТХГ Париж']),
  d('kohler', 'Kohler', 'US', ['sanitaryware'], { uk: 'Раковини, інтелектуальні унітази й чавунні ванни', en: 'Smart WCs, architectural basins & fixtures', ru: 'Керамика, смарт-унитазы и сантехнические коллекции', ar: 'أطقم صحية ذكية ومغاسل وأحواض أمريكية' }, ['Колер']),
  d('toto', 'TOTO', 'JP', ['sanitaryware'], { uk: 'Технологічні японські смарт-унітази Neorest / Washlet', en: 'Flagship Japanese Neorest & Washlet smart toilets', ru: 'Японские смарт-унитазы Neorest и Washlet', ar: 'المراحيض اليابانية الذكية Neorest وWashlet' }, ['Тото', 'توتو']),
  d('duravit', 'Duravit', 'DE', ['sanitaryware'], { uk: 'Німецька кераміка, ванни й меблі ванних кімнат', en: 'Designer sanitary ceramics & SensoWash systems', ru: 'Немецкая керамика, ванны и тумбы', ar: 'السيراميك الصحي الألماني وأحواض الاستحمام' }, ['Дюравит']),
  d('villeroy-boch', 'Villeroy & Boch', 'DE', ['sanitaryware'], { uk: 'Кераміка TitanCeram і акрил Quaryl', en: 'TitanCeram basins & Quaryl wellness tubs', ru: 'Керамика TitanCeram и ванны Quaryl', ar: 'أطقم سيراميك TitanCeram وأحواض استحمام' }, ['Виллерой энд Бох']),
  d('antoniolupi', 'Antoniolupi', 'IT', ['sanitaryware'], { uk: 'Монолітні раковини й ванни з каменю і Cristalmood', en: 'Sculptural stone & Cristalmood bath architecture', ru: 'Скульптурные ванны и умывальники из камня', ar: 'مغاسل وأحواض نحتية إيطالية من الحجر وCristalmood' }, ['Антониолупи']),
  d('agape', 'Agape', 'IT', ['sanitaryware'], { uk: 'Архітектурний дизайн ванних кімнат з Італії', en: 'Iconic architectural bathroom furnishings', ru: 'Архитектурные ванны и системы умывальников', ar: 'تصاميم معمارية إيطالية فاخرة للحمامات' }, ['Агапе']),
  d('cea-design', 'CEA Design', 'IT', ['sanitaryware'], { uk: 'Змішувачі з точеної нержавіючої сталі AISI 316L', en: 'Marine-grade AISI 316L stainless steel brassware', ru: 'Смесители из морской нержавеющей стали AISI 316L', ar: 'خلاطات معمارية من الستيل البحري المقاوم للتآكل' }, ['СЕА Дизайн']),

  // 05. Мебельная фурнитура (Blum, Hettich, Hafele are published)
  d('grass', 'Grass', 'AT', ['furniture-hardware'], { uk: 'Напрямні та висувні системи Vionaro / Nova Pro', en: 'Austrian Vionaro drawer & Dynapro runners', ru: 'Австрийские системы выдвижения Vionaro и петли', ar: 'أنظمة الأدراج والمجاري النمساوية الدقيقة' }, ['Грасс']),
  d('salice', 'Salice', 'IT', ['furniture-hardware'], { uk: 'Італійські петлі Air, розсувні й поворотні механізми', en: 'Invisible Air hinges & concealed pocket door hardware', ru: 'Итальянские невидимые петли Air и раздвижные узлы', ar: 'مفصلات Air المخفية وإكسسوارات الخزائن الإيطالية' }, ['Саличе']),
  d('fgv', 'FGV', 'IT', ['furniture-hardware'], { uk: 'Італійська корпусна фурнітура та довідники', en: 'Italian cabinet hinges & soft-close runners', ru: 'Итальянские петли и выдвижные механизмы', ar: 'مفصلات وأنظمة سحب إيطالية للخزائن' }, []),
  d('kessebohmer', 'Kesseböhmer', 'DE', ['furniture-hardware'], { uk: 'Висувні колони й кутові механізми для кухонь', en: 'Pantry tandem racks & corner LeMans hardware', ru: 'Выкатные пеналы и умные угловые системы LeMans', ar: 'سلال وتجهيزات الزوايا وخزائن المؤن الذكية' }, ['Кессебемер', 'Kessebohmer']),
  d('vauth-sagel', 'Vauth-Sagel', 'DE', ['furniture-hardware'], { uk: 'Системи внутрішнього зберігання і сортування', en: 'Modular corner & tall larder storage hardware', ru: 'Немецкие выдвижные корзины и системы хранения', ar: 'أنظمة تخزين وتنظيم داخلية للمطابخ الألمانية' }, ['Ваут Загель']),
  d('sugatsune', 'Sugatsune', 'JP', ['furniture-hardware'], { uk: 'Преміальні японські компланарні й приховані петлі', en: 'Japanese stainless & coplanar architectural hardware', ru: 'Японские петли без люфта и механизмы из стали', ar: 'مفصلات وأنظمة ميكانيكية يابانية فائقة الدقة' }, ['Сугацуне']),

  // 06. Камень и поверхности
  d('cosentino', 'Cosentino', 'ES', ['stone-surfaces'], { uk: 'Провідний виробник поверхонь Dekton та Silestone', en: 'Architectural stone surfaces group (Spain)', ru: 'Испанский концерн архитектурных поверхностей', ar: 'الشركة الإسبانية الرائدة للأسطح المعمارية' }, ['Косентино']),
  d('dekton', 'Dekton', 'ES', ['stone-surfaces'], { uk: 'Ультракомпактні спечені плити (бренд Cosentino)', en: 'Ultracompact sintered slab surfaces (Cosentino)', ru: 'Ультракомпактные спечённые слэбы (Cosentino)', ar: 'ألواح ديكتون الملبدة المقاومة للحرارة والخدش' }, ['Дектон']),
  d('silestone', 'Silestone', 'ES', ['stone-surfaces'], { uk: 'Гібридні мінеральні та кварцові поверхні (Cosentino)', en: 'Low-silica hybrid mineral quartz surfaces (Cosentino)', ru: 'Кварцевые и минеральные поверхности (Cosentino)', ar: 'أسطح الكوارتز المعدنية للأسطح والحمامات' }, ['Сайлестоун']),
  d('neolith', 'Neolith', 'ES', ['stone-surfaces'], { uk: 'Спечений широкоформатний камінь для кухонь і фасадів', en: 'Architectural large-format sintered stone slabs', ru: 'Спечённый крупноформатный камень для интерьеров', ar: 'ألواح نيوليث الملبدة للمطابخ والواجهات' }, ['Неолит']),
  d('caesarstone', 'Caesarstone', 'IL', ['stone-surfaces'], { uk: 'Кварцові й порцелянові стільниці для кухонь', en: 'Engineered quartz & porcelain countertop surfaces', ru: 'Инженерный кварц и порцелан для столешниц', ar: 'أسطح الكوارتز والبورسلان لمطابخ الفيلا' }, ['Цезарстоун']),
  d('sapienstone', 'SapienStone', 'IT', ['stone-surfaces'], { uk: 'Італійський керамограніт для стільниць 12–20 мм (Iris)', en: 'Through-vein Italian porcelain worktops', ru: 'Итальянский керамогранит для кухонных столешниц', ar: 'ألواح البورسلان الإيطالية لأسطح المطابخ' }, ['Сапиенстоун']),
  d('antolini', 'Antolini', 'IT', ['stone-surfaces'], { uk: 'Ексклюзивний натуральний камінь, кварцит та онікс', en: 'Curated natural marble, quartzite & precious slabs', ru: 'Редкий натуральный мрамор, кварцит и оникс', ar: 'أندر ألواح الرخام الطبيعي والكوارتزيت والأونيكس' }, ['Антолини']),
  d('lapitec', 'Lapitec', 'IT', ['stone-surfaces'], { uk: 'Повнотілий спечений камінь для кухонь, басейнів і СПА', en: 'Full-body Italian sintered stone slabs', ru: 'Полнотелый спечённый камень без смол (Италия)', ar: 'ألواح حجرية مصمتة بالكامل للواجهات والمطابخ' }, ['Лапитек']),
  d('technistone', 'Technistone', 'CZ', ['stone-surfaces'], { uk: 'Інженерний кварцовий агломерат для інтерʼєрів', en: 'European engineered quartz stone surfaces', ru: 'Европейский кварцевый агломерат для отделки', ar: 'ألواح الكوارتز الأوروبية المعالجة' }, ['Технистоун']),

  // 07. Мебель класса Ultra Luxury (Fendi Casa is published)
  d('bentley-home', 'Bentley Home', 'UK', ['ultra-luxury'], { uk: 'Меблі із сідельної шкіри й шпону фірмового стилю', en: 'Couture veneer & handcrafted saddle leather', ru: 'Люксовая мебель из шпона и кожи Bentley', ar: 'أثاث بنتلي هوم من الجلود الفاخرة والقشرة النادرة' }, ['Бентли Хоум']),
  d('visionnaire', 'Visionnaire', 'IT', ['ultra-luxury'], { uk: 'Монументальний італійський арт-деко та онікс', en: 'Architectural Italian haute-couture living estates', ru: 'Итальянский арт-лакшери для знаковых вилл', ar: 'فخامة معمارية إيطالية بالرخام والمعادن المشغولة' }, ['Визионер', 'Вижионер']),
  d('roberto-cavalli-home', 'Roberto Cavalli Home Interiors', 'IT', ['ultra-luxury'], { uk: 'Яскрава мода в інтерʼєрі: шкіра, хутро й метали', en: 'Glamour couture villa seating & statement rooms', ru: 'Гламурные коллекции мебели и текстиля для вилл', ar: 'تصاميم كافالي الجريئة والفاخرة للقصور' }, ['Roberto Cavalli', 'Роберто Кавалли']),
  d('armani-casa', 'Armani/Casa', 'IT', ['ultra-luxury'], { uk: 'Стриманий преміум-стиль: шовк, шагрень і бронза', en: 'Serene couture geometry by Giorgio Armani', ru: 'Лаконичная эстетика шагрени, шёлка и бронзы', ar: 'أناقة أرماني الهادئة من الحرير والبرونز والخشب' }, ['Armani Casa', 'Армани Каса']),
  d('versace-home', 'Versace Home', 'IT', ['ultra-luxury'], { uk: 'Знакові королівські інтерʼєри та меандрові деталі', en: 'Opulent Baroque & Neo-classical Medusa suites', ru: 'Статусная итальянская мебель с декором меандра', ar: 'مجموعات فرزاتشي الملكية وتصاميم الميدوزا' }, ['Версаче Хоум']),
  d('dolce-gabbana-casa', 'Dolce&Gabbana Casa', 'IT', ['ultra-luxury'], { uk: 'Сміливі авторські колекції італійського ремесла', en: 'High-craft Sicilian heritage couture furniture', ru: 'Коллекционная арт-мебель итальянских ремесленников', ar: 'مفروشات دولتشي آند غابانا الحرفية الفاخرة' }, ['Дольче Габбана']),
  d('henge', 'Henge', 'IT', ['ultra-luxury'], { uk: 'Ручно оброблена латунь, обпалене дерево й камінь', en: 'Atelier-cast bronze, fossil wood & stone art pieces', ru: 'Авторская литая латунь, камень и редкие породы', ar: 'تحف معمارية من البرونز المصبوب والحجر المصمم' }, ['Хендж']),
  d('boca-do-lobo', 'Boca do Lobo', 'PT', ['ultra-luxury'], { uk: 'Лімітовані арт-обʼєкти з ручною чеканкою', en: 'Limited-edition sculptural collectible furniture', ru: 'Лимитированные скульптурные арт-консоли и столы', ar: 'قطع فنية محدودة الإصدار مشغولة يدوياً' }, ['Бока до Лобо']),
  d('turri', 'Turri', 'IT', ['ultra-luxury'], { uk: 'Сучасна розкіш із витонченою шкіряною обшивкою', en: 'Tailored contemporary luxury bedroom & dining', ru: 'Итальянские спальни и гостиные с отделкой кожей', ar: 'أجنحة نوم وطعام إيطالية مطعمة بالجلد الفاخر' }, ['Турри']),
  d('longhi', 'Longhi', 'IT', ['ultra-luxury'], { uk: 'Скульптурні крісла, металеві двері та вітальні', en: 'Metallic trim luxury sofas & interior doors', ru: 'Диваны и межкомнатные системы с металлической отделкой', ar: 'أرائك وأبواب داخلية فاخرة بتفاصيل معدنية' }, ['Лонги']),
  d('rugiano', 'Rugiano', 'IT', ['ultra-luxury'], { uk: 'Бронза, кутий метал та дорога тиснена шкіра', en: 'Hand-forged bronze, leather & stone furnishings', ru: 'Бронза, тиснёная кожа и элитные детали спален', ar: 'أثاث برونزي وجلدي فاخر مشغول يدوياً' }, ['Руджиано']),

  // 08. Дизайнерская мебель
  d('poltrona-frau', 'Poltrona Frau', 'IT', ['designer-furniture'], { uk: 'Культова шкіра Pelle Frau® для вілл і кабінетів', en: 'Heritage Italian Pelle Frau® architectural seating', ru: 'Культовая кожаная мебель Pelle Frau® и кресла', ar: 'الأثاث الجلدي الإيطالي الأيقوني Pelle Frau®' }, ['Полтрона Фрау']),
  d('edra', 'Edra', 'IT', ['designer-furniture'], { uk: 'Революційні скульптурні дивани On the Rocks / Boa', en: 'Avant-garde artistic sofas & sculptural seating', ru: 'Знаковые арт-диваны On the Rocks и Standard', ar: 'أرائك Edra النحتية الفنية للمساحات الفاخرة' }, ['Эдра']),
  d('roche-bobois', 'Roche Bobois', 'FR', ['designer-furniture'], { uk: 'Французький авангард і легендарний диван Mah Jong', en: 'French creative couture & iconic Mah Jong seating', ru: 'Французский дизайн-авангард и модули Mah Jong', ar: 'تصاميم فرنسية طليعية ومجموعات Mah Jong' }, ['Рош Бобуа']),
  d('cappellini', 'Cappellini', 'IT', ['designer-furniture'], { uk: 'Ікони сучасного індустріального дизайну XX–XXI ст.', en: 'Experimental modern collector furniture pieces', ru: 'Экспериментальный дизайн и музейные иконы', ar: 'قطع تصميم معاصر وتحف متحفية إيطالية' }, ['Каппеллини']),
  d('knoll', 'Knoll', 'US', ['designer-furniture'], { uk: 'Класика модернізму Міса ван дер Рое та Саарінена', en: 'Authentic Bauhaus & Mid-Century modernist icons', ru: 'Лицензионный модернизм Барселона и Сааринен', ar: 'كلاسيكيات الحداثة المعمارية الموثقة (نول)' }, ['Нолл', 'Кнолл']),
  d('vitra', 'Vitra', 'CH', ['designer-furniture'], { uk: 'Швейцарський дизайн-інжиніринг і крісла Eames', en: 'Swiss engineering & licensed Eames/Prouvé classics', ru: 'Швейцарские дизайн-объекты и кресла Eames', ar: 'هندسة التصميم السويسرية وكراسي Eames الأصلية' }, ['Витра']),
  d('walter-knoll', 'Walter Knoll', 'DE', ['designer-furniture'], { uk: 'Німецька архітектурна респектабельність для офісів і вілл', en: 'German executive tailoring in leather & wool', ru: 'Немецкая мебель высшего класса для кабинетов и лаунжей', ar: 'أثاث ألماني فاخر للمكاتب التنفيذية والصالات' }, ['Вальтер Нолл']),
  d('ligne-roset', 'Ligne Roset', 'FR', ['designer-furniture'], { uk: 'Культовий мʼякий диван Togo та французький шик', en: 'Contemporary French seating including Togo', ru: 'Современный французский дизайн и культовый диван Togo', ar: 'تصاميم فرنسية معاصرة وأريكة Togo الأيقونية' }, ['Линь Розет']),

  // 09. Гардеробные системы (Poliform, Porro already defined cleanly in cat-01)
  d('rimadesio', 'Rimadesio', 'IT', ['dressing-systems', 'doors-partitions'], { uk: 'Гардеробні Cover / Zenit та алюмінієві перегородки', en: 'Italian glass wardrobes & architectural room dividers', ru: 'Стеклянные гардеробные и перегородки в алюминии', ar: 'خزائن زجاجية وأنظمة أبواب ألمنيوم إيطالية' }, ['Римадезио']),
  d('lema', 'Lema', 'IT', ['dressing-systems'], { uk: 'Індивідуальні шафи на міліметр під нішу', en: 'Made-to-measure Italian Armadio al Centimetro closets', ru: 'Гардеробные на заказ с миллиметровой подгонкой', ar: 'خزائن وغرف ملابس إيطالية تفصل بالمليمتر' }, ['Лема']),
  d('misuraemme', 'MisuraEmme', 'IT', ['dressing-systems'], { uk: 'Скляні вітрини, перегородки та спальні гардероби', en: 'Modular Italian walk-in closets & glass vitrines', ru: 'Модульные гардеробные комнаты и стеллажи', ar: 'خزائن عرض زجاجية وغرف ملابس متكاملة' }, ['МизураЭмме']),
  d('pianca', 'Pianca', 'IT', ['dressing-systems'], { uk: 'Еластичні італійські гардеробні й модульні спальні', en: 'Customizable timber & lacquer wardrobe walls', ru: 'Шкафы и гардеробные системы из Италии', ar: 'أنظمة خزائن وغرف نوم إيطالية مرنة' }, ['Пьянка']),

  // 10. Бытовая техника
  d('gaggenau', 'Gaggenau', 'DE', ['home-appliances'], { uk: 'Професійні вбудовані колони 200 та 400 серій', en: 'Flagship German 400-series culinary & wine columns', ru: 'Встроенная техника высшего класса серий 200 и 400', ar: 'أجهزة مطابخ ألمانية فاخرة من فئة 400 و200' }, ['Гаггенау', 'جاجيناو']),
  d('miele', 'Miele', 'DE', ['home-appliances'], { uk: 'Безручкова кухонна техніка Generation 7000 і пральні', en: 'ArtLine handleless ovens & silent laundry appliances', ru: 'Кухонная техника ArtLine и прачечное оборудование', ar: 'أفران بدون مقابض وغسالات فائقة الهدوء' }, ['Миле', 'ميلي']),
  d('sub-zero', 'Sub-Zero', 'US', ['home-appliances'], { uk: 'Інтегровані холодильні та винні колони преміум-класу', en: 'Architectural built-in refrigeration & wine storage', ru: 'Встраиваемые холодильники и винные колонны', ar: 'ثلاجات وخزائن نبيذ مدمجة عالية السعة' }, ['Саб-Зиро']),
  d('wolf', 'Wolf', 'US', ['home-appliances'], { uk: 'Професійні варильні центри, грилі та печі (Sub-Zero Group)', en: 'Pro-grade induction, gas ranges & steam ovens', ru: 'Профессиональные варочные панели, грили и духовые шкафы', ar: 'مواقد وأفران احترافية من مجموعة Sub-Zero' }, ['Вульф']),
  d('v-zug', 'V-ZUG', 'CH', ['home-appliances'], { uk: 'Швейцарська вбудована техніка з дзеркальним склом Excellence Line', en: 'Swiss Excellence Line steam ovens & refresh cabinets', ru: 'Швейцарская техника класса люкс Excellence Line', ar: 'أجهزة مطبخ وغسيل سويسرية فاخرة' }, ['В-Цуг']),
  d('smeg', 'Smeg', 'IT', ['home-appliances'], { uk: 'Дизайнерська італійська техніка Dolce Stil Novo / Linea', en: 'Architectural Italian Dolce Stil Novo kitchen suites', ru: 'Итальянский дизайн-техника линеек Linea и Dolce', ar: 'أجهزة مطابخ إيطالية بتصاميم Dolce Stil Novo' }, ['Смег']),
  d('liebherr', 'Liebherr', 'DE', ['home-appliances'], { uk: 'Вбудовані холодильники Monolith та винні шафи', en: 'German Monolith built-in refrigeration & BioFresh', ru: 'Холодильные колонны Monolith и винные шкафы', ar: 'ثلاجات Monolith الألمانية المدمجة وتقنية BioFresh' }, ['Либхер']),
  d('siemens', 'Siemens', 'DE', ['home-appliances'], { uk: 'Інтелектуальна вбудована техніка studioLine (BSH)', en: 'studioLine smart connected German kitchen appliances', ru: 'Интеллектуальная серия studioLine для современных кухонь', ar: 'أجهزة سيمنز studioLine الذكية للمطابخ' }, ['Сименс']),
  d('bosch', 'Bosch', 'DE', ['home-appliances'], { uk: 'Надійна вбудована техніка AccentLine 8 серії (BSH)', en: 'German Serie 8 built-in cooking & laundry hardware', ru: 'Встраиваемая техника Serie 8 для шоу- и технических кухонь', ar: 'أجهزة بوش الفئة الثامنة المدمجة للمطابخ والغسيل' }, ['Бош']),
  d('fisher-paykel', 'Fisher & Paykel', 'NZ', ['home-appliances'], { uk: 'Модульні висувні ящики CoolDrawer і посудомийні шухляди', en: 'Integrated DishDrawer & CoolDrawer architectural pods', ru: 'Выдвижные посудомоечные и холодильные модули', ar: 'أدراج غسيل الصحون والتبريد المدمجة (فيشر آند بايكل)' }, ['Фишер Пайкел']),

  // 11. Плитка и керамогранит
  d('florim', 'Florim', 'IT', ['tiles-porcelain'], { uk: 'Італійські великоформатні слэби Magnum Oversize', en: 'Italian oversized Magnum ceramic slabs & stone veins', ru: 'Крупноформатные итальянские плиты Florim Stone / Magnum', ar: 'ألواح البورسلان الإيطالية العملاقة Magnum' }, ['Флорим']),
  d('atlas-concorde', 'Atlas Concorde', 'IT', ['tiles-porcelain'], { uk: 'Керамограніт Marvel під мармур і тераси 20 мм', en: 'Architectural Marvel marble-look & outdoor 20mm pavers', ru: 'Итальянский керамогранит для интерьеров и террас', ar: 'بورسلان إيطالي فاخر للأرضيات الداخلية والتراسات' }, ['Атлас Конкорд']),
  d('porcelanosa', 'Porcelanosa', 'ES', ['tiles-porcelain'], { uk: 'Іспанська архітектурна кераміка, Krion і декор', en: 'Spanish large-format ceramics & architectural surfaces', ru: 'Испанская керамика, рельефы и решения для ванных', ar: 'السيراميك والبورسلان الإسباني الفاخر للمشاريع' }, ['Порселаноса']),
  d('marazzi', 'Marazzi', 'IT', ['tiles-porcelain'], { uk: 'Grande слэби та трендова авторська плитка Crogiolo', en: 'Grande oversized slabs & Italian architectural ceramics', ru: 'Широкоформатный керамогранит Grande и авторская плитка', ar: 'ألواح البورسلان الكبيرة والسيراميك الإيطالي' }, ['Марацци']),
  d('laminam', 'Laminam', 'IT', ['tiles-porcelain'], { uk: 'Надтонкий широкоформатний керамограніт 3–20 мм', en: 'Ultra-thin Italian architectural ceramic slabs', ru: 'Крупноформатные керамические плиты от 3,5 до 20 мм', ar: 'ألواح السيراميك الرقيقة والكبيرة للجدران والواجهات' }, ['Ламинам']),
  d('mirage', 'Mirage', 'IT', ['tiles-porcelain'], { uk: 'Безшовний керамограніт для резиденцій і ландшафту', en: 'Italian indoor-to-pool architectural porcelain collections', ru: 'Итальянский керамогранит для залов и бассейнов', ar: 'بورسلان إيطالي متناسق بين الصالات والمسابح' }, ['Мираж']),
  d('mutina', 'Mutina', 'IT', ['tiles-porcelain'], { uk: 'Скульптурна авторська кераміка топових дизайнерів', en: 'Boutique Italian designer relief & artisanal tiles', ru: 'Бутиковая дизайнерская плитка с объёмными фактурами', ar: 'بلاط تصميمي إيطالي بنقوش بارزة وتصاميم فنية' }, ['Мутина']),
  d('refin', 'Refin', 'IT', ['tiles-porcelain'], { uk: 'Текстури каменю й травертину в керамограніті', en: 'Travertine & mineral-inspired Italian porcelain', ru: 'Фактурный итальянский керамогранит под травертин', ar: 'بورسلان إيطالي مستوحى من الترافرتين والأحجار' }, ['Рефин']),
  d('fiandre', 'Fiandre', 'IT', ['tiles-porcelain'], { uk: 'Максимум-формат 300×150 і активна антибактеріальна поверхня', en: 'Maximum oversized slabs & high-traffic porcelain', ru: 'Крупноформатные слэбы Maximum 300×150 для стен и пола', ar: 'ألواح Maximum العملاقة للأرضيات والحوائط الفاخرة' }, ['Фиандре']),
  d('rak-ceramics', 'RAK Ceramics', 'AE', ['tiles-porcelain'], { uk: 'Національний виробник ОАЭ: Maximus мега-сліби й сантехніка', en: 'UAE-made Maximus mega-slabs & porcelain cladding', ru: 'Крупнейший производитель в ОАЭ: плиты Maximus и керамика', ar: 'سيراميك رأس الخيمة الإماراتي وألواح Maximus الكبيرة' }, ['РАК Керамикс', 'سيراميك رأس الخيمة']),

  // 12. Паркет и напольные покрытия
  d('listone-giordano', 'Listone Giordano', 'IT', ['parquet-flooring'], { uk: 'Запатентований березовий інженерний паркет Італії', en: 'Certified Italian Atelier architectural oak parquet', ru: 'Эталонный итальянский инженерный паркет Atelier', ar: 'أرقى باركيه هندسي إيطالي بتصاميم هندسية مبتكرة' }, ['Листоне Джордано']),
  d('bauwerk', 'Bauwerk', 'CH', ['parquet-flooring'], { uk: 'Швейцарська точність та екологічний двошаровий паркет', en: 'Swiss precision 2-layer Cradle-to-Cradle hardwood', ru: 'Швейцарский паркет с идеальной стабильностью в сухом/влажном воздухе', ar: 'باركيه سويسري فائق الدقة والاستقرار المناخي' }, ['Бауверк']),
  d('mafi', 'mafi', 'AT', ['parquet-flooring'], { uk: 'Австрійські широкі дошки з натуральною масляною обробкою', en: 'All-natural Austrian broadloom thermo-treated oak planks', ru: 'Австрийский паркет без лака с термообработкой', ar: 'ألواح خشب نمساوية طبيعية معالجة حرارياً بالزيت' }, ['Мафи']),
  d('kahrs', 'Kährs', 'SE', ['parquet-flooring'], { uk: 'Багатошарова паркетна дошка для перепадів температур', en: 'Swedish multi-layer engineered wood flooring', ru: 'Шведская многослойная инженерная и паркетная доска', ar: 'أرضيات باركيه سويدية متعددة الطبقات عالية التحمل' }, ['Черс', 'Kahrs']),
  d('boen', 'Boen', 'NO', ['parquet-flooring'], { uk: 'Скандинавська дошка широкого формату Chalet', en: 'Nordic wide-plank & herringbone hardwood floors', ru: 'Скандинавский широкоформатный паркет и ёлка', ar: 'باركيه اسكندنافي عريض الألواح وتصميم هيرينغبون' }, ['Боен']),
  d('berti', 'Berti', 'IT', ['parquet-flooring'], { uk: 'Італійський художній модульний паркет із маркетрі', en: 'Bespoke Italian geometric & inlaid timber medallions', ru: 'Художественный инкрустированный паркет из Италии', ar: 'باركيه إيطالي فني مطعم للقصور والصالات' }, ['Берти']),
  d('cp-parquet', 'CP Parquet', 'IT', ['parquet-flooring'], { uk: 'Товста італійська інженерна дошка преміальних тонів', en: 'Thick-lamella Italian oak & smoked walnut planks', ru: 'Итальянская массивная и инженерная доска в цвет дизайна', ar: 'أرضيات خشبية إيطالية بسماكة عالية وتشطيبات خاصة' }, ['СП Паркет']),
  d('tarkett', 'Tarkett', 'FR', ['parquet-flooring'], { uk: 'Комерційні акустичні покриття і європейський паркет', en: 'Architectural wood & acoustic contract flooring', ru: 'Паркетная доска и коммерческие напольные системы', ar: 'أرضيات خشبية وتجارية عازلة للصوت' }, ['Таркетт']),

  // 13. Двери и перегородки (Rimadesio already defined in cat-09)
  d('lualdi', 'Lualdi', 'IT', ['doors-partitions'], { uk: 'Італійські двері прихованого монтажу Rasomuro 3+ м', en: 'Architectural Rasomuro flush doors & wooden paneling', ru: 'Двери скрытого монтажа Rasomuro и стеновые панели', ar: 'أبواب لوالدي المخفية الإيطالية وتجاليد الحوائط' }, ['Луальди']),
  d('barausse', 'Barausse', 'IT', ['doors-partitions'], { uk: 'Протипожежні та дизайнерські двері високих прорізів', en: 'Architectural flush timber doors & acoustic ratings', ru: 'Итальянские двери до 3 м со звукоизоляцией и в шпоне', ar: 'أبواب إيطالية عالية بمواصفات عزل صوتي وحريق' }, ['Барауссе']),
  d('garofoli', 'Garofoli', 'IT', ['doors-partitions'], { uk: 'Колекції дверей, стінових буазері і паркету в один тон', en: 'Coordinated timber doors, boiserie & parquet finishes', ru: 'Комплексные решения: двери, буазери и полы в один шпон', ar: 'أبواب وتكسيات خشبية متطابقة الألوان من إيطاليا' }, ['Гарофоли']),
  d('adl', 'ADL', 'IT', ['doors-partitions'], { uk: 'Матеріальні скляні й металеві перегородки без нижнього треку', en: 'Avant-garde hinged, pivot & glazed divider systems', ru: 'Инженерные перегородки, пивоты и стеклянные двери', ar: 'أبواب محورية (Pivot) وقواطع زجاجية إيطالية' }, ['АДЛ']),
  d('eclisse', 'Eclisse', 'IT', ['doors-partitions'], { uk: 'Пенали-касети прихованих розсувних дверей у стіну', en: 'Architectural concealed pocket door frames & Syntesis', ru: 'Надёжные кассеты в стену для скрытых раздвижных дверей', ar: 'أنظمة إطارات الأبواب الجيبية المخفية داخل الجدران' }, ['Эклиссе']),
  d('scrigno', 'Scrigno', 'IT', ['doors-partitions'], { uk: 'Оригінальні італійські системи дверей-пеналів у стіну', en: 'Precision Italian pocket & flush door metal sub-frames', ru: 'Металлические пеналы-кассеты в стену (Италия)', ar: 'إطارات الأبواب السحابة داخل الجدار (سكيرينيو)' }, ['Скриньо']),

  // 14. Дверная фурнитура (Hafele is published cross-linked)
  d('olivari', 'Olivari', 'IT', ['door-hardware'], { uk: 'Дизайнерські ручки з латуні від архітекторів світу', en: 'Architectural brass levers crafted in Italy since 1911', ru: 'Знаковые итальянские дверные ручки с покрытием PVD', ar: 'مقابض أبواب إيطالية من النحاس بتصميم كبار المعماريين' }, ['Оливари']),
  d('fsb', 'FSB', 'DE', ['door-hardware'], { uk: 'Ергономічні архітектурні ручки з Вестфалії', en: 'Architectural stainless, bronze & black levers', ru: 'Немецкие архитектурные ручки из стали и бронзы', ar: 'مقابض أبواب ألمانية من الستيل والبرونز' }, ['ФСБ']),
  d('colombo-design', 'Colombo Design', 'IT', ['door-hardware'], { uk: 'Дверні ручки та аксесуари для ванних кімнат', en: 'Italian contemporary handles & bath fittings', ru: 'Современные итальянские ручки и дверные аксессуары', ar: 'مقابض أبواب وإكسسوارات معاصرة من إيطاليا' }, ['Коломбо']),
  d('valli', 'Valli', 'IT', ['door-hardware'], { uk: 'Колекції ручок Valli&Valli для житлових резиденцій', en: 'Designer Italian architectural levers (ASSA ABLOY)', ru: 'Дизайнерские дверные ручки премиум-класса', ar: 'مجموعات مقابض أبواب إيطالية فاخرة (Valli&Valli)' }, ['Валли', 'Valli&Valli']),
  d('d-line', 'd line', 'DK', ['door-hardware'], { uk: 'Скандинавська мінімалістична фурнітура з AISI 316', en: 'Knud Holscher marine stainless door & bath hardware', ru: 'Датская стальная фурнитура с пожизненным ресурсом', ar: 'مقابض وإكسسوارات دنماركية من الستيل البحري 316' }, ['д лайн']),
  d('dormakaba', 'dormakaba', 'CH', ['door-hardware'], { uk: 'Приховані довідники, системи контролю доступу й замки', en: 'Concealed door closers, pivots & smart access', ru: 'Скрытые дверные доводчики и электронный доступ', ar: 'دفاشات الأبواب المخفية وأنظمة التحكم بالدخول' }, ['Дормакаба']),
  d('assa-abloy', 'ASSA ABLOY', 'SE', ['door-hardware'], { uk: 'Комплексні дверні замки, безшумні засувки й безпека', en: 'Global architectural locksets, hinges & smart cylinders', ru: 'Профессиональные дверные замки и мастер-системы', ar: 'أقفال ومفصلات وأنظمة أمان أبواب عالمية' }, ['Асса Аблой']),

  // 15. Оконные и фасадные системы
  d('schuco', 'Schüco', 'DE', ['windows-facades'], { uk: 'Преміальні алюмінієві віконні, дверні й панорамні профілі', en: 'German engineered panoramic aluminum facade systems', ru: 'Немецкие панорамные алюминиевые окна и фасады', ar: 'أنظمة ألمنيوم ألمانية للنوافذ والواجهات البانورامية' }, ['Шуко', 'Schuco']),
  d('reynaers', 'Reynaers', 'BE', ['windows-facades'], { uk: 'Тонкі розсувні портали HiFinity й алюмінієве скління', en: 'HiFinity ultra-slim sliding glass & curtain walls', ru: 'Ультратонкие порталы HiFinity и фасадный алюминий', ar: 'أنظمة ألمنيوم بلجيكية وأبواب HiFinity النحيفة' }, ['Рейнарс']),
  d('technal', 'Technal', 'FR', ['windows-facades'], { uk: 'Архітектурні алюмінієві системи для жаркого клімату ОАЭ', en: 'Architectural thermal-break windows & glass facades', ru: 'Французский архитектурный алюминий и порталы', ar: 'أنظمة واجهات ونوافذ ألمنيوم معمارية عازلة' }, ['Текнал']),
  d('aluprof', 'Aluprof', 'PL', ['windows-facades'], { uk: 'Сучасні широкоформатні вітражі й приховані рами', en: 'High-span modern architectural aluminum systems', ru: 'Системы панорамного остекления и скрытых створок', ar: 'أنظمة ألمنيوم أوروبية للنوافذ والواجهات الكبيرة' }, ['Алюпроф']),
  d('cortizo', 'Cortizo', 'ES', ['windows-facades'], { uk: 'Мінімалістичні розсувні системи Cor Vision Plus 20 мм', en: 'Cor Vision minimal 20mm architectural glass sliders', ru: 'Ультратонкие раздвижные панорамы Cor Vision Plus', ar: 'أنظمة الزجاج البانورامي بإطارات 20 ملم (كورتيزو)' }, ['Кортизо']),
  d('jansen', 'Jansen', 'CH', ['windows-facades'], { uk: 'Архітектурні профілі з нержавіючої та конструкційної сталі', en: 'Swiss ultra-slim architectural steel frame windows', ru: 'Швейцарские тонкие стальные и бронзовые витражи', ar: 'إطارات فولاذية سويسرية رفيعة للواجهات والأبواب' }, ['Янсен']),
  d('vitrocsa', 'Vitrocsa', 'CH', ['windows-facades'], { uk: 'Безрамні швейцарські гігантські розсувні вікна з 1992 р.', en: 'Original Swiss frameless minimal panoramic glass walls', ru: 'Оригинальное безрамное панорамное остекление (Швейцария)', ar: 'النظام السويسري الأصلي للزجاج البانورامي بدون إطار' }, ['Витрокса']),
  d('sky-frame', 'Sky-Frame', 'CH', ['windows-facades'], { uk: 'Моторизовані безпорогові вітражі до 4 м заввишки', en: 'Flush-threshold motorized architectural glass sliders', ru: 'Моторизованные панорамные окна в пол без порога', ar: 'واجهات زجاجية سويسرية آلية دون عتبات أرضية' }, ['Скай Фрейм']),
  d('minimal-windows', 'minimal windows', 'LU', ['windows-facades'], { uk: 'Безрамне скління (KELLER AG) для кутових терас вілл', en: 'Frameless architectural sliding systems by KELLER AG', ru: 'Сверхтонкие моторизованные окна без видимой рамы', ar: 'نوافذ منزلقة بدون إطارات مرئية من KELLER' }, ['KELLER minimal windows', 'Минимал Виндоуз']),

  // 16. Уличная мебель
  d('kettal', 'Kettal', 'ES', ['outdoor-furniture'], { uk: 'Архітектурні альтанки, терасові дивани й меблі для терас', en: 'Bespoke luxury outdoor pavilions & terrace seating', ru: 'Испанская дизайнерская уличная мебель и перголы', ar: 'أثاث خارجي ومظلات معمارية إسبانية للحدائق' }, ['Кеттал']),
  d('roda', 'Roda', 'IT', ['outdoor-furniture'], { uk: '«In-out» текстильна естетика для патіо і терас вілл', en: 'High-craft Italian indoor-outdoor teak furniture', ru: 'Итальянский текстиль, ремни и тик для террас', ar: 'أثاث خارجي إيطالي فاخر من خشب الساج والأقمشة' }, ['Рода']),
  d('tribu', 'Tribù', 'BE', ['outdoor-furniture'], { uk: 'Стримана бельгійська елегантність для зони басейну', en: 'Quiet discreet Belgian outdoor teak & stone suites', ru: 'Бельгийская дизайнерская уличная мебель у бассейна', ar: 'أثاث خارجي بلجيكي راقٍ للمسابح والشرفات' }, ['Трибю', 'Tribu']),
  d('dedon', 'Dedon', 'DE', ['outdoor-furniture'], { uk: 'Ручно плетене всепогодне волокно для екстремального сонця', en: 'Hand-woven weatherproof luxury outdoor sculptures', ru: 'Уличная мебель ручного плетения из фирменного волокна', ar: 'أثاث مجدول يدوياً مقاوم لشمس الخليج المباشرة' }, ['Дедон']),
  d('paola-lenti', 'Paola Lenti', 'IT', ['outdoor-furniture'], { uk: 'Колекційні яскраві всепогодні килими й шезлонги', en: 'Vibrant color-fast Italian couture pool furniture', ru: 'Эксклюзивные уличные шезлонги и ковры Paola Lenti', ar: 'أثاث مسابح وسجاد خارجي إيطالي مقاوم للماء والأشعة' }, ['Паола Ленти']),
  d('talenti', 'Talenti', 'IT', ['outdoor-furniture'], { uk: 'Лаунж-дивани, обідні зони та освітлення відкритого повітря', en: 'Italian contemporary living translated outdoors', ru: 'Современная итальянская мебель для патио и яхт', ar: 'جلسات وطاولات حدائق إيطالية بتصميم عصري' }, ['Таленти']),
  d('royal-botania', 'Royal Botania', 'BE', ['outdoor-furniture'], { uk: 'Шезлонги та архітектурне зовнішнє освітлення преміум-класу', en: 'Refined outdoor dining, loungers & exterior lighting', ru: 'Антверпенский дизайн садовых шезлонгов и столов', ar: 'كراسي مسابح وطاولات حدائق فاخرة من بلجيكا' }, ['Роял Ботания']),
  d('ethimo', 'Ethimo', 'IT', ['outdoor-furniture'], { uk: 'Середземноморський натуральний тик та терасні колекції', en: 'Warm Mediterranean timber & outdoor dining', ru: 'Средиземноморская террасная мебель из тика и керамики', ar: 'أثاث خشبي متوسطي أنيق للحدائق والتراسات' }, ['Этимо']),
  d('gandia-blasco', 'Gandia Blasco', 'ES', ['outdoor-furniture'], { uk: 'Геометричні білосніжні перголи і терасні модулі', en: 'Minimalist architectural outdoor daybeds & pergolas', ru: 'Минималистичная архитектурная мебель и беседки (Испания)', ar: 'أسرّة مسبح ومظلات إسبانية بخطوط هندسية' }, ['Гандиа Бласко']),

  // 17. Умный дом & 18. Электрика (Lutron in cat-03; Gira & JUNG shared between 17 & 18)
  d('crestron', 'Crestron', 'US', ['smart-home'], { uk: 'Топова інтегрована автоматизація вілл, світла та AV', en: 'Enterprise home automation, touchscreens & AV', ru: 'Центральная автоматизация вилл класса люкс (Home OS)', ar: 'أرقى أنظمة أتمتة الفلل والقصور والتحكم الموحد' }, ['Крестрон']),
  d('control4', 'Control4', 'US', ['smart-home'], { uk: 'Гнучке управління мультирумом, світлом і безпекою дому', en: 'Unified residential OS for lighting, climate & media', ru: 'Гибкая система автоматизации климата, звука и доступа', ar: 'نظام تحكم منزلي ذكي للمناخ والإضاءة والأمن' }, ['Контрол 4']),
  d('savant', 'Savant', 'US', ['smart-home'], { uk: 'Екосистема автоматизації вілл преміального сегменту', en: 'Apple-ecosystem friendly architectural home automation', ru: 'Премиальный умный дом с интуитивным управлением', ar: 'نظام أتمتة ذكي متكامل للمنازل الفاخرة' }, ['Савант']),
  d('gira', 'Gira', 'DE', ['smart-home', 'electrical'], { uk: 'Німецькі вимикачі Esprit, сенсори KNX та домофонія', en: 'German KNX G1 panels & Type G switches in stone/metal', ru: 'Немецкая электрика стандарта ОАЭ и сенсоры KNX', ar: 'مفاتيح كهرباء ألمانية ولوحات KNX الذكية (جيرا)' }, ['Гира', 'جيرا']),
  d('jung', 'JUNG', 'DE', ['smart-home', 'electrical'], { uk: 'Культова серія LS 990 у латуні, кольорах Le Corbusier та KNX', en: 'Iconic LS 990 architectural metal switches & KNX controls', ru: 'Выключатели LS 990 в латуни, палитре Ле Корбюзье и KNX', ar: 'مفاتيح LS 990 المعدنية الكلاسيكية وأنظمة KNX' }, ['Юнг']),
  d('schneider-electric', 'Schneider Electric', 'FR', ['electrical'], { uk: 'Щити розподілу DEWA та серії інсталяції Merten / Unica', en: 'DEWA switchgear protection & architectural wiring', ru: 'Щитовое оборудование по нормативам DEWA и розетки', ar: 'لوحات توزيع DEWA ومفاتيح كهرباء معمارية' }, ['Шнайдер Электрик']),
  d('abb', 'ABB', 'CH', ['electrical'], { uk: 'Силова автоматика захисту й інженерні рішення KNX Free@Home', en: 'Switchgear breakers & commercial/villa KNX automation', ru: 'Силовая автоматика щитов и контроллеры KNX', ar: 'قواطع التوزيع الرئيسية وحلول الأتمتة السويسرية' }, ['АББ']),
  d('legrand', 'Legrand', 'FR', ['electrical'], { uk: 'Французька електрофурнітура Arteor / Celiane під стандарт ОАЕ', en: 'Architectural French wiring plates for UAE BS Type G', ru: 'Французские коллекции выключателей Arteor стандарта ОАЭ', ar: 'مفاتيح ومقابس فرنسية فاخرة متوافقة مع معيار الإمارات' }, ['Легран']),
  d('bticino', 'BTicino', 'IT', ['electrical'], { uk: 'Італійська естетика Living Now та домофонія (Legrand Group)', en: 'Italian Living Now flush designer switches & intercoms', ru: 'Итальянские коллекции Living Now и видеодомофония', ar: 'مفاتيح Living Now الإيطالية بتصميم متساوٍ مع الجدار' }, ['БТичино']),

  // 19. Кондиционирование и вентиляция
  d('daikin', 'Daikin', 'JP', ['hvac'], { uk: 'VRV системи класу T3 і припливна очистка повітря', en: 'Tropical T3 VRV air conditioning & clean air systems', ru: 'Японские VRV-системы тропического класса T3 и фанкойлы', ar: 'أنظمة تكييف VRV اليابانية المصممة لحرارة دبي T3' }, ['Дайкин']),
  d('mitsubishi-electric', 'Mitsubishi Electric', 'JP', ['hvac'], { uk: 'Ультратихі інверторні VRF і вентиляція Lossnay', en: 'Ultra-silent VRF indoor units & Lossnay fresh air', ru: 'Бесшумные канальные блоки VRF и рекуператоры Lossnay', ar: 'وحدات تكييف VRF فائقة الهدوء وتجديد الهواء Lossnay' }, ['Митсубиси Электрик']),
  d('carrier', 'Carrier', 'US', ['hvac'], { uk: 'Високопродуктивні чилери й канальні фанкойли для ОАЕ', en: 'Heavy-duty tropical chilled water FCU & chiller plants', ru: 'Чиллеры и мощные канальные фанкойлы для вилл Дубая', ar: 'مبردات مياه وتكييف مركزي للفلل الكبرى في الإمارات' }, ['Кэрриер']),
  d('trane', 'Trane', 'US', ['hvac'], { uk: 'Промислово-резиденційні системи клімату і шумопоглинання', en: 'Commercial & large villa chiller climate control', ru: 'Надёжное климатическое оборудование для больших вилл', ar: 'أنظمة تبريد مركزية للقصور والمباني الكبيرة' }, ['Трейн']),
  d('lg', 'LG', 'KR', ['hvac'], { uk: 'Мультизональні Multi V кліматичні установки', en: 'High-efficiency tropical Multi V HVAC systems', ru: 'Инверторные VRF системы Multi V с адаптацией под ОАЭ', ar: 'أنظمة التكييف المركزي Multi V عالية الكفاءة' }, ['ЛДжи']),

  // 20. Водоснабжение
  d('geberit', 'Geberit', 'CH', ['plumbing-water'], { uk: 'Інсталяції Duofix, змивні клавіші Sigma та каналізація Silent', en: 'Concealed cistern frames, Sigma plates & Silent drainage', ru: 'Инсталляции Duofix, кнопки смыва Sigma и тихие трубы', ar: 'خزانات الطرد المخفية Duofix وأنظمة الصرف الهادئة' }, ['Геберит', 'جيبيريت']),
  d('rehau', 'REHAU', 'DE', ['plumbing-water'], { uk: 'Трубопроводи RAUTITAN із гільзовим зʼєднанням і каналізація Raupiano', en: 'Compression-sleeve RAUTITAN piping & acoustic stacks', ru: 'Трубы RAUTITAN (надвижная гильза) и Raupiano Plus', ar: 'أنابيب المياه والوصلات الألمانية المعزولة صوتياً' }, ['Рехау']),
  d('viega', 'Viega', 'DE', ['plumbing-water'], { uk: 'Пресові латунно-мідні магістралі й лінійні душові трапи Advantix', en: 'German press-fitting lines & Advantix Vario flush drains', ru: 'Немецкая инженерия: пресс-фитинги и душевые лотки в стену', ar: 'أنظمة توصيلات الكبس المعدنية ومصارف الدش المخفية' }, ['Виега']),
  d('uponor', 'Uponor', 'DE', ['plumbing-water'], { uk: 'PEX-a магістралі та водяні теплі/холодні стіни', en: 'Quick&Easy PEX-a residential plumbing systems', ru: 'Системы PEX-a водоснабжения с защитой от протечек', ar: 'شبكات أنابيب PEX-a المقاومة للتكلس والتسرب' }, ['Упонор']),
  d('tece', 'TECE', 'DE', ['plumbing-water'], { uk: 'Дизайнерські кнопки змиву зі скла/металу й трапи TECEdrainline', en: 'Architectural flush plates & linear shower channels', ru: 'Тонкие кнопки смыва вплотную к плитке и душевые профили', ar: 'أزرار طرد تصميمية مستوية مع البلاط ومصارف TECE' }, ['Текэ', 'Тece']),

  // 21. Строительные материалы
  d('knauf', 'Knauf', 'DE', ['construction-materials'], { uk: 'Акустичні й вологостійкі перегородки Aquapanel / Diamant', en: 'Diamant acoustic boards & exterior/wet Aquapanel', ru: 'Акустический и влагостойкий гипсокартон Aquapanel', ar: 'ألواح الجبس والإسمنت المقاوم للرطوبة والصوت' }, ['Кнауф']),
  d('sika', 'Sika', 'CH', ['construction-materials'], { uk: 'Гідроізоляція дахів, терас і басейнів в умовах ОАЕ', en: 'Swiss waterproofing membranes, epoxies & sealants', ru: 'Профессиональная гидроизоляция, эпоксиды и герметики', ar: 'أنظمة العزل المائي السويسرية للمسابح والأسطح' }, ['Зика', 'Сика']),
  d('mapei', 'Mapei', 'IT', ['construction-materials'], { uk: 'Еластичні клеї S2 для мега-слэбів і басейнова хімія', en: 'Deformable S2 stone adhesives & swimming-pool grouts', ru: 'Клеевые смеси S2 для крупных плит и эпоксидные затирки', ar: 'لواصق فئة S2 لألواح الرخام الكبرى ومواد الترويب' }, ['Мапеи']),
  d('saint-gobain', 'Saint-Gobain', 'FR', ['construction-materials'], { uk: 'Скло й акустичні ізоляційні плити Gyproc / Isover', en: 'Architectural acoustic wool & specialty glass', ru: 'Тепло-, звукоизоляция и архитектурное остекление', ar: 'العزل الحراري والصوتي الأوروبي ومواد التشطيب' }, ['Сен-Гобен']),
  d('weber', 'Weber', 'FR', ['construction-materials'], { uk: 'Ровнителі, гідроізоляція і фасадні штукатурки (Saint-Gobain)', en: 'High-strength screeds, tile adhesives & renders', ru: 'Самонивелиры, штукатурки и клеи для климата ОАЭ', ar: 'مواد التسوية والعزل الأسمنتي والواجهات' }, ['Вебер']),

  // 22. Декоративные покрытия
  d('oikos', 'Oikos', 'IT', ['decorative-coatings'], { uk: 'Екологічні італійські фарби, фактура каменю і метал', en: 'Solvent-free Italian mineral paints & stone textures', ru: 'Элитные итальянские краски и минеральные штукатурки', ar: 'دهانات إيطالية معدنية خالية من المذيبات' }, ['Ойкос']),
  d('novacolor', 'Novacolor', 'IT', ['decorative-coatings'], { uk: 'Флагманський мікроцемент Wall2Floor та окиснені метали', en: 'Architectural Wall2Floor microcement & liquid metals', ru: 'Бесшовный микроцемент Wall2Floor и эффекты патины', ar: 'المايكروسيمنت الإيطالي والتشطيبات المعدنية السائلة' }, ['Новаколор']),
  d('san-marco', 'San Marco', 'IT', ['decorative-coatings'], { uk: 'Венеційські штукатурки Марморіно та інтерʼєрні покриття', en: 'Venetian Marmorino plasters & matte emulsions', ru: 'Венецианские штукатурки и стойкие интерьерные краски', ar: 'جبس فينيسيا الإيطالي وطلاءات الحوائط الراقية' }, ['Сан Марко']),
  d('giorgio-graesan', 'Giorgio Graesan', 'IT', ['decorative-coatings'], { uk: 'Авторська вапняна фактура Pietra Spaccata та шпателі', en: 'Artisan lime Pietra Spaccata & mineral wall finishes', ru: 'Авторские известковые фактуры с рельефом камня', ar: 'تشطيبات الجير المنحوت ومظهر الحجر الإيطالي اليدوي' }, ['Джорджо Граесан']),

  // 23. Обои и текстиль
  d('dedar', 'Dedar', 'IT', ['wallpaper-textiles'], { uk: 'Міланські шовкові, лляні та оксамитові тканини високого класу', en: 'Milanese couture drapery, upholstery & silk wallcoverings', ru: 'Миланский текстиль из шёлка, бархата и шерсти', ar: 'أرقى الأقمشة الحريرية والمخملية من ميلانو' }, ['Дедар']),
  d('elitis', 'Élitis', 'FR', ['wallpaper-textiles'], { uk: 'Французькі рельєфні шпалери 3D, панно, шовк та льон', en: 'French 3D sculpted wallcoverings, raffia & murals', ru: 'Французские панорамные панно, 3D-обои и текстиль', ar: 'ورق الجدران الفرنسي الثلاثي الأبعاد واللوحات' }, ['Elitis', 'Элитис']),
  d('rubelli', 'Rubelli', 'IT', ['wallpaper-textiles'], { uk: 'Історичні венеціанські жаккарди та готельні тканини', en: 'Historic Venetian silk brocades & architectural fabrics', ru: 'Венецианский шёлк, жаккарды и ткани для резиденций', ar: 'الأقمشة الفينيسية التاريخية والمشغولة بالحرير' }, ['Рубелли']),
  d('zoffany', 'Zoffany', 'UK', ['wallpaper-textiles'], { uk: 'Британський респектабельний текстиль, обої і оксамит', en: 'British heritage luxury wallcoverings & drapery', ru: 'Британские обои, бархат и классические фактуры', ar: 'أقمشة وورق جدران بريطاني بتصاميم عريقة' }, ['Зоффани']),
  d('pierre-frey', 'Pierre Frey', 'FR', ['wallpaper-textiles'], { uk: 'Паризькі колекційні тканини, шпалери й килими', en: 'Parisian bespoke art fabrics, wall murals & rugs', ru: 'Парижские художественные ткани, обои и ковры', ar: 'تصاميم الأقمشة الباريسية واللوحات والسجاد الفاخر' }, ['Пьер Фрей']),
  d('arte', 'Arte', 'BE', ['wallpaper-textiles'], { uk: 'Інноваційні обʼємні, замшеві та акустичні шпалери', en: 'Sculptural 3D suede, acoustic & woven wallcoverings', ru: 'Бельгийские фактурные и акустические настенные покрытия', ar: 'ورق جدران بلجيكي فاخر بملمس الشمواه والعزل الصوتي' }, ['Арте']),

  // 24. Бассейны и SPA
  d('jacuzzi', 'Jacuzzi', 'US', ['pools-spa'], { uk: 'Оздоровчі гідромасажні SPA-чаші та системи терас', en: 'Architectural hydrotherapy tubs & home wellness', ru: 'Гидромассажные СПА-бассейны для террас и вилл', ar: 'أحواض الجاكوزي والعلاج المائي للمسابح والتراسات' }, ['Джакузи']),
  d('astralpool', 'AstralPool', 'ES', ['pools-spa'], { uk: 'Комплексна інженерія басейнів: фільтри, форсунки, прожектори', en: 'Complete pool hydraulics, LED underwater & automation', ru: 'Полное оборудование бассейнов инфинити и водоподготовка', ar: 'المضخات والأنظمة المتكاملة للمسابح (أسترال بول)' }, ['АстралПул']),
  d('hayward', 'Hayward', 'US', ['pools-spa'], { uk: 'Енергоефективні насоси змінної швидкості та сольові хлоратори', en: 'Variable-speed pumps, chillers & salt sanitation', ru: 'Инверторные насосы, хлоргенераторы и подогрев воды', ar: 'مضخات المسابح الذكية ومعالجة المياه بالملح' }, ['Хейворд']),
  d('pentair', 'Pentair', 'US', ['pools-spa'], { uk: 'Преміальні системи фільтрації та водної автоматизації', en: 'Automated filtration, heat/chillers & water chemistry', ru: 'Интеллектуальная фильтрация и контроль воды бассейна', ar: 'أنظمة فلترة وتعقيم مياه المسابح الآلية' }, ['Пентаир']),
  d('klafs', 'KLAFS', 'DE', ['pools-spa'], { uk: 'Елітні фінські сауни, парові лазні та соляні кімнати під ключ', en: 'Architectural bespoke German saunas, hammams & ice fountains', ru: 'Немецкие дизайнерские сауны, хаммамы и велнес-зоны', ar: 'غرف الساونا والحمام المغربي والسبا الألمانية الفاخرة' }, ['Клафс']),

  // 25. Аудио и домашние кинотеатры
  d('bang-olufsen', 'Bang & Olufsen', 'DK', ['audio-home-cinema'], { uk: 'Культова скульптурна акустика Beosound і Beolab', en: 'Architectural anodized aluminum audio & Beovision screens', ru: 'Скульптурная датская акустика Beosound / Beolab', ar: 'أيقونات الصوتيات الدنماركية المصممة من الألمنيوم' }, ['Bang and Olufsen', 'B&O', 'Бэнг энд Олуфсен']),
  d('bowers-wilkins', 'Bowers & Wilkins', 'UK', ['audio-home-cinema'], { uk: 'Референсні вбудовані та флагманські колонки 800-ї серії', en: 'Studio-reference architectural in-wall & 800 Series sound', ru: 'Аудиофильская встроенная акустика для кинозалов', ar: 'سماعات بريطانية مدمجة وفائقة النقاء للسينما المنزلية' }, ['B&W', 'Бауэрс энд Уилкинс']),
  d('sonos', 'Sonos', 'US', ['audio-home-cinema'], { uk: 'Мультирум-стримінг для кімнат, стель і садових зон', en: 'Seamless wireless multi-room villa audio streaming', ru: 'Бесшовный мультирум-звук в потолок и на террасу', ar: 'أنظمة صوتيات لاسلكية متعددة الغرف والحدائق' }, ['Сонос']),
  d('bose', 'Bose', 'US', ['audio-home-cinema'], { uk: 'Ландшафтна і комерційна акустика для ресторанів і патіо', en: 'Weatherproof FreeSpace outdoor & poolscape speakers', ru: 'Всепогодная ландшафтная и фоновая акустика', ar: 'سماعات خارجية مقاومة للطقس للمسابح والحدائق' }, ['Боуз']),
  d('focal', 'Focal', 'FR', ['audio-home-cinema'], { uk: 'Французька вбудована й стельова Hi-End акустика Utopia / 1000', en: 'French high-fidelity Utopia & 1000-series cinema speakers', ru: 'Французская Hi-End акустика для скрытого монтажа и Dolby Atmos', ar: 'سماعات Hi-End فرنسية مدمجة لصالات السينما Dolby Atmos' }, ['Фокал']),
]

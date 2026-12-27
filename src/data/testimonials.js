/**
 * Geographic filter registry for the redesigned Testimonials section.
 * Empty categories (count === 0) are hidden automatically at render time.
 * Adding new countries (Czechia, Poland, etc.) requires data entries only.
 */
export const testimonialFilters = [
  {
    id: 'all',
    label: { uk: 'Усі', en: 'All', ru: 'Все', ar: 'الكل' },
  },
  {
    id: 'dubai',
    label: { uk: 'Дубай', en: 'Dubai', ru: 'Дубай', ar: 'دبي' },
    countryCode: 'ae',
  },
  {
    id: 'abu-dhabi',
    label: { uk: 'Абу-Дабі', en: 'Abu Dhabi', ru: 'Абу-Даби', ar: 'أبوظبي' },
    countryCode: 'ae',
  },
  {
    id: 'ch',
    label: { uk: 'Швейцарія', en: 'Switzerland', ru: 'Швейцария', ar: 'سويسرا' },
    countryCode: 'ch',
  },
  {
    id: 'es',
    label: { uk: 'Іспанія', en: 'Spain', ru: 'Испания', ar: 'إسبانيا' },
    countryCode: 'es',
  },
  {
    id: 'cz',
    label: { uk: 'Чехія', en: 'Czechia', ru: 'Чехия', ar: 'التشيك' },
    countryCode: 'cz',
  },
  {
    id: 'pl',
    label: { uk: 'Польща', en: 'Poland', ru: 'Польша', ar: 'بولندا' },
    countryCode: 'pl',
  },
  {
    id: 'other',
    label: { uk: 'Інші локації', en: 'Other Locations', ru: 'Другие локации', ar: 'مواقع أخرى' },
  },
]

/**
 * Confirmed client testimonials for production release (populate strictly
 * with verified client entries, permissions and real non-stock photos).
 */
export const verifiedTestimonials = []

/**
 * Existing published testimonials preserved untouched until client
 * confirmation and approval of section replacement (not auto-labeled verified).
 */
export const legacyTestimonials = [
  {
    quote: {
      uk: 'Будували нам будинок під Малагою майже рік. Пару разів зміщували строки через погоду, але попереджали заздалегідь — і в кошторис уклались, що для мене було головним.',
      en: 'They built our house near Málaga for almost a year. Twice the timeline shifted because of weather, but they warned us in advance — and they stayed within budget, which mattered most to me.',
      ru: 'Строили нам дом под Малагой почти год. Пару раз сдвигали сроки из-за погоды, но предупреждали заранее — и в смету уложились, что для меня было главным.',
      ar: 'تولوا بناء منزلنا بالقرب من ملقة على مدار عام تقريباً. تأثر الجدول مرتين بسبب الظروف الجوية لكنهم أبلغونا مسبقاً، والأهم أن المشروع التزم بالميزانية المتفق عليها بالكامل.',
    },
    name: { uk: 'Олена Кравець', en: 'Olena Kravets', ru: 'Елена Кравец', ar: 'أولينا كرافيتس' },
    role: { uk: 'Будинок, Марбелья', en: 'House, Marbella', ru: 'Дом, Марбелья', ar: 'فيلا خاصة، ماربيا' },
    photo: null,
  },
  {
    quote: {
      uk: 'Найбільше зайшло, що щопонеділка приходив звіт із фото з обʼєкта. Я бачив, на що йдуть гроші, і не мусив дзвонити прорабу щодня.',
      en: 'What I liked most was the Monday report with photos from the site. I could see where the money went and didn’t have to call the foreman every day.',
      ru: 'Больше всего понравилось, что каждый понедельник приходил отчёт с фото с объекта. Я видел, на что идут деньги, и не должен был звонить прорабу каждый день.',
      ar: 'أكثر ما نال إعجابي هو التقرير الأسبوعي المصور كل يوم إثنين من الموقع؛ كنت أتابع أوجه الإنفاق وتقدم الأعمال بوضوح دون الحاجة للاتصال اليومي بالمهندس.',
    },
    name: { uk: 'Андрій Мельник', en: 'Andrii Melnyk', ru: 'Андрей Мельник', ar: 'أندري ميلنيك' },
    role: { uk: 'Офіс компанії, Мадрид', en: 'Company office, Madrid', ru: 'Офис компании, Мадрид', ar: 'مقر شركة، مدريد' },
    photo: null,
  },
  {
    quote: {
      uk: 'З підрядниками працюю давно, є з чим порівняти. Тут хоча б не довелось нічого переробляти за ними, а дрібні питання вирішували на місці.',
      en: 'I’ve worked with contractors for years, so I have something to compare to. At least here I didn’t have to redo anything after them, and small issues were solved on the spot.',
      ru: 'С подрядчиками работаю давно, есть с чем сравнить. Тут хотя бы не пришлось ничего переделывать за ними, а мелкие вопросы решали на месте.',
      ar: 'أعمل مع شركات المقاولات منذ سنوات ولدي خبرة واسعة للمقارنة؛ معهم لم أضطر لإعادة أي بند من الأعمال، وكانت التفاصيل الميدانية تُحل فوراً.',
    },
    name: { uk: 'Ірина Гордієнко', en: 'Iryna Hordiienko', ru: 'Ирина Гордиенко', ar: 'إيرينا هورديينكو' },
    role: { uk: 'Девелопер', en: 'Developer', ru: 'Девелопер', ar: 'مطورة عقارية' },
    photo: null,
  },
  {
    quote: {
      uk: 'Ми з чоловіком живемо в Британії, обʼєкт вели віддалено. Спершу нервувала через відстань, але відеодзвінки з обʼєкта раз на два тижні зняли це питання.',
      en: 'My husband and I live in the UK and managed the project remotely. I was nervous about the distance at first, but biweekly video calls from the site sorted that out.',
      ru: 'Мы с мужем живём в Британии, вели объект удалённо. Сначала переживала из-за расстояния, но видеозвонки с объекта раз в две недели сняли этот вопрос.',
      ar: 'أقيم مع زوجي في بريطانيا وأدرنا المشروع عن بُعد بالكامل. كنت قلقة في البداية من المسافة، لكن جولات الفيديو المباشرة من الموقع كل أسبوعين بددت كل مخاوفنا.',
    },
    name: { uk: 'Кетрін Мур', en: 'Kathryn Moore', ru: 'Кэтрин Мур', ar: 'كاثرين مور' },
    role: { uk: 'Вілла, Коста-дель-Соль', en: 'Villa, Costa del Sol', ru: 'Вилла, Коста-дель-Соль', ar: 'فيلا، كوستا ديل سول' },
    photo: null,
  },
  {
    quote: {
      uk: 'Ремонт квартири зайняв три місяці, як і планували спочатку. Єдине — дизайнер наполягала на дорожчій плитці у ванній, і вона таки мала рацію.',
      en: 'The flat renovation took three months, exactly as planned from the start. The one thing: the designer pushed for pricier bathroom tile, and she was right to.',
      ru: 'Ремонт квартиры занял три месяца, как и планировали изначально. Единственное — дизайнер настаивала на более дорогой плитке в ванной, и оказалась права.',
      ar: 'استغرق تجديد الشقة ثلاثة أشهر تماماً كما خُطط له. والأمر اللافت أن المصممة أصرت على نوعية أرقى لبلاط الحمامات، وقد أثبتت النتيجة أنها كانت على حق تماماً.',
    },
    name: { uk: 'Марко Россі', en: 'Marco Rossi', ru: 'Марко Росси', ar: 'ماركو روسي' },
    role: { uk: 'Квартира, Малага', en: 'Apartment, Málaga', ru: 'Квартира, Малага', ar: 'شقة سكنية، ملقة' },
    photo: null,
  },
  {
    quote: {
      uk: 'Комплектацію меблів робили самі — привезли й розставили все за графіком, нічого не переплутали з розмірами. Для орендованого шоуруму це було критично.',
      en: 'They handled the furniture procurement themselves — delivered and placed everything on schedule, no size mix-ups. For a leased showroom, that timing mattered a lot.',
      ru: 'Комплектацию мебели делали сами — привезли и расставили всё по графику, ни разу не ошиблись с размерами. Для арендованного шоурума это было критично.',
      ar: 'أداروا ملف توريد وتأثيث الأثاث بالكامل — تم الشحن والتركيب وفق الجدول الزمني وبدقة تامة في المقاسات دون أي أخطاء، وهو أمر حاسم لصالة عرض تجارية مؤجرة.',
    },
    name: { uk: 'Наталія Орлова', en: 'Nataliia Orlova', ru: 'Наталья Орлова', ar: 'ناتاليا أورلوفا' },
    role: { uk: 'Шоурум, Мадрид', en: 'Showroom, Madrid', ru: 'Шоурум, Мадрид', ar: 'صالة عرض، مدريد' },
    photo: null,
  },
  {
    quote: {
      uk: 'Технагляд найняла окремо, бо будівельників уже мала своїх. Хлопці приїжджали раз на тиждень, знайшли проблему з гідроізоляцією ще до того, як залили стяжку.',
      en: 'I hired supervision separately since I already had my own builders. They came weekly and caught a waterproofing issue before the screed was even poured.',
      ru: 'Технадзор наняла отдельно, строители у меня были уже свои. Ребята приезжали раз в неделю, нашли проблему с гидроизоляцией ещё до заливки стяжки.',
      ar: 'تعقدت معهم على خدمة الإشراف الفني المستقل لأنني كنت أتعامل مع مقاولي الخاص. الزيارات الأسبوعية كشفت خللاً في العزل المائي قبل صب الأرضيات مباشرة.',
    },
    name: { uk: 'Софі Беннет', en: 'Sophie Bennett', ru: 'Софи Беннетт', ar: 'صوفي بينيت' },
    role: { uk: 'Будинок, Марбелья', en: 'House, Marbella', ru: 'Дом, Марбелья', ar: 'منزل خاص، ماربيا' },
    photo: null,
  },
  {
    quote: {
      uk: 'Ресторан відкрили за пів року до туристичного сезону, як і хотіли. Світло робили за окремим сценарієм, і це справді відчутно на вечірніх фото гостей.',
      en: 'We opened the restaurant six months ahead of the tourist season, as planned. The lighting was done as its own scenario, and it really shows in guests’ evening photos.',
      ru: 'Ресторан открыли за полгода до туристичного сезона, как и хотели. Свет делали по отдельному сценарию, и это правда заметно на вечерних фото гостей.',
      ar: 'افتتحنا المطعم قبل الموسم السياحي بستة أشهر وفق الخطة، وتم تنفيذ سيناريو إضاءة خاص يضفي أجواءً ليلية لافتة تنعكس بوضوح في صور الضيوف.',
    },
    name: { uk: 'Хав\u2019єр Муньйос', en: 'Javier Muñoz', ru: 'Хавьер Муньос', ar: 'خافيير مونيوز' },
    role: { uk: 'Ресторан, Малага', en: 'Restaurant, Málaga', ru: 'Ресторан, Малага', ar: 'مطعم، ملقة' },
    photo: null,
  },
  {
    quote: {
      uk: 'Клініку здавали двома чергами, щоб перша половина вже приймала пацієнтів, поки добудовували другу. Незручно для будівельників, зате ми не втратили жодного місяця роботи.',
      en: 'We handed the clinic over in two phases so the first half was already seeing patients while the second was finished. Awkward for the crew, but we didn’t lose a single month of work.',
      ru: 'Клинику сдавали двумя очередями, чтобы первая половина уже принимала пациентов, пока достраивали вторую. Неудобно для строителей, зато мы не потеряли ни месяца работы.',
      ar: 'تم تسليم العيادة على مرحلتين بحيث يبدأ القسم الأول باستقبال المرضى أثناء استكمال القسم الثاني؛ كان ذلك تحدياً فنياً للفريق، لكنه وفر علينا توقف العمل لأشهر.',
    },
    name: { uk: 'Олег Приходько', en: 'Oleh Prykhodko', ru: 'Олег Приходько', ar: 'أوليغ بريخودكو' },
    role: { uk: 'Клініка, Валенсія', en: 'Clinic, Valencia', ru: 'Клиника, Валенсия', ar: 'مركز طبي، فالنسيا' },
    photo: null,
  },
  {
    quote: {
      uk: 'Найбільше боялась доплат «по факту» — начиталась історій знайомих. Кошторис жодного разу не зʼїхав, окрім однієї моєї власної забаганки з підлоговим опаленням.',
      en: 'What I feared most was “surprise” add-on charges — I’d heard stories from friends. The estimate never moved, except for one whim of mine: underfloor heating.',
      ru: 'Больше всего боялась доплат «по факту» — начиталась историй от знакомых. Смета ни разу не съехала, кроме одной моей собственной прихоти с тёплым полом.',
      ar: 'أكثر ما كنت أخشاه هو التكاليف الإضافية المفاجئة، لكن الميزانية لم تتغير مطلقاً منذ اليوم الأول، باستثناء إضافة التدفئة الأرضية التي طلبتها لاحقاً.',
    },
    name: { uk: 'Даяна Кларк', en: 'Diana Clarke', ru: 'Диана Кларк', ar: 'ديانا كلارك' },
    role: { uk: 'Апартаменти, Малага', en: 'Apartment, Málaga', ru: 'Апартаменты, Малага', ar: 'شقة، ملقة' },
    photo: null,
  },
  {
    quote: {
      uk: 'Офіс на 40 людей робили за три місяці, поки ми ще сиділи в старому приміщенні. Переїхали за вихідні, у понеділок команда вже працювала на новому місці.',
      en: 'They built our 40-seat office in three months while we were still in the old space. We moved over a weekend, and the team was working from the new office by Monday.',
      ru: 'Офис на 40 человек делали за три месяца, пока мы ещё сидели в старом помещении. Переехали за выходные, в понедельник команда уже работала на новом месте.',
      ar: 'جهزوا مقراً لـ 40 موظفاً خلال ثلاثة أشهر بينما واصلنا العمل من مكتبنا القديم؛ انتقلنا خلال عطلة نهاية الأسبوع وباشر الفريق عمله في المقر الجديد صباح الإثنين.',
    },
    name: { uk: 'Раян Фостер', en: 'Ryan Foster', ru: 'Райан Фостер', ar: 'ريان فوستر' },
    role: { uk: 'Офіс, Барселона', en: 'Office, Barcelona', ru: 'Офис, Барселона', ar: 'مكتب شركات، برشلونة' },
    photo: null,
  },
  {
    quote: {
      uk: 'Оновлювали фасад і покрівлю на старому будинку в центрі — з такими обʼєктами завжди ризик знайти щось несподіване всередині стін. Знайшли, попередили, порахували окремо, а не мовчки включили в рахунок.',
      en: 'We redid the facade and roof on an old building downtown — with buildings like that there’s always a risk of finding something unexpected inside the walls. They found it, told us, and quoted it separately instead of quietly folding it into the bill.',
      ru: 'Обновляли фасад и кровлю на старом доме в центре — с такими объектами всегда риск найти что-то неожиданное внутри стен. Нашли, предупредили, посчитали отдельно, а не молча включили в счёт.',
      ar: 'قمنا بترميم الواجهة والسقف لمبنى تاريخي في وسط المدينة، وفي مثل هذه العقارات قد تظهر مفاجآت داخل الجدران؛ وقد أبلغونا بها بشفافية وقدّموا عرضاً مستقلاً دون إضافتها خفية للفاتورة.',
    },
    name: { uk: 'Всеволод Іщенко', en: 'Vsevolod Ishchenko', ru: 'Всеволод Ищенко', ar: 'فسيفولود إيشينكو' },
    role: { uk: 'Реконструкція, Севілья', en: 'Renovation, Seville', ru: 'Реконструкция, Севилья', ar: 'مشروع ترميم، إشبيلية' },
    photo: null,
  },
]

export const testimonials = legacyTestimonials

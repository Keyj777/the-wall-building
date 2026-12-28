import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import {
  LTR_I18N_LANGS,
  extractLocaleRoute,
  getSavedLtrLang,
  normalizeI18nLang,
  syncDocumentLocale,
} from './lib/locale'

// Full UI-chrome localization (uk, en, ru, ar).
const resources = {
  uk: {
    translation: {
      nav: {
        home: 'Головна', about: 'Про нас', services: 'Послуги', procurement: 'Комплектація',
        projects: 'Проєкти', team: 'Команда', journal: 'Журнал', brands: 'Бренди та фабрики',
        estimate: 'Калькулятор', contacts: 'Контакти',
      },
      footer: {
        company: 'Компанія',
        services: 'Послуги',
        contacts: 'Контакти',
        aboutUs: 'Про нас',
        projects: 'Проєкти',
        ourTeam: 'Команда',
        journal: 'Журнал',
        procurement: 'Комплектація',
        brandsFactories: 'Бренди та фабрики',
        brandsMaterials: 'Бренди та матеріали',
        estimateCta: 'Розрахувати вартість',
        backToTop: 'Догори',
        guarantees: 'Гарантії',
        privacy: 'Конфіденційність',
        cookies: 'Cookie',
        legal: 'Правова інформація',
        rights: 'Усі права захищені.',
        description: 'Будівництво, ремонт та преміальні інтерʼєри під ключ у Дубаї.',
        tagline: 'Будівництво та інтерʼєри під ключ. Дубай · з {{year}} року.',
      },
      cta: {
        discuss: 'Обговорити проєкт', start: 'Почати проєкт', works: 'Дивитись роботи',
        allServices: 'Усі послуги', allProjects: 'Усі проєкти', aboutStudio: 'Про студію',
        leaveRequest: 'Залишити заявку', order: 'Замовити послугу', submit: 'Надіслати заявку',
        toHome: 'На головну', more: 'Детальніше', consult: 'Замовити консультацію',
      },
      labels: {
        nextProject: 'Наступний проєкт', included: 'Що входить', otherServices: 'Інші послуги',
        steps: 'Етапи роботи', scroll: 'Гортайте', trusted: 'Нам довіряють девелопери та бренди',
        crumbHome: 'Головна', readMore: 'Читати', minRead: 'хв читання',
        skipToContent: 'Перейти до контенту', mainNav: 'Головна навігація', menu: 'Меню',
        breadcrumbs: 'Хлібні крихти', quickContact: 'Швидкий звʼязок',
        openContactMenu: 'Відкрити меню звʼязку', closeContactMenu: 'Закрити меню звʼязку',
        close: 'Закрити', prev: 'Попереднє', next: 'Наступне',
        share: 'Поділитись', copyLink: 'Скопіювати посилання', copied: 'Посилання скопійовано',
        clientsAria: 'Клієнти',
      },
      form: {
        name: 'Імʼя', phone: 'Телефон', type: 'Тип проєкту', message: 'Повідомлення',
        choose: 'Оберіть напрям', namePh: 'Ваше імʼя', msgPh: 'Коротко про задачу…',
        note: 'Натискаючи кнопку, ви погоджуєтесь з політикою конфіденційності.',
        success: 'Дякуємо!', successText: 'Заявку надіслано. Ми звʼяжемось з вами найближчим часом.',
        sending: 'Надсилаємо…', error: 'Щось пішло не так. Спробуйте ще раз або зателефонуйте.',
        errName: 'Вкажіть імʼя', errPhone: 'Вкажіть коректний телефон',
        t1: 'Приватна нерухомість', t2: 'Комерційний обʼєкт', t3: 'Дизайн інтерʼєру', t4: 'Інше',
        t5: 'Комплектація та постачання (FF&E)',
      },
      cookie: {
        text: 'Ми використовуємо cookie для аналітики.',
        accept: 'Прийняти', decline: 'Відхилити', more: 'Детальніше',
      },
      sections: {
        testimonialsKicker: 'Відгуки', testimonialsTitle: 'Що кажуть наші клієнти',
        faqKicker: 'FAQ', faqTitle: 'Часті запитання',
        journalKicker: 'Журнал', journalTitle: 'Думки та інсайти', allPosts: 'Усі статті',
      },
      testimonials: {
        filterAria: 'Фільтр за локацією',
        showMore: 'Показати ще',
        collapse: 'Згорнути',
        viewProject: 'Дивитись проєкт',
        readMore: 'Читати повністю',
        showLess: 'Згорнути текст',
      },
      faq: {
        showAll: 'Показати всі питання',
        collapse: 'Згорнути',
        ctaTitle: 'Залишились питання?',
        ctaText: 'Звʼяжіться з нами, щоб обговорити ваш проєкт та отримати індивідуальну консультацію.',
        ctaBtn: 'Обговорити проєкт',
      },
      loaderTagline: 'Будівельна студія повного циклу',
    },
  },
  en: {
    translation: {
      nav: {
        home: 'Home', about: 'About', services: 'Services', procurement: 'Procurement',
        projects: 'Projects', team: 'Team', journal: 'Journal', brands: 'Brands & Factories',
        estimate: 'Estimate', contacts: 'Contacts',
      },
      footer: {
        company: 'Company',
        services: 'Services',
        contacts: 'Contacts',
        aboutUs: 'About Us',
        projects: 'Projects',
        ourTeam: 'Our Team',
        journal: 'Journal',
        procurement: 'Procurement',
        brandsFactories: 'Brands & Factories',
        brandsMaterials: 'Brands & Materials',
        estimateCta: 'Get an Estimate',
        backToTop: 'Back to top',
        guarantees: 'Guarantees',
        privacy: 'Privacy Policy',
        cookies: 'Cookies',
        legal: 'Legal',
        rights: 'All rights reserved.',
        description: 'Turnkey construction, renovation and luxury interiors in Dubai.',
        tagline: 'Construction and interiors, turnkey. Dubai · since {{year}}.',
      },
      cta: {
        discuss: 'Discuss a project', start: 'Start a project', works: 'View work',
        allServices: 'All services', allProjects: 'All projects', aboutStudio: 'About the studio',
        leaveRequest: 'Send a request', order: 'Order service', submit: 'Send request',
        toHome: 'Back home', more: 'Learn more', consult: 'Book a consultation',
      },
      labels: {
        nextProject: 'Next project', included: 'What’s included', otherServices: 'Other services',
        steps: 'Process', scroll: 'Scroll', trusted: 'Trusted by developers and brands',
        crumbHome: 'Home', readMore: 'Read', minRead: 'min read',
        skipToContent: 'Skip to content', mainNav: 'Main navigation', menu: 'Menu',
        breadcrumbs: 'Breadcrumbs', quickContact: 'Quick contact',
        openContactMenu: 'Open contact menu', closeContactMenu: 'Close contact menu',
        close: 'Close', prev: 'Previous', next: 'Next',
        share: 'Share', copyLink: 'Copy link', copied: 'Link copied',
        clientsAria: 'Clients',
      },
      form: {
        name: 'Name', phone: 'Phone', type: 'Project type', message: 'Message',
        choose: 'Choose a direction', namePh: 'Your name', msgPh: 'Briefly about the task…',
        note: 'By clicking the button you agree to the privacy policy.',
        success: 'Thank you!', successText: 'Your request has been sent. We’ll get back to you shortly.',
        sending: 'Sending…', error: 'Something went wrong. Please try again or call us.',
        errName: 'Please enter your name', errPhone: 'Please enter a valid phone',
        t1: 'Private real estate', t2: 'Commercial property', t3: 'Interior design', t4: 'Other',
        t5: 'FF&E Procurement & Sourcing',
      },
      cookie: {
        text: 'We use cookies for analytics.',
        accept: 'Accept', decline: 'Decline', more: 'Cookie Policy',
      },
      sections: {
        testimonialsKicker: 'Reviews', testimonialsTitle: 'What our clients say',
        faqKicker: 'FAQ', faqTitle: 'Frequently asked',
        journalKicker: 'Journal', journalTitle: 'Thoughts & insights', allPosts: 'All articles',
      },
      testimonials: {
        filterAria: 'Filter by location',
        showMore: 'Show more',
        collapse: 'Collapse',
        viewProject: 'View project',
        readMore: 'Read more',
        showLess: 'Show less',
      },
      faq: {
        showAll: 'Show all questions',
        collapse: 'Collapse',
        ctaTitle: 'Still have questions?',
        ctaText: 'Contact us to discuss your project and receive an individual consultation.',
        ctaBtn: 'Discuss a project',
      },
      loaderTagline: 'Full-cycle construction studio',
    },
  },
  ru: {
    translation: {
      nav: {
        home: 'Главная', about: 'О нас', services: 'Услуги', procurement: 'Комплектация',
        projects: 'Проекты', team: 'Команда', journal: 'Журнал', brands: 'Бренды и фабрики',
        estimate: 'Калькулятор', contacts: 'Контакты',
      },
      footer: {
        company: 'Компания',
        services: 'Услуги',
        contacts: 'Контакты',
        aboutUs: 'О нас',
        projects: 'Проекты',
        ourTeam: 'Команда',
        journal: 'Журнал',
        procurement: 'Комплектация',
        brandsFactories: 'Бренды и фабрики',
        brandsMaterials: 'Бренды и материалы',
        estimateCta: 'Рассчитать стоимость',
        backToTop: 'Наверх',
        guarantees: 'Гарантии',
        privacy: 'Конфиденциальность',
        cookies: 'Cookie',
        legal: 'Правовая информация',
        rights: 'Все права защищены.',
        description: 'Строительство, ремонт и премиальные интерьеры под ключ в Дубае.',
        tagline: 'Строительство и интерьеры под ключ. Дубай · с {{year}} года.',
      },
      cta: {
        discuss: 'Обсудить проект', start: 'Начать проект', works: 'Смотреть работы',
        allServices: 'Все услуги', allProjects: 'Все проекты', aboutStudio: 'О студии',
        leaveRequest: 'Оставить заявку', order: 'Заказать услугу', submit: 'Отправить заявку',
        toHome: 'На главную', more: 'Подробнее', consult: 'Заказать консультацию',
      },
      labels: {
        nextProject: 'Следующий проект', included: 'Что входит', otherServices: 'Другие услуги',
        steps: 'Этапы работы', scroll: 'Листайте', trusted: 'Нам доверяют девелоперы и бренды',
        crumbHome: 'Главная', readMore: 'Читать', minRead: 'мин чтения',
        skipToContent: 'Перейти к контенту', mainNav: 'Главная навигация', menu: 'Меню',
        breadcrumbs: 'Навигационная цепочка', quickContact: 'Быстрая связь',
        openContactMenu: 'Открыть меню связи', closeContactMenu: 'Закрыть меню связи',
        close: 'Закрыть', prev: 'Предыдущее', next: 'Следующее',
        share: 'Поделиться', copyLink: 'Скопировать ссылку', copied: 'Ссылка скопирована',
        clientsAria: 'Клиенты',
      },
      form: {
        name: 'Имя', phone: 'Телефон', type: 'Тип проекта', message: 'Сообщение',
        choose: 'Выберите направление', namePh: 'Ваше имя', msgPh: 'Коротко о задаче…',
        note: 'Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности.',
        success: 'Спасибо!', successText: 'Заявка отправлена. Мы свяжемся с вами в ближайшее время.',
        sending: 'Отправляем…', error: 'Что-то пошло не так. Попробуйте ещё раз или позвоните нам.',
        errName: 'Укажите имя', errPhone: 'Укажите корректный телефон',
        t1: 'Частная недвижимость', t2: 'Коммерческий объект', t3: 'Дизайн интерьера', t4: 'Другое',
        t5: 'Комплектация и поставка (FF&E)',
      },
      cookie: {
        text: 'Мы используем cookie для аналитики.',
        accept: 'Принять', decline: 'Отклонить', more: 'Подробнее',
      },
      sections: {
        testimonialsKicker: 'Отзывы', testimonialsTitle: 'Что говорят наши клиенты',
        faqKicker: 'FAQ', faqTitle: 'Частые вопросы',
        journalKicker: 'Журнал', journalTitle: 'Мысли и инсайты', allPosts: 'Все статьи',
      },
      testimonials: {
        filterAria: 'Фильтр по локации',
        showMore: 'Показать ещё',
        collapse: 'Свернуть',
        viewProject: 'Смотреть проект',
        readMore: 'Читать полностью',
        showLess: 'Свернуть текст',
      },
      faq: {
        showAll: 'Показать все вопросы',
        collapse: 'Свернуть',
        ctaTitle: 'Остались вопросы?',
        ctaText: 'Свяжитесь с нами, чтобы обсудить ваш проект и получить индивидуальную консультацию.',
        ctaBtn: 'Обсудить проект',
      },
      loaderTagline: 'Строительная студия полного цикла',
    },
  },
  ar: {
    translation: {
      nav: {
        home: 'الرئيسية', about: 'من نحن', services: 'الخدمات', procurement: 'التوريد والتجهيز',
        projects: 'المشاريع', team: 'الفريق', journal: 'المجلة', brands: 'العلامات والمصانع',
        estimate: 'حاسبة التكلفة', contacts: 'تواصل معنا',
      },
      footer: {
        company: 'الشركة',
        services: 'الخدمات',
        contacts: 'معلومات التواصل',
        aboutUs: 'عن الشركة',
        projects: 'معرض المشاريع',
        ourTeam: 'فريق العمل',
        journal: 'المجلة الهندسية',
        procurement: 'التوريد والتجهيز',
        brandsFactories: 'العلامات والمصانع',
        brandsMaterials: 'العلامات والمواد',
        estimateCta: 'احسب التكلفة التقديرية',
        backToTop: 'العودة إلى الأعلى',
        guarantees: 'الضمانات',
        privacy: 'سياسة الخصوصية',
        cookies: 'ملفات الارتباط',
        legal: 'المعلومات القانونية',
        rights: 'جميع الحقوق محفوظة.',
        description: 'بناء وتجديد الفلل والتصميم الداخلي الفاخر تسليم على المفتاح في دبي.',
        tagline: 'البناء والتصميم الداخلي تسليم على المفتاح · دبي منذ عام {{year}}.',
      },
      cta: {
        discuss: 'مناقشة المشروع', start: 'ابدأ مشروعك', works: 'استعراض الأعمال',
        allServices: 'جميع الخدمات', allProjects: 'جميع المشاريع', aboutStudio: 'عن الاستوديو',
        leaveRequest: 'إرسال طلب', order: 'طلب الخدمة', submit: 'إرسال الطلب',
        toHome: 'العودة للرئيسية', more: 'التفاصيل', consult: 'احجز استشارة',
      },
      labels: {
        nextProject: 'المشروع التالي', included: 'نطاق الخدمة', otherServices: 'خدمات أخرى',
        steps: 'مراحل التنفيذ', scroll: 'تصفّح للأسفل', trusted: 'شركاء وثقة كبار المطورين والعلامات العالمية',
        crumbHome: 'الرئيسية', readMore: 'اقرأ المقال', minRead: 'دقائق للقراءة',
        skipToContent: 'الانتقال إلى المحتوى', mainNav: 'التنقل الرئيسي', menu: 'القائمة',
        breadcrumbs: 'مسار التنقل', quickContact: 'التواصل السريع',
        openContactMenu: 'فتح قائمة التواصل', closeContactMenu: 'إغلاق قائمة التواصل',
        close: 'إغلاق', prev: 'السابق', next: 'التالي',
        share: 'مشاركة', copyLink: 'نسخ الرابط', copied: 'تم نسخ الرابط',
        clientsAria: 'العملاء والشركاء',
      },
      form: {
        name: 'الاسم الكامل', phone: 'رقم الهاتف', type: 'نوع المشروع', message: 'تفاصيل المشروع',
        choose: 'اختر التخصص المطلوب', namePh: 'أدخل اسمك', msgPh: 'نبذة مختصرة عن المشروع أو المساحة…',
        note: 'بإرسال هذا الطلب فإنك توافق على سياسة الخصوصية الخاصة بنا.',
        success: 'شكراً لتواصلكم!', successText: 'تم استلام طلبكم بنجاح، وسيتواصل معكم مستشار المشاريع في أقرب وقت.',
        sending: 'جارٍ الإرسال…', error: 'تعذر إرسال الطلب حالياً. يرجى المحاولة مرة أخرى أو الاتصال بنا مباشرة.',
        errName: 'يرجى إدخال الاسم', errPhone: 'يرجى إدخال رقم هاتف صحيح',
        t1: 'عقار سكني خاص (فيلا / شقة)', t2: 'مشروع تجاري أو إداري', t3: 'تصميم داخلي', t4: 'أخرى',
        t5: 'توريد وتأثيث المشاريع (FF&E)',
      },
      cookie: {
        text: 'نستخدم ملفات تعريف الارتباط لتحليل الأداء وتحسين تجربة التصفح.',
        accept: 'موافق', decline: 'رفض', more: 'المزيد',
      },
      sections: {
        testimonialsKicker: 'آراء العملاء', testimonialsTitle: 'ماذا يقول عملاؤنا',
        faqKicker: 'الأسئلة الشائعة', faqTitle: 'الأسئلة المتكررة',
        journalKicker: 'المجلة', journalTitle: 'رؤى ومقالات هندسية', allPosts: 'جميع المقالات',
      },
      testimonials: {
        filterAria: 'تصفية حسب الموقع',
        showMore: 'عرض المزيد',
        collapse: 'عرض أقل',
        viewProject: 'عرض المشروع',
        readMore: 'اقرأ المزيد',
        showLess: 'عرض أقل',
      },
      faq: {
        showAll: 'عرض جميع الأسئلة',
        collapse: 'طي القائمة',
        ctaTitle: 'هل لديكم استفسارات إضافية؟',
        ctaText: 'تواصلوا معنا مباشرة لمناقشة تفاصيل مشروعكم والحصول على استشارة هندسية وميزانية مخصصة.',
        ctaBtn: 'مناقشة المشروع',
      },
      loaderTagline: 'استوديو بناء وتصميم متكامل الخدمات',
    },
  },
}

function getInitialLanguage() {
  if (typeof window !== 'undefined') {
    const route = extractLocaleRoute(window.location.pathname)
    if (route.isPrefixed && route.i18nLang) return route.i18nLang
    try {
      const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('lang') : null
      if (saved && LTR_I18N_LANGS.includes(saved)) return saved
    } catch {
      // Ignore restricted storage contexts
    }
    return getSavedLtrLang()
  }
  return 'en'
}

const initialLng = getInitialLanguage()

i18n.use(initReactI18next).init({
  resources,
  lng: initialLng,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

if (typeof window !== 'undefined') {
  syncDocumentLocale(i18n.language)
  i18n.on('languageChanged', (lng) => {
    const norm = normalizeI18nLang(lng)
    syncDocumentLocale(norm)
    try {
      if (typeof localStorage !== 'undefined') localStorage.setItem('lang', norm)
      if (norm !== 'ar' && typeof sessionStorage !== 'undefined') {
        sessionStorage.setItem('twb_last_ltr_lang', norm)
      }
    } catch {
      // Ignore restricted storage contexts
    }
  })
}

export default i18n

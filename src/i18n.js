import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

// UI-chrome localisation (uk default). Domain content (project/service copy)
// stays in the data files / would come from a CMS per-locale.
const resources = {
  uk: {
    translation: {
      nav: { home: 'Головна', about: 'Про нас', services: 'Послуги', projects: 'Проєкти', team: 'Команда', journal: 'Журнал', estimate: 'Калькулятор', contacts: 'Контакти' },
      footer: {
        company: 'Компанія',
        services: 'Послуги',
        contacts: 'Контакти',
        aboutUs: 'Про нас',
        projects: 'Проєкти',
        ourTeam: 'Команда',
        journal: 'Журнал',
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
      },
      form: {
        name: 'Імʼя', phone: 'Телефон', type: 'Тип проєкту', message: 'Повідомлення',
        choose: 'Оберіть напрям', namePh: 'Ваше імʼя', msgPh: 'Коротко про задачу…',
        note: 'Натискаючи кнопку, ви погоджуєтесь з політикою конфіденційності.',
        success: 'Дякуємо!', successText: 'Заявку надіслано. Ми звʼяжемось з вами найближчим часом.',
        sending: 'Надсилаємо…', error: 'Щось пішло не так. Спробуйте ще раз або зателефонуйте.',
        errName: 'Вкажіть імʼя', errPhone: 'Вкажіть коректний телефон',
        t1: 'Приватна нерухомість', t2: 'Комерційний обʼєкт', t3: 'Дизайн інтерʼєру', t4: 'Інше',
      },
      cookie: {
        text: 'Ми використовуємо cookie для аналітики.',
        accept: 'Прийняти', decline: 'Відхилити', more: 'Детальніше',
      },
      sections: {
        testimonialsKicker: 'Відгуки', testimonialsTitle: 'Що кажуть клієнти',
        faqKicker: 'FAQ', faqTitle: 'Часті запитання',
        journalKicker: 'Журнал', journalTitle: 'Думки та інсайти', allPosts: 'Усі статті',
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
      nav: { home: 'Home', about: 'About', services: 'Services', projects: 'Projects', team: 'Team', journal: 'Journal', estimate: 'Estimate', contacts: 'Contacts' },
      footer: {
        company: 'Company',
        services: 'Services',
        contacts: 'Contacts',
        aboutUs: 'About Us',
        projects: 'Projects',
        ourTeam: 'Our Team',
        journal: 'Journal',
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
      },
      form: {
        name: 'Name', phone: 'Phone', type: 'Project type', message: 'Message',
        choose: 'Choose a direction', namePh: 'Your name', msgPh: 'Briefly about the task…',
        note: 'By clicking the button you agree to the privacy policy.',
        success: 'Thank you!', successText: 'Your request has been sent. We’ll get back to you shortly.',
        sending: 'Sending…', error: 'Something went wrong. Please try again or call us.',
        errName: 'Please enter your name', errPhone: 'Please enter a valid phone',
        t1: 'Private real estate', t2: 'Commercial property', t3: 'Interior design', t4: 'Other',
      },
      cookie: {
        text: 'We use cookies for analytics.',
        accept: 'Accept', decline: 'Decline', more: 'Learn more',
      },
      sections: {
        testimonialsKicker: 'Reviews', testimonialsTitle: 'What clients say',
        faqKicker: 'FAQ', faqTitle: 'Frequently asked',
        journalKicker: 'Journal', journalTitle: 'Thoughts & insights', allPosts: 'All articles',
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
      nav: { home: 'Главная', about: 'О нас', services: 'Услуги', projects: 'Проекты', team: 'Команда', journal: 'Журнал', estimate: 'Калькулятор', contacts: 'Контакты' },
      footer: {
        company: 'Компания',
        services: 'Услуги',
        contacts: 'Контакты',
        aboutUs: 'О нас',
        projects: 'Проекты',
        ourTeam: 'Команда',
        journal: 'Журнал',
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
      },
      form: {
        name: 'Имя', phone: 'Телефон', type: 'Тип проекта', message: 'Сообщение',
        choose: 'Выберите направление', namePh: 'Ваше имя', msgPh: 'Коротко о задаче…',
        note: 'Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности.',
        success: 'Спасибо!', successText: 'Заявка отправлена. Мы свяжемся с вами в ближайшее время.',
        sending: 'Отправляем…', error: 'Что-то пошло не так. Попробуйте ещё раз или позвоните нам.',
        errName: 'Укажите имя', errPhone: 'Укажите корректный телефон',
        t1: 'Частная недвижимость', t2: 'Коммерческий объект', t3: 'Дизайн интерьера', t4: 'Другое',
      },
      cookie: {
        text: 'Мы используем cookie для аналитики.',
        accept: 'Принять', decline: 'Отклонить', more: 'Подробнее',
      },
      sections: {
        testimonialsKicker: 'Отзывы', testimonialsTitle: 'Что говорят клиенты',
        faqKicker: 'FAQ', faqTitle: 'Частые вопросы',
        journalKicker: 'Журнал', journalTitle: 'Мысли и инсайты', allPosts: 'Все статьи',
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
}

const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('lang') : null

i18n.use(initReactI18next).init({
  resources,
  lng: saved || 'uk',
  fallbackLng: 'uk',
  interpolation: { escapeValue: false },
})

if (typeof document !== 'undefined') document.documentElement.lang = i18n.language
i18n.on('languageChanged', (lng) => {
  if (typeof document !== 'undefined') document.documentElement.lang = lng
  if (typeof localStorage !== 'undefined') localStorage.setItem('lang', lng)
})

export default i18n

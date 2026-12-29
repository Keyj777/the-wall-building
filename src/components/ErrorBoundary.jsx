import { Component } from 'react'

const COPY = {
  uk: {
    title: 'Щось пішло не так',
    text: 'Сталася помилка під час відображення сторінки.',
    cta: 'На головну',
  },
  ru: {
    title: 'Что-то пошло не так',
    text: 'Произошла ошибка при отображении страницы.',
    cta: 'На главную',
  },
  en: {
    title: 'Something went wrong',
    text: 'An unexpected error occurred while rendering this page.',
    cta: 'Back home',
  },
  ar: {
    title: 'حدث خطأ غير متوقع',
    text: 'تعذر عرض هذه الصفحة بشكل صحيح في الوقت الحالي.',
    cta: 'العودة إلى الرئيسية',
  },
  de: {
    title: 'Etwas ist schiefgelaufen',
    text: 'Beim Anzeigen dieser Seite ist ein unerwarteter Fehler aufgetreten.',
    cta: 'Zur Startseite',
  },
  fr: {
    title: 'Une erreur est survenue',
    text: 'Une erreur inattendue s’est produite lors de l’affichage de cette page.',
    cta: 'Retour à l’accueil',
  },
  nl: {
    title: 'Er is iets misgegaan',
    text: 'Er is een onverwachte fout opgetreden bij het laden van deze pagina.',
    cta: 'Terug naar home',
  },
  zh: {
    title: '页面加载出现异常',
    text: '渲染此页面时发生意外错误，请返回首页重试。',
    cta: '返回首页',
  },
  tr: {
    title: 'Bir hata oluştu',
    text: 'Bu sayfa görüntülenirken beklenmeyen bir hata meydana geldi.',
    cta: 'Ana sayfaya dön',
  },
}

function resolveLangAndHomeHref() {
  const base = import.meta.env.BASE_URL || '/'
  if (typeof window === 'undefined') return { lang: 'en', href: base }
  const match = window.location.pathname.match(/^\/(ua|ru|en|ar|de|fr|nl|zh|tr)(?:\/|$)/i)
  if (match) {
    const prefix = match[1].toLowerCase()
    const lang = prefix === 'ua' ? 'uk' : prefix
    return {
      lang,
      href: prefix === 'en' ? base : `${base.replace(/\/$/, '')}/${prefix}/`,
    }
  }
  const rawDocLang = (document.documentElement?.lang || 'en').toLowerCase()
  const docLang = rawDocLang.startsWith('zh') ? 'zh' : rawDocLang.split('-')[0]
  const lang = COPY[docLang] ? docLang : 'en'
  return { lang, href: base }
}

// Catches render errors in the routed tree so one broken page can't blank the app.
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  componentDidCatch(error, info) {
    if (import.meta.env.DEV) console.error('ErrorBoundary:', error, info)
  }
  render() {
    if (this.state.hasError) {
      const { lang, href } = resolveLangAndHomeHref()
      const t = COPY[lang] || COPY.en
      return (
        <section className="notfound" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          <div className="container notfound__inner">
            <span className="notfound__code" dir="ltr">!</span>
            <h1 className="notfound__title">{t.title}</h1>
            <p className="notfound__text">{t.text}</p>
            <a className="btn btn--accent btn--lg" href={href}>{t.cta}</a>
          </div>
        </section>
      )
    }
    return this.props.children
  }
}

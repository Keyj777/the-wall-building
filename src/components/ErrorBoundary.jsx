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
}

function resolveLangAndHomeHref() {
  const base = import.meta.env.BASE_URL || '/'
  if (typeof window === 'undefined') return { lang: 'en', href: base }
  const match = window.location.pathname.match(/^\/(ua|ru|en|ar)(?:\/|$)/i)
  if (match) {
    const prefix = match[1].toLowerCase()
    const lang = prefix === 'ua' ? 'uk' : prefix
    return {
      lang,
      href: prefix === 'en' ? base : `${base.replace(/\/$/, '')}/${prefix}/`,
    }
  }
  const docLang = (document.documentElement?.lang || 'en').toLowerCase()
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

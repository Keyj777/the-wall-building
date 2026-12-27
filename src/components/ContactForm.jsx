import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { trackEvent } from '../lib/analytics'
import { normalizeI18nLang } from '../lib/locale'

// Configure a real endpoint via VITE_FORM_ENDPOINT (e.g. a Formspree URL,
// Telegram bot relay, or your own API). Without it, the form simulates a
// successful submit (demo) so the UI can still be reviewed.
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT

// Normalizes Arabic-Indic (٠١٢٣٤٥٦٧٨٩) and Eastern Arabic digits to ASCII for phone validation.
function toAsciiDigits(str = '') {
  return String(str)
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
}

export default function ContactForm({ contextLabel = '', defaultType = '', messagePlaceholder = '' } = {}) {
  const { t, i18n } = useTranslation()
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [errors, setErrors] = useState({})

  const activeLang = normalizeI18nLang(i18n.language)

  const validate = (data) => {
    const e = {}
    if (!data.name || data.name.trim().length < 2) e.name = t('form.errName')
    const digits = toAsciiDigits(data.phone || '').replace(/\D/g, '')
    if (!digits || digits.length < 9) e.phone = t('form.errPhone')
    return e
  }

  const onSubmit = async (ev) => {
    ev.preventDefault()
    const form = ev.currentTarget
    const raw = Object.fromEntries(new FormData(form))
    const data = {
      ...raw,
      lang: activeLang,
      message: contextLabel
        ? raw.message
          ? `[${contextLabel}] ${raw.message}`
          : `[${contextLabel}]`
        : raw.message,
    }

    // Honeypot: bots fill hidden fields; humans don't.
    if (data.company) return setStatus('sent')

    const errs = validate(data)
    setErrors(errs)
    if (Object.keys(errs).length) return

    setStatus('sending')
    try {
      if (ENDPOINT) {
        const res = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { Accept: 'application/json', 'Content-Type': 'application/json; charset=utf-8' },
          body: JSON.stringify(data),
        })
        if (!res.ok) throw new Error('Bad response')
      } else {
        await new Promise((r) => setTimeout(r, 700)) // demo delay
      }
      setStatus('sent')
      trackEvent('lead_submit', { type: data.type || 'unknown', lang: activeLang }, 'Lead')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="contact-form__success">
        <span className="contact-form__success-mark" aria-hidden="true">✓</span>
        <h3 className="contact-form__success-title">{t('form.success')}</h3>
        <p className="contact-form__success-text">{t('form.successText')}</p>
      </div>
    )
  }

  return (
    <form className="contact-form form" onSubmit={onSubmit} noValidate>
      {/* Honeypot — visually hidden, off-screen, not announced */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="form__honeypot" aria-hidden="true" />
      <input type="hidden" name="lang" value={activeLang} />

      <div className="form__row">
        <label className="form__field">
          <span className="form__label">{t('form.name')}</span>
          <input className={`form__input${errors.name ? ' form__input--error' : ''}`} type="text" name="name" placeholder={t('form.namePh')} />
          {errors.name && <span className="form__err">{errors.name}</span>}
        </label>
        <label className="form__field">
          <span className="form__label">{t('form.phone')}</span>
          <input className={`form__input${errors.phone ? ' form__input--error' : ''}`} type="tel" name="phone" dir="ltr" placeholder="+971…" />
          {errors.phone && <span className="form__err">{errors.phone}</span>}
        </label>
      </div>
      <label className="form__field">
        <span className="form__label">{t('form.type')}</span>
        <select className="form__input form__input--select" name="type" defaultValue={defaultType}>
          <option value="" disabled>{t('form.choose')}</option>
          <option>{t('form.t1')}</option>
          <option>{t('form.t2')}</option>
          <option>{t('form.t3')}</option>
          <option>{t('form.t5')}</option>
          <option>{t('form.t4')}</option>
        </select>
      </label>
      <label className="form__field">
        <span className="form__label">{t('form.message')}</span>
        <textarea className="form__input form__input--area" name="message" rows="4" placeholder={messagePlaceholder || t('form.msgPh')} />
      </label>

      {status === 'error' && <p className="form__alert" role="alert">{t('form.error')}</p>}

      <button className="btn btn--accent btn--block" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? t('form.sending') : t('cta.submit')}
      </button>
      <p className="form__note">{t('form.note')}</p>
    </form>
  )
}

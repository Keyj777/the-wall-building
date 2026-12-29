import { useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import useLocale from '../hooks/useLocale'
import { trackLeadSubmission, trackSpecificationUpload } from '../lib/analytics'
import { procurementCategories } from '../data/procurementCategories'
import { manufacturerNames } from '../data/manufacturerNames'

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || '/api/telegram'
const ALLOWED_EXTS = ['pdf', 'xls', 'xlsx', 'doc', 'docx', 'jpg', 'jpeg', 'png', 'webp']
const MAX_FILES = 5
const MAX_FILE_BYTES = 10 * 1024 * 1024

const PHONE_CODES = [
  { code: '+971', label: 'UAE (+971)' },
  { code: '+380', label: 'UA (+380)' },
  { code: '+44', label: 'UK (+44)' },
  { code: '+41', label: 'CH (+41)' },
  { code: '+34', label: 'ES (+34)' },
  { code: '+49', label: 'DE (+49)' },
  { code: '+39', label: 'IT (+39)' },
  { code: '+33', label: 'FR (+33)' },
  { code: '+31', label: 'NL (+31)' },
  { code: '+90', label: 'TR (+90)' },
  { code: '+86', label: 'CN (+86)' },
  { code: '+48', label: 'PL (+48)' },
  { code: '+420', label: 'CZ (+420)' },
  { code: '+1', label: 'US (+1)' },
  { code: '+7', label: 'RU/KZ (+7)' },
]

function toAsciiDigits(str = '') {
  return String(str)
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
}

function formatBytes(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

export default function SpecificationForm({
  sourceLabel = 'Procurement Catalog',
  defaultCategorySlug = '',
  defaultManufacturer = '',
  onSuccess,
}) {
  const { urlLang, lang, loc, tx } = useLocale()
  const { t } = useTranslation()
  const labels = tx('specForm') || {}
  const categories = useMemo(() => loc(procurementCategories), [loc])

  const defaultCatTitle = useMemo(() => {
    if (!defaultCategorySlug) return ''
    const found = categories.find((c) => c.slug === defaultCategorySlug || c.title === defaultCategorySlug)
    return found ? found.title : defaultCategorySlug
  }, [categories, defaultCategorySlug])

  const [name, setName] = useState('')
  const [phoneCode, setPhoneCode] = useState('+971')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [email, setEmail] = useState('')
  const [location, setLocation] = useState('')
  const [category, setCategory] = useState(defaultCatTitle)
  const [manufacturer, setManufacturer] = useState(defaultManufacturer)
  const [comment, setComment] = useState('')
  const [files, setFiles] = useState([])
  const [dragActive, setDragActive] = useState(false)
  const [errors, setErrors] = useState({})
  const [fileError, setFileError] = useState('')
  const [serverError, setServerError] = useState('')
  const [status, setStatus] = useState('idle') // idle | sending | sent

  const fileInputRef = useRef(null)
  const listId = useMemo(() => `spec-mfr-list-${Math.random().toString(36).slice(2, 7)}`, [])

  const appendFiles = (incomingList) => {
    setFileError('')
    const next = [...files]
    const addedExts = []
    for (const file of Array.from(incomingList || [])) {
      const ext = file.name.split('.').pop()?.toLowerCase() || ''
      if (!ALLOWED_EXTS.includes(ext)) {
        setFileError(`${labels.errFileType} ${file.name}`)
        continue
      }
      if (file.size > MAX_FILE_BYTES) {
        setFileError(`${labels.errFileSize} ${file.name}`)
        continue
      }
      if (next.length >= MAX_FILES) {
        setFileError(labels.errFileMax)
        break
      }
      const dup = next.some((f) => f.name === file.name && f.size === file.size)
      if (!dup) {
        next.push(file)
        addedExts.push(ext)
      }
    }
    setFiles(next)
    if (addedExts.length > 0) {
      trackSpecificationUpload({
        files_added: addedExts.length,
        total_files: next.length,
        file_types: Array.from(new Set(addedExts)).join(','),
        category: category || 'general',
        manufacturer: manufacturer || 'unspecified',
        lead_source: sourceLabel || 'specification_form',
        lang: urlLang,
      })
    }
  }

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
    setFileError('')
  }

  const handleSubmit = async (ev) => {
    ev.preventDefault()
    if (status === 'sending') return

    const formEl = ev.currentTarget
    const hp = formEl.elements.company?.value
    if (hp) {
      setStatus('sent')
      return
    }

    const nextErr = {}
    if (!name.trim() || name.trim().length < 2) nextErr.name = labels.errName
    const digits = toAsciiDigits(`${phoneCode}${phoneNumber}`).replace(/\D/g, '')
    if (!digits || digits.length < 9) nextErr.phone = labels.errPhone
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErr.email = labels.errEmail

    setErrors(nextErr)
    if (Object.keys(nextErr).length > 0) return

    setStatus('sending')
    setServerError('')

    try {
      const fd = new FormData()
      fd.append('source', sourceLabel)
      fd.append('pageUrl', typeof window !== 'undefined' ? window.location.href : '')
      fd.append('lang', urlLang.toUpperCase())
      fd.append('category', category || labels.anyCategory)
      fd.append('manufacturer', manufacturer.trim())
      fd.append('name', name.trim())
      fd.append('phone', `${phoneCode} ${phoneNumber.trim()}`.trim())
      fd.append('email', email.trim())
      fd.append('location', location.trim())
      fd.append('comment', comment.trim())
      for (const file of files) {
        fd.append('files', file, file.name)
      }

      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: fd,
      })
      const payload = await res.json().catch(() => ({}))
      if (!res.ok || payload?.error || payload?.success === false) {
        throw new Error(payload.error || labels.errServer)
      }

      setStatus('sent')
      trackLeadSubmission({
        formId: 'specification_form',
        category: category || 'general',
        manufacturer: manufacturer || 'unspecified',
        filesCount: files.length,
        leadSource: sourceLabel || 'specification_form',
        isB2B: /\b(b2b|partner|commercial|developer|architect)\b/i.test(`${sourceLabel} ${comment}`),
        isProcurement: true,
        confirmed: true,
        lang: urlLang,
      })
      onSuccess?.()
    } catch (err) {
      setStatus('idle')
      setServerError(err.message || labels.errServer)
    }
  }

  if (status === 'sent') {
    return (
      <div className="spec-form__success" role="status">
        <span className="contact-form__success-mark" aria-hidden="true">✓</span>
        <h3 className="contact-form__success-title">{labels.successTitle}</h3>
        <p className="contact-form__success-text">{labels.successText}</p>
        <button
          type="button"
          className="btn btn--outline spec-form__again"
          onClick={() => {
            setStatus('idle')
            setFiles([])
            setComment('')
          }}
        >
          {labels.sendAnother}
        </button>
      </div>
    )
  }

  return (
    <form className="spec-form form" onSubmit={handleSubmit} noValidate>
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        className="form__honeypot"
        aria-hidden="true"
        aria-label="Leave blank"
      />

      <div className="form__row">
        <label className="form__field">
          <span className="form__label">{labels.name}</span>
          <input
            className={`form__input${errors.name ? ' form__input--error' : ''}`}
            type="text"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={labels.namePh}
          />
          {errors.name && <span className="form__err">{errors.name}</span>}
        </label>

        <div className="form__field">
          <span className="form__label">{labels.phone}</span>
          <div className="spec-phone-group" dir="ltr">
            <select
              className="form__input form__input--select spec-phone-group__code"
              aria-label="Country code"
              value={phoneCode}
              onChange={(e) => setPhoneCode(e.target.value)}
            >
              {PHONE_CODES.map((c) => (
                <option key={c.code} value={c.code}>{c.label}</option>
              ))}
            </select>
            <input
              className={`form__input spec-phone-group__num${errors.phone ? ' form__input--error' : ''}`}
              type="tel"
              name="phone"
              aria-label={labels.phone}
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder={labels.phonePh}
            />
          </div>
          {errors.phone && <span className="form__err">{errors.phone}</span>}
        </div>
      </div>

      <div className="form__row">
        <label className="form__field">
          <span className="form__label">{labels.email}</span>
          <input
            className={`form__input${errors.email ? ' form__input--error' : ''}`}
            type="email"
            name="email"
            dir="ltr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={labels.emailPh}
          />
          {errors.email && <span className="form__err">{errors.email}</span>}
        </label>

        <label className="form__field">
          <span className="form__label">{labels.location}</span>
          <input
            className="form__input"
            type="text"
            name="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder={labels.locationPh}
          />
        </label>
      </div>

      <div className="form__row">
        <label className="form__field">
          <span className="form__label">{labels.category}</span>
          <select
            className="form__input form__input--select"
            name="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">{labels.anyCategory}</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.title}>
                {c.code}. {c.title}
              </option>
            ))}
          </select>
        </label>

        <label className="form__field">
          <span className="form__label">{labels.manufacturer}</span>
          <input
            className="form__input"
            type="text"
            name="manufacturer"
            list={listId}
            value={manufacturer}
            onChange={(e) => setManufacturer(e.target.value)}
            placeholder={labels.manufacturerPh}
          />
          <datalist id={listId}>
            {manufacturerNames.map((mName) => (
              <option key={mName} value={mName} />
            ))}
          </datalist>
        </label>
      </div>

      <label className="form__field">
        <span className="form__label">{labels.comment}</span>
        <textarea
          className="form__input form__input--area"
          name="comment"
          rows="3"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder={labels.commentPh}
        />
      </label>

      {/* Drag & Drop File Upload Zone */}
      <div className="form__field">
        <span className="form__label">{labels.filesLabel}</span>
        <div
          className={`spec-dropzone${dragActive ? ' spec-dropzone--active' : ''}`}
          onDragOver={(e) => { e.preventDefault(); setDragActive(true) }}
          onDragLeave={() => setDragActive(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDragActive(false)
            appendFiles(e.dataTransfer.files)
          }}
        >
          <input
            ref={fileInputRef}
            hidden
            type="file"
            multiple
            aria-label={labels.filesLabel}
            accept=".pdf,.xls,.xlsx,.doc,.docx,.jpg,.jpeg,.png,.webp"
            onChange={(e) => {
              appendFiles(e.target.files)
              e.target.value = ''
            }}
          />
          <div className="spec-dropzone__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none">
              <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M14 3v5h5M12 17v-5m0 0-2.5 2.5M12 12l2.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <p className="spec-dropzone__title">{labels.dropTitle}</p>
          <p className="spec-dropzone__sub">{labels.dropSub}</p>
          <button
            type="button"
            className="btn btn--outline spec-dropzone__btn"
            onClick={() => fileInputRef.current?.click()}
          >
            {labels.pickFiles}
          </button>
        </div>

        {fileError && <p className="form__err" role="alert">{fileError}</p>}

        {files.length > 0 && (
          <ul className="spec-file-list">
            {files.map((file, idx) => (
              <li className="spec-file-item" key={`${file.name}-${file.size}`}>
                <div className="spec-file-item__meta">
                  <span className="spec-file-item__name" dir="ltr">{file.name}</span>
                  <span className="spec-file-item__size" dir="ltr">{formatBytes(file.size)}</span>
                </div>
                <button
                  type="button"
                  className="spec-file-item__remove"
                  aria-label={`${labels.removeFile} ${file.name}`}
                  onClick={() => removeFile(idx)}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {serverError && <p className="form__alert" role="alert">{serverError}</p>}

      <button className="btn btn--accent btn--block" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? labels.sending : labels.submit}
      </button>
      <p className="form__note">{t('form.note')}</p>
    </form>
  )
}

import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import useLocale from '../hooks/useLocale'
import useFocusTrap from '../hooks/useFocusTrap'
import SpecificationForm from './SpecificationForm'

export default function SpecificationModal({
  open,
  onClose,
  defaultCategorySlug = '',
  defaultManufacturer = '',
  sourceLabel = 'Procurement Catalog',
}) {
  const { t } = useTranslation()
  const { loc } = useLocale()
  const dialogRef = useRef(null)
  useFocusTrap(dialogRef, open)

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="spec-modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        className="spec-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="spec-modal-title"
      >
        <div className="spec-modal__head">
          <div>
            <span className="section-head__kicker">
              {loc({
                uk: 'Запит комплектації',
                en: 'Procurement specification',
                ru: 'Коммерческий запрос',
                ar: 'طلب عرض أسعار ومواصفات',
              })}
            </span>
            <h2 id="spec-modal-title" className="spec-modal__title">
              {loc({
                uk: 'Надіслати специфікацію або запит',
                en: 'Send a specification or request a quote',
                ru: 'Отправить спецификацию или запросить расчёт',
                ar: 'إرسال جدول المواصفات أو طلب تسعير',
              })}
            </h2>
          </div>
          <button
            type="button"
            className="spec-modal__close"
            aria-label={t('labels.close')}
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="spec-modal__body">
          <SpecificationForm
            key={`${defaultCategorySlug}::${defaultManufacturer}`}
            defaultCategorySlug={defaultCategorySlug}
            defaultManufacturer={defaultManufacturer}
            sourceLabel={sourceLabel}
          />
        </div>
      </div>
    </div>
  )
}

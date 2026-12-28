import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import SectionHead from './SectionHead'
import CountryFlag from './CountryFlag'
import useLocale from '../hooks/useLocale'
import { faq } from '../data/faq'
import { getWhatsappUrl } from '../data/site'
import { trackContactClick } from '../lib/analytics'

const INITIAL_VISIBLE_COUNT = 6

function renderSegments(parts, lp) {
  return parts.map((part, idx) => {
    if (typeof part === 'string') return part
    if (part.to) {
      return (
        <Link className="faq__link" key={`${part.to}-${idx}`} to={lp(part.to)}>
          {part.text}
        </Link>
      )
    }
    const isWa = /wa\.me/i.test(part.href || '')
    return (
      <a
        className="faq__link"
        key={`${part.href}-${idx}`}
        href={part.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={isWa ? () => trackContactClick('whatsapp', 'faq_answer') : undefined}
      >
        {part.text}
      </a>
    )
  })
}

export default function FAQ({ items: customItems, kicker, title, altBg = false } = {}) {
  const { t } = useTranslation()
  const { lang, loc, lp } = useLocale()
  const [open, setOpen] = useState(0)
  const [showAll, setShowAll] = useState(false)

  const items = customItems || faq
  const hasCollapsibleExtra = !customItems && items.length > INITIAL_VISIBLE_COUNT
  const whatsappHref = getWhatsappUrl(lang)

  const primaryItems = hasCollapsibleExtra ? items.slice(0, INITIAL_VISIBLE_COUNT) : items
  const extraItems = hasCollapsibleExtra ? items.slice(INITIAL_VISIBLE_COUNT) : []

  const toggleItem = (index) => {
    setOpen((prev) => (prev === index ? -1 : index))
  }

  const toggleShowAll = () => {
    setShowAll((prev) => {
      const next = !prev
      if (!next && open >= INITIAL_VISIBLE_COUNT) {
        setOpen(-1)
      }
      return next
    })
  }

  const renderItem = (item, index) => {
    const isOpen = open === index
    const paragraphs = item.paragraphs ? (item.paragraphs[lang] || item.paragraphs.en || item.paragraphs.uk) : null
    const simpleAnswer = !paragraphs && item.a ? loc(item.a) : null
    const itemId = item.id || `custom-${index}`
    const panelId = `faq-answer-${itemId}`
    const btnId = `faq-question-${itemId}`

    return (
      <li className={`faq__item${isOpen ? ' faq__item--open' : ''}`} key={itemId}>
        <h3 className="faq__heading">
          <button
            type="button"
            id={btnId}
            className="faq__q"
            onClick={() => toggleItem(index)}
            aria-expanded={isOpen}
            aria-controls={panelId}
          >
            <span className="faq__q-text">{loc(item.q)}</span>
            <span className="faq__icon" aria-hidden="true" />
          </button>
        </h3>

        <div
          id={panelId}
          role="region"
          aria-labelledby={btnId}
          aria-hidden={!isOpen}
          className={`faq__panel${isOpen ? ' faq__panel--open' : ''}`}
        >
          <div className="faq__panel-inner">
            <div className="faq__a">
              {paragraphs &&
                paragraphs.map((parts, pIdx) => (
                  <p className="faq__p" key={pIdx}>
                    {renderSegments(parts, lp)}
                  </p>
                ))}
              {simpleAnswer && <p className="faq__p">{simpleAnswer}</p>}

              {item.geography && (
                <div className="faq__geo">
                  <p className="faq__geo-title">{loc(item.geography.heading)}</p>
                  <div className="faq__geo-grid">
                    {item.geography.countries.map((country) => (
                      <section
                        className={`faq__geo-card${country.wide ? ' faq__geo-card--wide' : ''}`}
                        key={country.code}
                        aria-label={loc(country.name)}
                      >
                        <div className="faq__geo-country">
                          <CountryFlag code={country.code} />
                          <span className="faq__geo-name">{loc(country.name)}</span>
                        </div>
                        <ul className="faq__geo-cities">
                          {country.cities.map((city) => (
                            <li className="faq__geo-city" key={city.name.en}>
                              <span className="faq__geo-city-name">{loc(city.name)}</span>
                              {city.districts && (
                                <span className="faq__geo-districts">
                                  {' — '}
                                  <bdi dir="ltr">{city.districts}</bdi>
                                </span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </section>
                    ))}
                  </div>
                  <p className="faq__geo-note">{loc(item.geography.note)}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </li>
    )
  }

  return (
    <section className={`section${altBg ? ' section--alt' : ''} faq`} id={customItems ? undefined : 'faq'}>
      <div className="container faq__wrap">
        <div className="faq__aside">
          <div className="faq__head">
            <SectionHead
              kicker={kicker || t('sections.faqKicker')}
              title={title || t('sections.faqTitle')}
            />
          </div>

          <aside className="faq__cta" aria-label={t('faq.ctaTitle')}>
            <h3 className="faq__cta-title">{t('faq.ctaTitle')}</h3>
            <p className="faq__cta-text">{t('faq.ctaText')}</p>
            <a
              className="btn btn--accent faq__cta-btn"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContactClick('whatsapp', 'faq_cta')}
            >
              <span>{t('faq.ctaBtn')}</span>
              <span className="faq__cta-arrow" aria-hidden="true">↗</span>
            </a>
          </aside>
        </div>

        <div className="faq__main">
          <ul className="faq__list">
            {primaryItems.map((item, idx) => renderItem(item, idx))}
          </ul>

          {hasCollapsibleExtra && (
            <>
              {/* Extra 6 questions remain in the DOM at initial load for SEO/crawlability while visually collapsed */}
              <div
                id="faq-extra-panel"
                className={`faq__more-panel${showAll ? ' faq__more-panel--open' : ''}`}
                aria-hidden={!showAll}
              >
                <div className="faq__more-inner">
                  <ul className="faq__list faq__list--extra">
                    {extraItems.map((item, idx) => renderItem(item, INITIAL_VISIBLE_COUNT + idx))}
                  </ul>
                </div>
              </div>

              <div className="faq__controls">
                <button
                  type="button"
                  className={`btn btn--outline faq__more${showAll ? ' faq__more--open' : ''}`}
                  onClick={toggleShowAll}
                  aria-expanded={showAll}
                  aria-controls="faq-extra-panel"
                >
                  <span>{showAll ? t('faq.collapse') : t('faq.showAll')}</span>
                  <svg
                    className="faq__more-arrow"
                    viewBox="0 0 16 16"
                    width="16"
                    height="16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3.5 6.25 8 10.75l4.5-4.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

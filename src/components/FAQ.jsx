import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import SectionHead from './SectionHead'
import CountryFlag from './CountryFlag'
import useLocale from '../hooks/useLocale'
import { faq } from '../data/faq'
import { contact } from '../data/site'

const INITIAL_VISIBLE_COUNT = 6

function renderSegments(parts) {
  return parts.map((part, idx) => {
    if (typeof part === 'string') return part
    if (part.to) {
      return (
        <Link className="faq__link" key={`${part.to}-${idx}`} to={part.to}>
          {part.text}
        </Link>
      )
    }
    return (
      <a
        className="faq__link"
        key={`${part.href}-${idx}`}
        href={part.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {part.text}
      </a>
    )
  })
}

export default function FAQ() {
  const { t, i18n } = useTranslation()
  const { loc } = useLocale()
  const [open, setOpen] = useState(0)
  const [showAll, setShowAll] = useState(false)

  const lang = i18n.language?.startsWith('en') ? 'en' : i18n.language?.startsWith('ru') ? 'ru' : 'uk'
  const whatsappHref = contact.socials.find((s) => s.label === 'WhatsApp')?.href || 'https://wa.me/971585320771'

  const primaryItems = faq.slice(0, INITIAL_VISIBLE_COUNT)
  const extraItems = faq.slice(INITIAL_VISIBLE_COUNT)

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
    const paragraphs = item.paragraphs[lang] || item.paragraphs.uk
    const panelId = `faq-answer-${item.id}`
    const btnId = `faq-question-${item.id}`

    return (
      <li className={`faq__item${isOpen ? ' faq__item--open' : ''}`} key={item.id}>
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
              {paragraphs.map((parts, pIdx) => (
                <p className="faq__p" key={pIdx}>
                  {renderSegments(parts)}
                </p>
              ))}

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
                                <span className="faq__geo-districts"> — {city.districts}</span>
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
    <section className="section faq" id="faq">
      <div className="container faq__wrap">
        <div className="faq__aside">
          <div className="faq__head">
            <SectionHead kicker={t('sections.faqKicker')} title={t('sections.faqTitle')} />
          </div>

          <aside className="faq__cta" aria-label={t('faq.ctaTitle')}>
            <h3 className="faq__cta-title">{t('faq.ctaTitle')}</h3>
            <p className="faq__cta-text">{t('faq.ctaText')}</p>
            <a
              className="btn btn--accent faq__cta-btn"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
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
        </div>
      </div>
    </section>
  )
}

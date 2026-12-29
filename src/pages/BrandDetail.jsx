import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import NotFound from './NotFound'
import PageWrap from '../components/PageWrap'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import BrandCard from '../components/BrandCard'
import Reveal from '../components/Reveal'
import Img from '../components/Img'
import BrandVisualPlate from '../components/BrandVisualPlate'
import Lightbox from '../components/Lightbox'
import FAQ from '../components/FAQ'
import SpecificationForm from '../components/SpecificationForm'
import ProjectCard from '../components/ProjectCard'
import Seo, { orgJsonLdNode } from '../components/Seo'
import useLocale from '../hooks/useLocale'
import { trackContactClick, trackQuoteRequest } from '../lib/analytics'
import { brandsCatalog } from '../data/brandsMeta'
import { getProcurementCategory } from '../data/procurementCategories'
import { getProcurementBrand, procurementBrands } from '../data/procurementBrandsIndex'
import { useBrandDetail } from '../data/brandDetailContext'
import { services } from '../data/services'
import { projects } from '../data/projects'
import { contact, getWhatsappUrl } from '../data/site'
import { SITE_URL, toHtmlLangAttr } from '../lib/locale'
import { asset } from '../lib/asset'

export default function BrandDetail() {
  const { slug } = useParams()
  const { t } = useTranslation()
  const { urlLang, lang, loc, lp } = useLocale()
  const [lb, setLb] = useState(null)

  const indexEntry = getProcurementBrand(slug)
  const { detail } = useBrandDetail(slug, lang)
  const raw = detail ? { ...(indexEntry || {}), ...detail } : indexEntry
  if (!raw) {
    return <NotFound />
  }

  const brand = loc(raw)
  const categoryEntry = getProcurementCategory(raw.category)
  const localizedCategory = categoryEntry ? loc(categoryEntry) : null
  const resolvedCategoryLabel = brand.categoryLabel || localizedCategory?.title || ''
  const complianceNote = loc(brandsCatalog.complianceNote)
  const visualDisclaimer = loc(brandsCatalog.visualDisclaimer)
  const homeUrl = `${SITE_URL}${urlLang === 'en' ? '/' : lp('/')}`
  const catalogUrl = `${SITE_URL}${lp('/brands')}`
  const pageUrl = `${SITE_URL}${lp(`/brands/${brand.slug}`)}`

  const relServiceSlugs = brand.relatedServices?.length
    ? brand.relatedServices
    : ['procurement', 'interior-design', 'turnkey-construction']
  const relatedServices = loc(
    relServiceSlugs
      .map((sSlug) => services.find((s) => s.slug === sSlug))
      .filter(Boolean),
  )

  const relProjSlugs = brand.relatedProjects?.length
    ? brand.relatedProjects
    : ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse']
  const relatedProjects = loc(
    relProjSlugs
      .map((pSlug) => projects.find((p) => p.slug === pSlug))
      .filter(Boolean),
  )

  // Curate relevant alternative & same-category houses instead of dumping all published entries
  const siblingRaw = (() => {
    const picked = []
    const seen = new Set([brand.slug])
    const addCandidate = (b) => {
      if (b && !seen.has(b.slug)) {
        seen.add(b.slug)
        picked.push(b)
      }
    }
    if (Array.isArray(raw.alternativeSlugs)) {
      for (const altSlug of raw.alternativeSlugs) addCandidate(getProcurementBrand(altSlug))
    }
    const rawCats = raw.categories || [raw.category]
    for (const candidate of procurementBrands) {
      if (picked.length >= 3) break
      if ((candidate.categories || [candidate.category]).some((c) => rawCats.includes(c))) {
        addCandidate(candidate)
      }
    }
    for (const candidate of procurementBrands) {
      if (picked.length >= 3) break
      addCandidate(candidate)
    }
    return picked.slice(0, 3)
  })()
  const siblingBrands = loc(siblingRaw)

  const waHref = getWhatsappUrl(
    lang,
    t('dyn.BrandDetail.waMsg', { brand: brand.name }),
  )

  const hasPhotoGallery = Array.isArray(brand.gallery) && brand.gallery.length > 0
  const gallerySrcs = hasPhotoGallery ? brand.gallery.map((g) => g.src) : []
  const faqItems = Array.isArray(brand.faq) ? brand.faq : []
  const heroTitleText = brand.heroTitle || (resolvedCategoryLabel ? `${brand.name} — ${resolvedCategoryLabel}` : brand.name)
  const heroDescText = brand.heroText || brand.summary || brand.tagline
  const seoTitleText = brand.seo?.title || (resolvedCategoryLabel ? `${brand.name} — ${resolvedCategoryLabel} | The Wall Building` : `${brand.name} | The Wall Building`)
  const seoDescText = brand.seo?.description || heroDescText
  const crumbs = [
    { label: t('nav.procurement'), to: '/procurement' },
    { label: t('nav.brands'), to: '/brands' },
    { label: brand.name },
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: seoTitleText,
        description: seoDescText,
        url: pageUrl,
        inLanguage: toHtmlLangAttr(lang),
        isPartOf: { '@type': 'CollectionPage', url: catalogUrl },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t('labels.crumbHome'), item: homeUrl },
          { '@type': 'ListItem', position: 2, name: t('nav.brands'), item: catalogUrl },
          { '@type': 'ListItem', position: 3, name: brand.name, item: pageUrl },
        ],
      },
      {
        '@type': 'Service',
        name: heroTitleText,
        serviceType: t('dyn.BrandDetail.subtitle', { brand: brand.name }),
        description: seoDescText,
        inLanguage: toHtmlLangAttr(lang),
        areaServed: { '@type': 'City', name: 'Dubai' },
        provider: orgJsonLdNode,
        url: pageUrl,
      },
      ...(faqItems.length > 0
        ? [
            {
              '@type': 'FAQPage',
              inLanguage: toHtmlLangAttr(lang),
              mainEntity: faqItems.map((item) => ({
                '@type': 'Question',
                name: item.q,
                acceptedAnswer: { '@type': 'Answer', text: item.a },
              })),
            },
          ]
        : []),
    ],
  }

  return (
    <PageWrap>
      <Seo
        title={seoTitleText}
        description={seoDescText}
        path={`/brands/${brand.slug}`}
        image={brand.heroImage}
        crumbs={crumbs}
        jsonLd={jsonLd}
      />

      <PageHero
        kicker={brand.origin}
        title={heroTitleText}
        text={heroDescText}
        image={brand.heroImage}
        imagePosition={brand.heroPosition}
        mobileImage={brand.heroMobileImage}
        mobileImagePosition={brand.heroMobilePosition}
        plateBrand={!brand.heroImage ? brand : null}
        crumbs={crumbs}
      />

      {/* Quick commercial funnel bar */}
      <div className="brand-cta-strip">
        <div className="container brand-cta-strip__inner">
          <div className="brand-cta-strip__actions">
            <a
              className="btn btn--accent"
              href="#brand-inquiry"
              onClick={() => trackQuoteRequest(`brand_${brand.slug}_strip`, { category: brand.category, manufacturer: brand.name })}
            >
              {loc({ _k: "jsx.BrandDetail.L203_2", en: "Request quote" })}
            </a>
            <a className="btn btn--outline" href={waHref} target="_blank" rel="noopener noreferrer" onClick={() => trackContactClick('whatsapp', `brand_${brand.slug}_strip`)}>
              {loc({ _k: "jsx.BrandDetail.L206_3", en: "WhatsApp · Dubai" })}
            </a>
          </div>
          <div className="brand-cta-strip__links">
            <Link className="link-arrow" to={lp(`/procurement/${brand.category}`)}>
              {resolvedCategoryLabel} <span aria-hidden="true">→</span>
            </Link>
            <Link className="link-arrow" to={lp('/estimate')}>
              {loc({ _k: "jsx.BrandDetail.L214_4", en: "Project calculator" })} <span aria-hidden="true">→</span>
            </Link>
            <Link className="link-arrow" to={lp('/services/procurement')}>
              {loc({ _k: "jsx.BrandDetail.L217_5", en: "Procurement service" })} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Heritage + Collections + Sticky Commercial Aside */}
      <section className="section">
        <div className="container detail">
          <div className="detail__main">
            {brand.history && (
              <Reveal>
                {resolvedCategoryLabel && <span className="section-head__kicker">{resolvedCategoryLabel}</span>}
                <h2 className="brand-section-title">{brand.history.heading}</h2>
                <p className="detail__lead brand-lead">{brand.history.lead}</p>
                <p className="brand-prose">{brand.history.body}</p>
              </Reveal>
            )}

            <h2 className="detail__subtitle">
              {loc({ _k: "jsx.BrandDetail.L237_6", en: "Signature collections & systems" })}
            </h2>

            {Array.isArray(brand.collections) && brand.collections.length > 0 && (
              <ul className="collection-grid">
                {brand.collections.map((c, i) => (
                  <Reveal as="li" className="collection-card" key={c.code} delay={(i % 2) * 0.07}>
                    <div className="collection-card__top">
                      <span className="collection-card__num" dir="ltr">{c.code}</span>
                      <span className="collection-card__focus">{c.focus}</span>
                    </div>
                    <h3 className="collection-card__title" dir="ltr">{c.name}</h3>
                    <p className="collection-card__text">{c.description}</p>
                  </Reveal>
                ))}
              </ul>
            )}
          </div>

          <aside className="detail__aside">
            <Reveal className="detail__card">
              <div className="detail__price detail__price--stack">
                <span className="detail__price-label">
                  {loc({ _k: "jsx.BrandDetail.L260_7", en: "Turnaround cycle" })}
                </span>
                <span className="detail__price-value brand-turnaround-value">
                  {brand.leadTime || loc({ _k: "jsx.BrandDetail.L263_8", en: "Project schedule in UAE" })}
                </span>
              </div>
              <p className="detail__price-note">
                {loc({ _k: "jsx.BrandDetail.L267_9", en: "Costing depends on your specific villa elevation, material finishes and sea vs. air freight selection." })}
              </p>

              <h3 className="detail__card-title">
                {loc({ _k: "jsx.BrandDetail.L276_10", en: "Scope handled turnkey" })}
              </h3>
              <ul className="detail__list">
                {(brand.dubaiProcurement?.inclusions || []).map((inc) => (
                  <li className="detail__list-item" key={inc}>
                    <span className="detail__list-mark" aria-hidden="true">✦</span>
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>

              <div className="brand-aside-actions">
                <a
                  className="btn btn--accent btn--block"
                  href="#brand-inquiry"
                  onClick={() => trackQuoteRequest(`brand_${brand.slug}_aside`, { category: brand.category, manufacturer: brand.name })}
                >
                  {loc({ _k: "jsx.BrandDetail.L293_11", en: "Book a sourcing consultation" })}
                </a>
                <a className="btn btn--outline btn--block" href={waHref} target="_blank" rel="noopener noreferrer" onClick={() => trackContactClick('whatsapp', `brand_${brand.slug}_aside`)}>
                  {loc({ _k: "jsx.BrandDetail.L296_12", en: "Chat on WhatsApp" })}
                </a>
                <Link className="btn btn--ghost btn--block" to={lp('/estimate')}>
                  {loc({ _k: "jsx.BrandDetail.L299_13", en: "Estimate villa budget" })} <span className="btn__arrow" aria-hidden="true">→</span>
                </Link>
              </div>

              <p className="brand-aside-note">{complianceNote}</p>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* Visual Gallery */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead
            kicker={loc({ _k: "jsx.BrandDetail.L313_14", en: "Architectural showcase" })}
            title={t('dyn.BrandDetail.visualPlateLabel', { brand: brand.name })}
          />
          <div className="gallery">
            {hasPhotoGallery ? (
              brand.gallery.map((item, i) => (
                <Reveal className={`gallery__item${i === 0 ? ' gallery__item--wide' : ''}`} key={item.src} delay={(i % 2) * 0.08}>
                  <button
                    type="button"
                    className="gallery__btn"
                    onClick={() => setLb(i)}
                    aria-label={`${item.caption} — ${loc({ _k: "jsx.BrandDetail.L329_16", en: "zoom image" })}`}
                  >
                    <Img
                      className="gallery__img"
                      src={item.src}
                      alt={item.alt}
                      sizes={i === 0 ? '100vw' : '(min-width:768px) 50vw, 100vw'}
                    />
                    <span className="gallery__zoom" aria-hidden="true">⤢</span>
                  </button>
                  <span className="brand-gallery-caption">{item.caption}</span>
                </Reveal>
              ))
            ) : (
              [0, 1, 2].map((i) => {
                const cap =
                  brand.showcaseCaptions?.[i] ||
                  (i === 0
                    ? `${brand.name}${resolvedCategoryLabel ? ` — ${resolvedCategoryLabel}` : ''}`
                    : i === 1
                      ? loc({ _k: "jsx.BrandDetail.L349_17", en: "Material finishes & tolerance check in Dubai" })
                      : loc({ _k: "jsx.BrandDetail.L355_18", en: "MEP alignment & turnkey installation" }))
                return (
                  <Reveal
                    className={`gallery__item${i === 0 ? ' gallery__item--wide' : ''} gallery__item--plate`}
                    key={`plate-${i}`}
                    delay={(i % 2) * 0.08}
                  >
                    <BrandVisualPlate brand={brand} variant={`panel-${i + 1}`} caption={cap} />
                  </Reveal>
                )
              })
            )}
          </div>
          <p className="brand-gallery-note">{visualDisclaimer}</p>
        </div>
      </section>

      {hasPhotoGallery && (
        <Lightbox images={gallerySrcs} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
      )}

      {/* Materials/Tech + Residential Applications */}
      {(brand.materialsAndTech || brand.applications) && (
        <section className="section">
          <div className="container brand-split">
            {brand.materialsAndTech && (
              <div className="brand-split__col">
                <Reveal>
                  <span className="section-head__kicker">
                    {loc({ _k: "jsx.BrandDetail.L389_19", en: "Engineering & finishes" })}
                  </span>
                  <h2 className="brand-section-title">{brand.materialsAndTech.heading}</h2>
                  {brand.materialsAndTech.intro && <p className="brand-prose">{brand.materialsAndTech.intro}</p>}
                </Reveal>

                <ul className="spec-list">
                  {(brand.materialsAndTech.specs || []).map((sp, i) => (
                    <Reveal as="li" className="spec-item" key={sp.label} delay={(i % 4) * 0.06}>
                      <h3 className="spec-item__title">{sp.label}</h3>
                      <p className="spec-item__text">{sp.value}</p>
                    </Reveal>
                  ))}
                </ul>
              </div>
            )}

            {brand.applications && (
              <div className="brand-split__col">
                <Reveal>
                  <span className="section-head__kicker">
                    {loc({ _k: "jsx.BrandDetail.L410_20", en: "Spatial planning" })}
                  </span>
                  <h2 className="brand-section-title">{brand.applications.heading}</h2>
                  {brand.applications.intro && <p className="brand-prose">{brand.applications.intro}</p>}
                </Reveal>

                <ul className="space-list">
                  {(brand.applications.spaces || []).map((sp, i) => (
                    <Reveal as="li" className="space-card" key={sp.title} delay={(i % 3) * 0.07}>
                      <span className="space-card__dot" aria-hidden="true">◆</span>
                      <div>
                        <h3 className="space-card__title">{sp.title}</h3>
                        <p className="space-card__text">{sp.text}</p>
                      </div>
                    </Reveal>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Turnkey Dubai Procurement Pipeline */}
      {brand.dubaiProcurement && (
        <section className="section section--alt">
          <div className="container">
            <SectionHead
              kicker={loc({ _k: "jsx.BrandDetail.L438_21", en: "Dubai procurement process" })}
              title={brand.dubaiProcurement.heading}
              lead={brand.dubaiProcurement.intro}
            />
            <ol className="steps">
              {brand.dubaiProcurement.steps.map((st, i) => (
                <Reveal as="li" className="steps__item" key={st.title} delay={(i % 4) * 0.06}>
                  <span className="steps__num" dir="ltr">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="steps__title">{st.title}</h3>
                    <p className="steps__text">{st.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Related Internal Services & Projects */}
      <section className="section">
        <div className="container">
          <SectionHead
            kicker={loc({ _k: "jsx.BrandDetail.L461_22", en: "Internal services" })}
            title={loc({ _k: "jsx.BrandDetail.L462_23", en: "Services connecting design, build & fitting" })}
          />
          <ul className="services-grid">
            {relatedServices.map((s, i) => (
              <Reveal as="li" className="service-card service-card--mini" key={s.slug} delay={i * 0.07}>
                <Link className="service-card__link" to={lp(`/services/${s.slug}`)}>
                  <div className="service-card__media">
                    <Img
                      className="service-card__img"
                      src={s.image}
                      alt={s.title}
                      sizes="(min-width:1280px) 384px, (min-width:1024px) 29vw, (min-width:768px) 44vw, calc(100vw - 42px)"
                      style={s.imagePosition ? { objectPosition: s.imagePosition } : undefined}
                    />
                    <div className="service-card__shade" />
                  </div>
                  <div className="service-card__body">
                    <h3 className="service-card__title">{s.title}</h3>
                    <p className="service-card__text">{s.excerpt}</p>
                    <span className="service-card__more">{t('cta.more')} <span className="service-card__arrow" aria-hidden="true">→</span></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>

          {relatedProjects.length > 0 && (
            <div className="brand-projects-sub">
              <SectionHead
                kicker={loc({ _k: "jsx.BrandDetail.L496_24", en: "Delivered residences" })}
                title={loc({ _k: "jsx.BrandDetail.L497_25", en: "Selected projects matching this architecture" })}
              />
              <ul className="projects-grid">
                {relatedProjects.map((p) => <ProjectCard key={p.slug} project={p} />)}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Targeted FAQ */}
      {faqItems.length > 0 && (
        <FAQ
          items={faqItems}
          altBg
          kicker={loc({ _k: "jsx.BrandDetail.L517_26", en: "Procurement FAQ" })}
          title={t('dyn.BrandDetail.faqTitle', { brand: brand.name })}
        />
      )}

      {/* Consultation & Cost Calculation Funnel */}
      <section className="section" id="brand-inquiry">
        <div className="container brand-inquiry">
          <div className="brand-inquiry__copy">
            <SectionHead
              kicker={loc({ _k: "jsx.BrandDetail.L532_28", en: "Request a consultation" })}
              title={t('dyn.BrandDetail.ctaTitle', { brand: brand.name })}
              lead={loc({ _k: "jsx.BrandDetail.L539_30", en: "Leave a note or message us on WhatsApp directly—our team prepares lead times, technical rough-in coordination and procurement budgeting." })}
            />

            <div className="brand-inquiry__links">
              <a className="btn btn--outline" href={waHref} target="_blank" rel="noopener noreferrer" onClick={() => trackContactClick('whatsapp', `brand_${brand.slug}`)}>
                <bdi dir="ltr">WhatsApp · {contact.phone}</bdi>
              </a>
              <a className="btn btn--ghost" href={`tel:${contact.phone.replace(/\s/g, '')}`} dir="ltr" onClick={() => trackContactClick('phone', `brand_${brand.slug}`)}>
                {contact.phone}
              </a>
              <Link className="btn btn--ghost" to={lp('/estimate')}>
                {loc({ _k: "jsx.BrandDetail.L555_31", en: "Estimate project" })} <span className="btn__arrow" aria-hidden="true">→</span>
              </Link>
              <Link className="btn btn--ghost" to={lp('/contacts')}>
                {t('nav.contacts')} <span className="btn__arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="brand-inquiry__form">
            <SpecificationForm
              sourceLabel={`Brand Page: ${brand.name}`}
              defaultCategorySlug={brand.category}
              defaultManufacturer={brand.name}
            />
          </div>
        </div>
      </section>

      {/* Sibling Brand Internal Linking */}
      <section className="section section--alt">
        <div className="container">
          <div className="section__top">
            <SectionHead
              kicker={loc({ _k: "jsx.BrandDetail.L578_32", en: "Explore the catalog" })}
              title={loc({ _k: "jsx.BrandDetail.L579_33", en: "More manufacturers we supply & install" })}
            />
            <Link className="link-arrow" to={lp('/brands')}>
              {loc({ _k: "jsx.BrandDetail.L587_34", en: "View full catalog" })} <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className="brands-grid brands-grid--siblings">
            {siblingBrands.slice(0, 3).map((b, i) => (
              <BrandCard
                key={b.slug}
                brand={b}
                to={`/brands/${b.slug}`}
                ctaLabel={loc({ _k: "jsx.BrandDetail.L596_35", en: "View details" })}
                delay={i * 0.06}
                variant="procurement"
              />
            ))}
          </ul>
        </div>
      </section>
    </PageWrap>
  )
}

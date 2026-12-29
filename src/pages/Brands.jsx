import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import PageWrap from '../components/PageWrap'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import BrandCard from '../components/BrandCard'
import { BrandPlateSprite } from '../components/BrandVisualPlate'
import SpecificationForm from '../components/SpecificationForm'
import Reveal from '../components/Reveal'
import Seo, { orgJsonLdNode } from '../components/Seo'
import Img from '../components/Img'
import useLocale from '../hooks/useLocale'
import { trackContactClick, trackQuoteRequest } from '../lib/analytics'
import { directoryBrands } from '../data/brandsDirIndex'
import { procurementCategories } from '../data/procurementCategories'
import { brandsCatalog } from '../data/brandsMeta'
import { services } from '../data/services'
import { contact, getWhatsappUrl } from '../data/site'
import { SITE_URL, toHtmlLangAttr } from '../lib/locale'

export default function Brands() {
  const { t } = useTranslation()
  const { urlLang, lang, loc, lp } = useLocale()
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  const [fullBrandsData, setFullBrandsData] = useState(null)

  useEffect(() => {
    if (fullBrandsData || (category === 'all' && !query.trim())) return undefined
    let active = true
    import('../data/brands').then((mod) => {
      if (active) setFullBrandsData(mod)
    })
    return () => {
      active = false
    }
  }, [category, query, fullBrandsData])

  const activeBrands = fullBrandsData ? fullBrandsData.brands : directoryBrands
  const draftSource = fullBrandsData ? fullBrandsData.draftManufacturers : []

  const catalog = loc(brandsCatalog)
  const localizedBrands = loc(activeBrands)
  const localizedDrafts = loc(draftSource)
  const availableCatSlugs = useMemo(() => {
    const s = new Set(['all'])
    for (const b of activeBrands) {
      if (b.category) s.add(b.category)
      if (Array.isArray(b.categories)) {
        for (const c of b.categories) s.add(c)
      }
    }
    return s
  }, [activeBrands])
  const categories = loc(procurementCategories).filter((c) => availableCatSlugs.has(c.id))
  const keyServices = loc(
    services.filter((s) => ['procurement', 'interior-design', 'turnkey-construction', 'furniture'].includes(s.slug)),
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return localizedBrands.filter((b) => {
      const catMatch =
        category === 'all' ||
        b.category === category ||
        (Array.isArray(b.categories) && b.categories.includes(category))
      if (!catMatch) return false
      if (!q) return true
      const aliasHit = Array.isArray(b.aliases) && b.aliases.some((a) => String(a).toLowerCase().includes(q))
      const typeHit = Array.isArray(b.productTypes) && b.productTypes.some((p) => String(p).toLowerCase().includes(q))
      return (
        b.name.toLowerCase().includes(q) ||
        aliasHit ||
        typeHit ||
        (b.country || '').toLowerCase().includes(q) ||
        (b.categoryLabel || '').toLowerCase().includes(q) ||
        (b.summary || '').toLowerCase().includes(q) ||
        (b.tagline || '').toLowerCase().includes(q) ||
        (b.cardMeta || '').toLowerCase().includes(q)
      )
    })
  }, [localizedBrands, category, query])

  const filteredDrafts = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q && category === 'all') return []
    return localizedDrafts.filter((d) => {
      const catMatch =
        category === 'all' ||
        d.category === category ||
        (Array.isArray(d.categories) && d.categories.includes(category))
      if (!catMatch) return false
      if (!q) return true
      return d.name.toLowerCase().includes(q) || (d.cardMeta || '').toLowerCase().includes(q)
    })
  }, [localizedDrafts, category, query])

  const canonicalHomeUrl = `${SITE_URL}${urlLang === 'en' ? '/' : lp('/')}`
  const canonicalUrl = `${SITE_URL}${lp('/brands')}`
  const waHref = getWhatsappUrl(lang)
  const crumbs = [{ label: t('nav.brands') }]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: catalog.seo.title,
        description: catalog.seo.description,
        url: canonicalUrl,
        inLanguage: toHtmlLangAttr(lang),
        isPartOf: { '@type': 'WebSite', name: 'The Wall Building', url: canonicalHomeUrl },
        about: orgJsonLdNode,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t('labels.crumbHome'), item: canonicalHomeUrl },
          { '@type': 'ListItem', position: 2, name: t('nav.brands'), item: canonicalUrl },
        ],
      },
      {
        '@type': 'ItemList',
        numberOfItems: localizedBrands.length,
        itemListElement: localizedBrands.map((b, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: b.name,
          url: `${SITE_URL}${lp(`/brands/${b.slug}`)}`,
        })),
      },
    ],
  }

  return (
    <PageWrap>
      <BrandPlateSprite />
      <Seo
        title={catalog.seo.title}
        description={catalog.seo.description}
        path="/brands"
        image={catalog.hero.image}
        crumbs={crumbs}
        jsonLd={jsonLd}
      />

      <PageHero
        kicker={catalog.hero.kicker}
        title={catalog.hero.title}
        text={catalog.hero.text}
        image={catalog.hero.image}
        imagePosition={catalog.hero.imagePosition}
        crumbs={crumbs}
      />

      <div className="brand-cta-strip">
        <div className="container brand-cta-strip__inner">
          <div className="brand-cta-strip__actions">
            <a
              className="btn btn--accent"
              href="#catalog-inquiry"
              onClick={() => trackQuoteRequest('brands_strip', { category })}
            >
              {loc({ _k: "jsx.Brands.L165_0", en: "Request quote" })}
            </a>
            <a className="btn btn--outline" href={waHref} target="_blank" rel="noopener noreferrer" onClick={() => trackContactClick('whatsapp', 'brands_strip')}>
              {loc({ _k: "jsx.Brands.L168_1", en: "WhatsApp · Dubai" })}
            </a>
          </div>
          <div className="brand-cta-strip__links">
            <Link className="link-arrow" to={lp('/procurement')}>
              {loc({ _k: "jsx.Brands.L173_2", en: "All 25 procurement categories" })} <span aria-hidden="true">→</span>
            </Link>
            <Link className="link-arrow" to={lp('/estimate')}>
              {loc({ _k: "jsx.Brands.L176_3", en: "Budget calculator" })} <span aria-hidden="true">→</span>
            </Link>
            <Link className="link-arrow" to={lp('/services/procurement')}>
              {loc({ _k: "jsx.Brands.L179_4", en: "Procurement service" })} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="section__top">
            <SectionHead
              kicker={t('dyn.Brands.directoryLead', { count: String(directoryBrands.length).padStart(2, '0') })}
              title={loc({ _k: "jsx.Brands.L195_6", en: "Architectural brands we source & install" })}
              lead={loc({ _k: "jsx.Brands.L196_7", en: "Select a brand below to review material tolerances, UAE procurement workflows, lead times and turnkey site installation." })}
            />
          </div>

          <div className="brands-toolbar">
            <div className="projects-bar brands-toolbar__filters" role="group" aria-label={loc({ _k: "jsx.Brands.L206_8", en: "Brand categories" })}>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`projects-bar__filter${category === cat.id ? ' projects-bar__filter--active' : ''}`}
                  onClick={() => setCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <label className="brands-toolbar__search">
              <span className="visually-hidden">{loc({ _k: "jsx.Brands.L220_9", en: "Search brand or category" })}</span>
              <input
                className="form__input brands-toolbar__input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={loc({ _k: "jsx.Brands.L226_10", en: "Search brands…" })}
              />
            </label>
          </div>

          {filtered.length > 0 ? (
            <ul className="brands-grid">
              {filtered.map((b, i) => (
                <BrandCard
                  key={b.slug}
                  brand={b}
                  to={`/brands/${b.slug}`}
                  ctaLabel={loc({ _k: "jsx.Brands.L238_11", en: "Specs & procurement" })}
                  delay={(i % 3) * 0.06}
                  useSprite
                />
              ))}
            </ul>
          ) : (
            <div className="brands-empty">
              <p>{loc({ _k: "jsx.Brands.L246_12", en: "No brands match the active filter." })}</p>
              <button
                type="button"
                className="btn btn--outline"
                onClick={() => {
                  setCategory('all')
                  setQuery('')
                }}
              >
                {loc({ _k: "jsx.Brands.L255_13", en: "Reset filters" })}
              </button>
            </div>
          )}

          {filteredDrafts.length > 0 && (
            <div className="procurement-sourcing">
              <p className="procurement-sourcing__label">
                {loc({ _k: "jsx.Brands.L263_14", en: "Additional registered houses sourced by specification:" })}
              </p>
              <ul className="procurement-sourcing__chips">
                {filteredDrafts.map((d) => (
                  <li key={d.slug}>
                    <Link className="sourcing-chip" to={lp(`/procurement/${d.category}`)}>
                      <span className="sourcing-chip__name" dir="ltr">{d.name}</span>
                      <span className="sourcing-chip__meta">{d.country}</span>
                      <span className="sourcing-chip__arrow" aria-hidden="true">↗</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="brands-compliance">{catalog.complianceNote}</p>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead
            kicker={loc({ _k: "jsx.Brands.L291_15", en: "Single-contract execution" })}
            title={loc({ _k: "jsx.Brands.L292_16", en: "How The Wall Building handles procurement & fit-out" })}
            lead={loc({ _k: "jsx.Brands.L293_17", en: "Your project team bridges architectural blueprints, MEP rough-ins, European factory ordering, UAE customs and site installation." })}
          />

          <ul className="pillars-grid">
            {catalog.pillars.map((p, i) => (
              <Reveal as="li" className="pillar-card" key={p.num} delay={(i % 4) * 0.07}>
                <span className="pillar-card__num">{p.num}</span>
                <h3 className="pillar-card__title">{p.title}</h3>
                <p className="pillar-card__text">{p.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            kicker={loc({ _k: "jsx.Brands.L316_18", en: "Integrated services" })}
            title={loc({ _k: "jsx.Brands.L317_19", en: "Capabilities supporting brand fit-outs" })}
          />

          <ul className="services-grid">
            {keyServices.slice(0, 3).map((s, i) => (
              <Reveal as="li" className="service-card service-card--mini" key={s.slug} delay={i * 0.07}>
                <Link className="service-card__link" to={lp(`/services/${s.slug}`)}>
                  <div className="service-card__media">
                    <Img className="service-card__img" src={s.image} alt={s.title} sizes="(min-width:1280px) 384px, (min-width:1024px) 29vw, (min-width:768px) 44vw, calc(100vw - 42px)" style={s.imagePosition ? { objectPosition: s.imagePosition } : undefined} />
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
        </div>
      </section>

      <section className="section section--alt" id="catalog-inquiry">
        <div className="container brand-inquiry">
          <div className="brand-inquiry__copy">
            <SectionHead
              kicker={loc({ _k: "jsx.Brands.L344_20", en: "Procurement inquiry" })}
              title={loc({ _k: "jsx.Brands.L345_21", en: "Request a tailored procurement & fit-out schedule" })}
              lead={loc({ _k: "jsx.Brands.L346_22", en: "Share your floor plan or designer schedule—we prepare an itemized timeline, MEP check and fixed installation plan within one business day." })}
            />
            <div className="brand-inquiry__links">
              <a className="btn btn--outline" href={waHref} target="_blank" rel="noopener noreferrer" onClick={() => trackContactClick('whatsapp', 'brands_inquiry')}>
                <bdi dir="ltr">WhatsApp · {contact.phone}</bdi>
              </a>
              <a className="btn btn--ghost" href={`tel:${contact.phone.replace(/\s/g, '')}`} dir="ltr" onClick={() => trackContactClick('phone', 'brands_inquiry')}>
                {contact.phone}
              </a>
              <Link className="btn btn--ghost" to={lp('/estimate')}>
                {loc({ _k: "jsx.Brands.L361_23", en: "Project calculator" })} <span className="btn__arrow" aria-hidden="true">→</span>
              </Link>
              <Link className="btn btn--ghost" to={lp('/contacts')}>
                {t('nav.contacts')} <span className="btn__arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="brand-inquiry__form">
            <SpecificationForm
              sourceLabel={`Brands Directory (${urlLang.toUpperCase()})`}
              defaultCategorySlug={category === 'all' ? '' : category}
            />
          </div>
        </div>
      </section>
    </PageWrap>
  )
}

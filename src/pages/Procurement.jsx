import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import NotFound from './NotFound'
import PageWrap from '../components/PageWrap'
import Img from '../components/Img'
import Reveal from '../components/Reveal'
import BrandCard from '../components/BrandCard'
import { BrandPlateSprite } from '../components/BrandVisualPlate'
import SpecificationModal from '../components/SpecificationModal'
import Seo, { orgJsonLdNode } from '../components/Seo'
import useLocale from '../hooks/useLocale'
import { scrollToElement } from '../hooks/useLenis'
import { trackQuoteRequest } from '../lib/analytics'
import { SITE_URL } from '../lib/locale'
import {
  getProcurementCategory,
  primaryProcurementCategories,
  procurementCategories,
  procurementMeta,
} from '../data/procurementCategories'
import {
  getProcurementByCategory,
  procurementBrands,
} from '../data/procurementBrandsIndex'

function renderLines(textOrLines) {
  if (Array.isArray(textOrLines)) {
    return textOrLines.map((line, i) => (
      <span key={line}>
        {i > 0 && (
          <>
            {' '}
            <br />
          </>
        )}
        {line}
      </span>
    ))
  }
  return textOrLines
}

export default function Procurement() {
  const { categorySlug } = useParams()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { lang, urlLang, loc, lp } = useLocale()

  const rawCategory = categorySlug ? getProcurementCategory(categorySlug) : null
  if (categorySlug && !rawCategory) {
    return <NotFound />
  }

  const meta = loc(procurementMeta)
  const allCats = loc(procurementCategories)
  const activeCategory = rawCategory ? loc(rawCategory) : null

  const [expandedCats, setExpandedCats] = useState(() =>
    Boolean(rawCategory && !rawCategory.isPrimary),
  )
  const [query, setQuery] = useState('')
  const [suggestOpen, setSuggestOpen] = useState(false)
  const [searchEngine, setSearchEngine] = useState(null)
  const [specModal, setSpecModal] = useState({
    open: false,
    categorySlug: '',
    manufacturer: '',
  })

  const ensureSearchLoaded = () => {
    if (searchEngine) return
    import('../data/brands').then((mod) => {
      setSearchEngine({
        search: mod.searchProcurementCatalog,
        byCat: mod.getManufacturersByCategory,
      })
    }).catch(() => {})
  }

  const brandsSectionRef = useRef(null)
  const searchWrapRef = useRef(null)

  // Keep expanded state synced when user arrives directly on categories 07..25 (or F5/Back/Forward).
  useEffect(() => {
    if (rawCategory && !rawCategory.isPrimary) {
      setExpandedCats(true)
    }
  }, [rawCategory])

  // Close search autocomplete dropdown when clicking outside.
  useEffect(() => {
    const onDocClick = (e) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target)) {
        setSuggestOpen(false)
      }
    }
    document.addEventListener('pointerdown', onDocClick)
    return () => document.removeEventListener('pointerdown', onDocClick)
  }, [])

  const openSpecModal = (prefillCatSlug = '', prefillBrand = '', surface = 'procurement_spec_modal') => {
    const targetCategory = prefillCatSlug || categorySlug || ''
    trackQuoteRequest(surface, {
      category: targetCategory || 'all',
      manufacturer: prefillBrand || 'unspecified',
    })
    setSpecModal({
      open: true,
      categorySlug: targetCategory,
      manufacturer: prefillBrand || '',
    })
  }

  const isSearching = query.trim().length > 0
  useEffect(() => {
    if (isSearching && !searchEngine) ensureSearchLoaded()
  }, [isSearching, searchEngine])

  const searchHits = useMemo(() => {
    if (!isSearching) return { categories: procurementCategories, published: procurementBrands, drafts: [] }
    if (searchEngine?.search) return searchEngine.search(query)
    const q = query.trim().toLowerCase()
    const matchedPub = procurementBrands.filter(
      (b) => b.name.toLowerCase().includes(q) || JSON.stringify(b.cardMeta || '').toLowerCase().includes(q),
    )
    const matchedCatSlugs = new Set(matchedPub.flatMap((b) => b.categories))
    const matchedCats = procurementCategories.filter(
      (c) => matchedCatSlugs.has(c.slug) || JSON.stringify(c.title || '').toLowerCase().includes(q),
    )
    return { categories: matchedCats, published: matchedPub, drafts: [] }
  }, [isSearching, query, searchEngine])

  const visibleCategories = useMemo(() => {
    if (isSearching) {
      const hitSlugs = new Set(searchHits.categories.map((c) => c.slug))
      return allCats.filter((c) => hitSlugs.has(c.slug))
    }
    if (expandedCats) return allCats
    const primarySlugs = new Set(primaryProcurementCategories.map((c) => c.slug))
    return allCats.filter((c) => primarySlugs.has(c.slug))
  }, [allCats, expandedCats, isSearching, searchHits.categories])

  const categoryBrandsData = useMemo(() => {
    const { published } = getProcurementByCategory(categorySlug || '')
    return {
      published: loc(published),
      drafts: [],
    }
  }, [categorySlug, loc])

  const displayedPublished = isSearching ? loc(searchHits.published) : categoryBrandsData.published
  const displayedDrafts = isSearching
    ? loc(searchHits.drafts)
    : activeCategory
      ? categoryBrandsData.drafts
      : []

  const localizedQuickSuggestions = useMemo(() => {
    if (!isSearching) return []
    const items = []
    for (const c of loc(searchHits.categories).slice(0, 4)) {
      items.push({
        type: 'category',
        id: `sug-cat-${c.slug}`,
        label: `${c.code} · ${c.title}`,
        sub: loc({ uk: 'Категорія каталогу', en: 'Catalog category', ru: 'Категория каталога', ar: 'فئة في الكتالوج' }),
        slug: c.slug,
      })
    }
    for (const b of loc(searchHits.published).slice(0, 5)) {
      items.push({
        type: 'brand',
        id: `sug-brand-${b.slug}`,
        label: b.name,
        sub: b.cardMeta || b.categoryLabel,
        slug: b.slug,
      })
    }
    for (const d of loc(searchHits.drafts).slice(0, 4)) {
      items.push({
        type: 'draft',
        id: `sug-draft-${d.slug}`,
        label: d.name,
        sub: `${d.cardMeta || d.country} · ${loc({ uk: 'Під замовлення', en: 'By request', ru: 'Под запрос', ar: 'توريد حسب الطلب' })}`,
        name: d.name,
        catSlug: d.category,
      })
    }
    return items.slice(0, 9)
  }, [isSearching, loc, searchHits])

  const handleCategoryClick = (ev, targetSlug) => {
    // Preserve modified-click open in new tab cleanly.
    if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return
    ev.preventDefault()

    const nextPath =
      targetSlug === categorySlug ? lp('/procurement') : lp(`/procurement/${targetSlug}`)
    navigate(nextPath, { preventScrollReset: true })

    if (targetSlug !== categorySlug && brandsSectionRef.current) {
      requestAnimationFrame(() => {
        const rect = brandsSectionRef.current?.getBoundingClientRect()
        if (rect && (rect.top > window.innerHeight * 0.78 || rect.top < 40)) {
          scrollToElement(brandsSectionRef.current, -96)
        }
      })
    }
  }

  const pagePath = activeCategory ? `/procurement/${activeCategory.slug}` : '/procurement'
  const canonicalHomeUrl = `${SITE_URL}${urlLang === 'en' ? '/' : lp('/')}`
  const canonicalUrl = `${SITE_URL}${lp(pagePath)}`
  const seoTitle = activeCategory ? activeCategory.seoTitle : meta.seo.title
  const seoDescription = activeCategory ? activeCategory.seoDescription : meta.seo.description
  const navLabel = t('nav.procurement')
  const crumbs = activeCategory
    ? [{ label: navLabel, to: '/procurement' }, { label: activeCategory.title }]
    : [{ label: navLabel }]

  const brandListForSchema = activeCategory ? categoryBrandsData.published : loc(procurementBrands)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: seoTitle,
        description: seoDescription,
        url: canonicalUrl,
        inLanguage: lang,
        isPartOf: { '@type': 'WebSite', name: 'The Wall Building', url: canonicalHomeUrl },
        about: orgJsonLdNode,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t('labels.crumbHome'), item: canonicalHomeUrl },
          { '@type': 'ListItem', position: 2, name: navLabel, item: `${SITE_URL}${lp('/procurement')}` },
          ...(activeCategory
            ? [{ '@type': 'ListItem', position: 3, name: activeCategory.title, item: canonicalUrl }]
            : []),
        ],
      },
      ...(brandListForSchema.length > 0
        ? [
            {
              '@type': 'ItemList',
              numberOfItems: brandListForSchema.length,
              itemListElement: brandListForSchema.map((b, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: b.name,
                url: `${SITE_URL}${lp(`/brands/${b.slug}`)}`,
              })),
            },
          ]
        : []),
    ],
  }

  const heroTitle = activeCategory
    ? activeCategory.title
    : renderLines(meta.hero.titleLines)
  const heroKicker = activeCategory
    ? `${activeCategory.code} · ${meta.hero.kicker}`
    : meta.hero.kicker
  const heroSubtitle = activeCategory ? activeCategory.intro : meta.hero.subtitle
  const heroImg = activeCategory ? activeCategory.image : meta.hero.image
  const heroPos = activeCategory ? activeCategory.imagePosition : meta.hero.imagePosition

  // Section 02 heading respects semantic H1->H2->H3->H4 outline.
  const BrandsHeading = activeCategory ? 'h2' : 'h3'
  const brandCardHeadingTag = activeCategory ? 'h3' : 'h4'

  const noSearchMatches =
    isSearching &&
    visibleCategories.length === 0 &&
    displayedPublished.length === 0 &&
    displayedDrafts.length === 0

  return (
    <PageWrap>
      <BrandPlateSprite />
      <Seo
        title={seoTitle}
        description={seoDescription}
        path={pagePath}
        image={heroImg}
        crumbs={crumbs}
        jsonLd={jsonLd}
      />

      {/* ── HERO SECTION ───────────────────────────────────────────── */}
      <section className="procurement-hero">
        <div className="procurement-hero__media" aria-hidden="true">
          <Img
            className="procurement-hero__img"
            src={heroImg}
            alt={activeCategory ? activeCategory.title : meta.hero.alt}
            sizes="100vw"
            eager
            style={heroPos ? { objectPosition: heroPos } : undefined}
          />
          <div className="procurement-hero__scrim" />
        </div>

        <div className="container procurement-hero__inner">
          <div className="procurement-hero__content">
            {activeCategory && (
              <nav className="crumbs procurement-hero__crumbs" aria-label={t('labels.breadcrumbs')}>
                <Link className="crumbs__link" to={lp('/')}>{t('labels.crumbHome')}</Link>
                <span className="crumbs__sep" aria-hidden="true">/</span>
                <Link className="crumbs__link" to={lp('/procurement')}>{navLabel}</Link>
                <span className="crumbs__sep" aria-hidden="true">/</span>
                <span className="crumbs__current">{activeCategory.title}</span>
              </nav>
            )}
            <span className="section-head__kicker procurement-hero__kicker">{heroKicker}</span>
            <h1 className="procurement-hero__title">{heroTitle}</h1>
            <p className="procurement-hero__subtitle">{heroSubtitle}</p>

            <div className="procurement-hero__actions">
              <button
                type="button"
                className="btn btn--accent procurement-hero__btn"
                onClick={() => openSpecModal(categorySlug || '', '', 'procurement_hero')}
              >
                {meta.hero.ctaPrimary}{' '}
                <span className="procurement-hero__btn-icon" aria-hidden="true">↗</span>
              </button>
              <a
                href="#procurement-brands"
                className="btn btn--translucent procurement-hero__btn"
                onClick={(e) => {
                  e.preventDefault()
                  if (brandsSectionRef.current) scrollToElement(brandsSectionRef.current, -96)
                }}
              >
                {meta.hero.ctaSecondary}{' '}
                <span className="procurement-hero__btn-icon" aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 01: PRODUCT CATALOG & SEARCH ───────────────────── */}
      <section className="procurement-catalog" id="procurement-catalog">
        <div className="container">
          <div className="procurement-catalog__head">
            <div className="procurement-catalog__titles">
              <span className="section-head__kicker">{meta.catalogSection.kicker}</span>
              <h2 className="procurement-catalog__title">{meta.catalogSection.title}</h2>
            </div>

            <div className="procurement-search" ref={searchWrapRef}>
              <label className="procurement-search__field">
                <span className="visually-hidden">{meta.catalogSection.searchPlaceholder}</span>
                <svg className="procurement-search__icon" viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
                  <circle cx="8.75" cy="8.75" r="5.75" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M13 13l4.2 4.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <input
                  type="search"
                  className="procurement-search__input"
                  value={query}
                  role="combobox"
                  aria-autocomplete="list"
                  aria-controls={suggestOpen && localizedQuickSuggestions.length > 0 ? 'procurement-suggest-list' : undefined}
                  onFocus={() => {
                    ensureSearchLoaded()
                    setSuggestOpen(true)
                  }}
                  onChange={(e) => {
                    ensureSearchLoaded()
                    setQuery(e.target.value)
                    setSuggestOpen(true)
                  }}
                  placeholder={meta.catalogSection.searchPlaceholder}
                  aria-label={meta.catalogSection.searchPlaceholder}
                  aria-expanded={suggestOpen && localizedQuickSuggestions.length > 0}
                />
                {isSearching && (
                  <button
                    type="button"
                    className="procurement-search__clear"
                    aria-label={loc({ uk: 'Очистити пошук', en: 'Clear search', ru: 'Очистить поиск', ar: 'مسح البحث' })}
                    onClick={() => {
                      setQuery('')
                      setSuggestOpen(false)
                    }}
                  >
                    ×
                  </button>
                )}
              </label>

              {suggestOpen && localizedQuickSuggestions.length > 0 && (
                <ul id="procurement-suggest-list" className="procurement-search__suggest" role="listbox">
                  {localizedQuickSuggestions.map((item) => (
                    <li key={item.id}>
                      {item.type === 'category' && (
                        <Link
                          className="procurement-search__opt"
                          to={lp(`/procurement/${item.slug}`)}
                          onClick={() => {
                            setSuggestOpen(false)
                            setQuery('')
                          }}
                        >
                          <span className="procurement-search__opt-name">{item.label}</span>
                          <span className="procurement-search__opt-meta">{item.sub}</span>
                        </Link>
                      )}
                      {item.type === 'brand' && (
                        <Link
                          className="procurement-search__opt"
                          to={lp(`/brands/${item.slug}`)}
                          onClick={() => setSuggestOpen(false)}
                        >
                          <span className="procurement-search__opt-name" dir="ltr">{item.label}</span>
                          <span className="procurement-search__opt-meta">{item.sub}</span>
                        </Link>
                      )}
                      {item.type === 'draft' && (
                        <button
                          type="button"
                          className="procurement-search__opt procurement-search__opt--btn"
                          onClick={() => {
                            setSuggestOpen(false)
                            navigate(lp(`/procurement/${item.catSlug}`), { preventScrollReset: true })
                            openSpecModal(item.catSlug, item.name)
                          }}
                        >
                          <span className="procurement-search__opt-name" dir="ltr">{item.label}</span>
                          <span className="procurement-search__opt-meta">{item.sub}</span>
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {visibleCategories.length > 0 ? (
            <ul className="procurement-cats">
              {visibleCategories.map((cat) => {
                const isActive = categorySlug === cat.slug
                return (
                  <li key={cat.slug} className="procurement-cats__item">
                    <Link
                      to={lp(isActive ? '/procurement' : `/procurement/${cat.slug}`)}
                      preventScrollReset
                      className={`procurement-cat${isActive ? ' procurement-cat--active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(e) => handleCategoryClick(e, cat.slug)}
                    >
                      <div className="procurement-cat__media" aria-hidden="true">
                        <Img
                          className="procurement-cat__img"
                          src={cat.image}
                          alt=""
                          sizes="(min-width:1280px) 384px, (min-width:1024px) 29vw, (min-width:640px) 44vw, calc(100vw - 42px)"
                          style={cat.imagePosition ? { objectPosition: cat.imagePosition } : undefined}
                        />
                        <div className="procurement-cat__shade" />
                      </div>
                      <span className="procurement-cat__num" dir="ltr">{cat.code}</span>
                      <div className="procurement-cat__bottom">
                        <h3 className="procurement-cat__title">{cat.title}</h3>
                        <span className="procurement-cat__arrow" aria-hidden="true">
                          <svg viewBox="0 0 20 20" width="18" height="18" fill="none">
                            <path
                              d="M4 10h11.5M11.5 5.5 16 10l-4.5 4.5"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </div>
                    </Link>
                  </li>
                )
              })}
            </ul>
          ) : (
            <div className="procurement-empty-cats">
              <p>
                {loc({
                  uk: `За запитом «${query}» категорії не знайдено.`,
                  en: `No categories matched “${query}”.`,
                  ru: `По запросу «${query}» категории не найдены.`,
                  ar: `لم يتم العثور على فئات مطابقة لعبارة «${query}».`,
                })}
              </p>
            </div>
          )}

          {!isSearching && (
            <div className="procurement-cats__expand-wrap">
              <button
                type="button"
                className="procurement-cats__toggle"
                aria-expanded={expandedCats}
                onClick={() => setExpandedCats((v) => !v)}
              >
                <span>{expandedCats ? meta.catalogSection.collapseBtn : meta.catalogSection.expandBtn}</span>
                <span className={`procurement-cats__toggle-arrow${expandedCats ? ' procurement-cats__toggle-arrow--up' : ''}`} aria-hidden="true">
                  ↓
                </span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Gold Horizontal Divider */}
      <div className="container">
        <hr className="procurement-divider" />
      </div>

      {/* ── SECTION 02: BRANDS & FACTORIES + SPEC CTA ──────────────── */}
      <section className="procurement-brands" id="procurement-brands" ref={brandsSectionRef}>
        <div className="container">
          <div className="procurement-brands__head">
            <div>
              <span className="section-head__kicker">{meta.brandsSection.kicker}</span>
              <BrandsHeading className="procurement-brands__title">
                {isSearching
                  ? loc({
                      uk: `Результати за запитом «${query}»`,
                      en: `Search results for “${query}”`,
                      ru: `Результаты поиска: «${query}»`,
                      ar: `نتائج البحث عن «${query}»`,
                    })
                  : activeCategory
                    ? activeCategory.title
                    : meta.brandsSection.defaultTitle}
              </BrandsHeading>
            </div>

            <Link className="procurement-brands__all link-arrow" to={lp('/brands')}>
              {meta.brandsSection.allBrandsLink}{' '}
              <span className="procurement-brands__all-arrow" aria-hidden="true">↗</span>
            </Link>
          </div>

          {noSearchMatches && (
            <div className="brands-empty procurement-brands__empty">
              <p>
                {loc({
                  uk: `За запитом «${query}» виробників не знайдено. Можемо знайти й привезти позицію за вашою специфікацією.`,
                  en: `No listed brands matched “${query}”. Share your exact specification and our team will source directly.`,
                  ru: `По запросу «${query}» прямых совпадений нет — отправьте артикул или файл, и мы подберём фабрику под ваш проект.`,
                  ar: `لم نعثر على نتائج مباشرة لـ «${query}» — أرسل لنا المواصفات وسنوفر البديل أو المصنّع المطلوب.`,
                })}
              </p>
              <div className="procurement-brands__empty-actions">
                <button
                  type="button"
                  className="btn btn--outline"
                  onClick={() => {
                    setQuery('')
                    setSuggestOpen(false)
                  }}
                >
                  {loc({ uk: 'Скинути пошук', en: 'Clear search', ru: 'Сбросить поиск', ar: 'إعادة ضبط البحث' })}
                </button>
                <button
                  type="button"
                  className="btn btn--accent"
                  onClick={() => openSpecModal(categorySlug || '', query)}
                >
                  {meta.hero.ctaPrimary} ↗
                </button>
              </div>
            </div>
          )}

          {displayedPublished.length > 0 && (
            <ul className="brands-grid procurement-brands__grid">
              {displayedPublished.map((b, i) => (
                <BrandCard
                  key={b.slug}
                  brand={b}
                  to={`/brands/${b.slug}`}
                  ctaLabel={meta.brandsSection.detailsLink}
                  delay={(i % 3) * 0.05}
                  variant="procurement"
                  headingTag={brandCardHeadingTag}
                  useSprite
                />
              ))}
            </ul>
          )}

          {/* Sourcing Directory for registered draft manufacturers in active category or search */}
          {displayedDrafts.length > 0 && (
            <div className="procurement-sourcing">
              {displayedPublished.length > 0 && (
                <p className="procurement-sourcing__label">
                  {loc({
                    uk: 'Інші виробники цього напряму під індивідуальне замовлення в ОАЕ:',
                    en: 'Additional European manufacturers sourced by project specification:',
                    ru: 'Дополнительные производители категории под заказ по спецификации:',
                    ar: 'مصانع إضافية نوفرها بالطلب وفق جدول المواصفات:',
                  })}
                </p>
              )}

              {displayedPublished.length === 0 ? (
                <ul className="procurement-sourcing__cards">
                  {displayedDrafts.map((d) => (
                    <li className="sourcing-card" key={d.slug}>
                      <div className="sourcing-card__top">
                        <span className="sourcing-card__badge">
                          {loc({
                            uk: 'Поставка під проєкт · ОАЕ',
                            en: 'Project sourcing · UAE',
                            ru: 'Поставка под проект · ОАЭ',
                            ar: 'توريد حسب المشروع · الإمارات',
                          })}
                        </span>
                        <span className="sourcing-card__country">{d.country}</span>
                      </div>
                      <BrandCardTitleTag tag={brandCardHeadingTag} className="sourcing-card__name" dir="ltr">
                        {d.name}
                      </BrandCardTitleTag>
                      <p className="sourcing-card__spec">{d.productTypes}</p>
                      <button
                        type="button"
                        className="sourcing-card__cta"
                        onClick={() => openSpecModal(d.category || categorySlug, d.name)}
                      >
                        {loc({
                          uk: 'Запросити пропозицію',
                          en: 'Request quote',
                          ru: 'Запросить расчёт',
                          ar: 'طلب عرض أسعار',
                        })}{' '}
                        <span aria-hidden="true">↗</span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="procurement-sourcing__chips">
                  {displayedDrafts.map((d) => (
                    <li key={d.slug}>
                      <button
                        type="button"
                        className="sourcing-chip"
                        onClick={() => openSpecModal(d.category || categorySlug, d.name)}
                      >
                        <span className="sourcing-chip__name" dir="ltr">{d.name}</span>
                        <span className="sourcing-chip__meta">{d.country}</span>
                        <span className="sourcing-chip__arrow" aria-hidden="true">↗</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* ── HORIZONTAL CTA STRIP: READY SPECIFICATION UPLOAD ───── */}
          <Reveal className="spec-cta-bar" delay={0.05}>
            <div className="spec-cta-bar__left">
              <span className="spec-cta-bar__icon" aria-hidden="true">
                <svg viewBox="0 0 28 28" width="28" height="28" fill="none">
                  <path
                    d="M16.5 3.5H8A2.5 2.5 0 0 0 5.5 6v16A2.5 2.5 0 0 0 8 24.5h12A2.5 2.5 0 0 0 22.5 22V9.5l-6-6Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path d="M16 3.5v6h6M9.5 14h9M9.5 18h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </span>
              <span className="spec-cta-bar__text">{meta.specBanner.text}</span>
            </div>
            <button
              type="button"
              className="btn btn--accent spec-cta-bar__btn"
              onClick={() => openSpecModal(categorySlug || '', '', 'procurement_spec_bar')}
            >
              {meta.specBanner.cta} <span aria-hidden="true">↗</span>
            </button>
          </Reveal>
        </div>
      </section>

      <SpecificationModal
        open={specModal.open}
        onClose={() => setSpecModal((prev) => ({ ...prev, open: false }))}
        defaultCategorySlug={specModal.categorySlug}
        defaultManufacturer={specModal.manufacturer}
        sourceLabel={
          activeCategory
            ? `Procurement: ${activeCategory.title}`
            : 'Procurement Catalog Main'
        }
      />
    </PageWrap>
  )
}

function BrandCardTitleTag({ tag = 'h4', className, dir, children }) {
  const Tag = tag
  return (
    <Tag className={className} dir={dir}>
      {children}
    </Tag>
  )
}

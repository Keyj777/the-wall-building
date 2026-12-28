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
import { SITE_URL } from '../lib/locale'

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
        inLanguage: lang,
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
              {loc({ uk: 'Запросити комплектацію', en: 'Request quote', ru: 'Запросить расчёт', ar: 'طلب عرض أسعار للتوريد' })}
            </a>
            <a className="btn btn--outline" href={waHref} target="_blank" rel="noopener noreferrer" onClick={() => trackContactClick('whatsapp', 'brands_strip')}>
              {loc({ uk: 'WhatsApp · Dubai', en: 'WhatsApp · Dubai', ru: 'WhatsApp · Dubai', ar: 'واتساب · دبي' })}
            </a>
          </div>
          <div className="brand-cta-strip__links">
            <Link className="link-arrow" to={lp('/procurement')}>
              {loc({ uk: 'Усі 25 категорій комплектації', en: 'All 25 procurement categories', ru: 'Все 25 категорий комплектации', ar: 'جميع فئات التوريد (25)' })} <span aria-hidden="true">→</span>
            </Link>
            <Link className="link-arrow" to={lp('/estimate')}>
              {loc({ uk: 'Калькулятор вартості', en: 'Budget calculator', ru: 'Калькулятор бюджета', ar: 'حاسبة الميزانية' })} <span aria-hidden="true">→</span>
            </Link>
            <Link className="link-arrow" to={lp('/services/procurement')}>
              {loc({ uk: 'Послуга комплектації', en: 'Procurement service', ru: 'Услуга комплектации', ar: 'خدمة التوريد والتأثيث' })} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="section__top">
            <SectionHead
              kicker={loc({
                uk: `Каталог фабрик · ${String(directoryBrands.length).padStart(2, '0')} виробників`,
                en: `Published directory · ${String(directoryBrands.length).padStart(2, '0')} houses`,
                ru: `Опубликованные бренды · ${String(directoryBrands.length).padStart(2, '0')} фабрик`,
                ar: `الدليل المعتمد · ${String(directoryBrands.length).padStart(2, '0')} مصانع`,
              })}
              title={loc({ uk: 'Рішення для вілл і пентхаусів у Дубаї', en: 'Architectural brands we source & install', ru: 'Производители для вилл и резиденций', ar: 'علامات معمارية نوفرها ونركبها في دبي' })}
              lead={loc({
                uk: 'Оберіть бренд, щоб переглянути інженерну специфікацію, застосування в резиденціях та схему доставки й монтажу через The Wall Building.',
                en: 'Select a brand below to review material tolerances, UAE procurement workflows, lead times and turnkey site installation.',
                ru: 'Выберите производителя, чтобы изучить коллекции, технические требования к ремонту в ОАЭ и этапы установки под ключ.',
                ar: 'اختر علامة تجارية أدناه للاطلاع على المواصفات الفنية والتطبيقات السكنية وآلية الشحن والتركيب عبر The Wall Building.',
              })}
            />
          </div>

          <div className="brands-toolbar">
            <div className="projects-bar brands-toolbar__filters" role="group" aria-label={loc({ uk: 'Категорії брендів', en: 'Brand categories', ru: 'Категории брендов', ar: 'تصنيفات العلامات التجارية' })}>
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
              <span className="visually-hidden">{loc({ uk: 'Пошук виробника або категорії', en: 'Search brand or category', ru: 'Поиск бренда или категории', ar: 'البحث عن علامة أو تصنيف' })}</span>
              <input
                className="form__input brands-toolbar__input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={loc({ uk: 'Пошук по бренду…', en: 'Search brands…', ru: 'Поиск по бренду…', ar: 'ابحث عن علامة تجارية…' })}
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
                  ctaLabel={loc({ uk: 'Специфікація і монтаж', en: 'Specs & procurement', ru: 'Спецификация и монтаж', ar: 'المواصفات والتنفيذ' })}
                  delay={(i % 3) * 0.06}
                  useSprite
                />
              ))}
            </ul>
          ) : (
            <div className="brands-empty">
              <p>{loc({ uk: 'За вашим запитом виробників не знайдено.', en: 'No brands match the active filter.', ru: 'По вашему запросу бренды не найдены.', ar: 'لم يتم العثور على علامات مطابقة لبحثكم.' })}</p>
              <button
                type="button"
                className="btn btn--outline"
                onClick={() => {
                  setCategory('all')
                  setQuery('')
                }}
              >
                {loc({ uk: 'Скинути фільтр', en: 'Reset filters', ru: 'Сбросить фильтр', ar: 'إعادة ضبط التصفية' })}
              </button>
            </div>
          )}

          {filteredDrafts.length > 0 && (
            <div className="procurement-sourcing">
              <p className="procurement-sourcing__label">
                {loc({
                  uk: 'Додаткові фабрики в базі (постачання за специфікацією):',
                  en: 'Additional registered houses sourced by specification:',
                  ru: 'Дополнительные производители из базы под заказ:',
                  ar: 'مصانع إضافية متاحة بالتوريد حسب المواصفات:',
                })}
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
            kicker={loc({ uk: 'Комплектація без розривів', en: 'Single-contract execution', ru: 'Единая ответственность', ar: 'مسؤولية عقد موحدة' })}
            title={loc({ uk: 'Як ми організуємо закупівлю та монтаж у Дубаї', en: 'How The Wall Building handles procurement & fit-out', ru: 'Как устроена комплектация через The Wall Building', ar: 'كيف ندير التوريد والتركيب في دبي' })}
            lead={loc({
              uk: 'На відміну від окремих посередників, ми самі відповідаємо за креслення, приховані закладні, логістику до ОАЕ і чистову установку на обʼєкті.',
              en: 'Your project team bridges architectural blueprints, MEP rough-ins, European factory ordering, UAE customs and site installation.',
              ru: 'В отличие от разрозненных поставщиков, мы совмещаем строительный фитаут, инженерные расчёты, логистику и сборку в одних руках.',
              ar: 'على عكس الوسطاء المنفصلين، يربط فريقنا بين المخططات الهندسية والتأسيس الميكانيكي والشراء الأوروبي والتخليص والتركيب في الموقع.',
            })}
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
            kicker={loc({ uk: 'Супутні напрями', en: 'Integrated services', ru: 'Связанные услуги', ar: 'خدمات مترابطة' })}
            title={loc({ uk: 'Послуги студії для повної реалізації', en: 'Capabilities supporting brand fit-outs', ru: 'Услуги для комплексной реализации', ar: 'خدماتنا الداعمة لتنفيذ التجهيزات الفاخرة' })}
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
              kicker={loc({ uk: 'Заявка на підбір', en: 'Procurement inquiry', ru: 'Запрос комплектации', ar: 'طلب دراسة وتوريد' })}
              title={loc({ uk: 'Розрахуємо бюджет комплектації під ваш обʼєкт', en: 'Request a tailored procurement & fit-out schedule', ru: 'Рассчитаем смету подбора и установки под ваш объект', ar: 'نعدّ ميزانية التوريد والتركيب لمشروعكم بدقة' })}
              lead={loc({
                uk: 'Надішліть планування або специфікацію — підготуємо графік поставок, перевіримо технічну сумісність з ремонтом і звʼяжемось за робочий день.',
                en: 'Share your floor plan or designer schedule—we prepare an itemized timeline, MEP check and fixed installation plan within one business day.',
                ru: 'Отправьте планировку или запрос — подготовим ориентиры по срокам поставки, техническим закладным и стоимости монтажа в Дубае.',
                ar: 'شاركونا المخطط الهندسي أو جدول التصميم لنعد لكم جدول التوريد والمطابقة الفنية وخطة التركيب خلال يوم عمل واحد.',
              })}
            />
            <div className="brand-inquiry__links">
              <a className="btn btn--outline" href={waHref} target="_blank" rel="noopener noreferrer" onClick={() => trackContactClick('whatsapp', 'brands_inquiry')}>
                <bdi dir="ltr">WhatsApp · {contact.phone}</bdi>
              </a>
              <a className="btn btn--ghost" href={`tel:${contact.phone.replace(/\s/g, '')}`} dir="ltr" onClick={() => trackContactClick('phone', 'brands_inquiry')}>
                {contact.phone}
              </a>
              <Link className="btn btn--ghost" to={lp('/estimate')}>
                {loc({ uk: 'Калькулятор ремонту', en: 'Project calculator', ru: 'Калькулятор стоимости', ar: 'حاسبة التكلفة' })} <span className="btn__arrow" aria-hidden="true">→</span>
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

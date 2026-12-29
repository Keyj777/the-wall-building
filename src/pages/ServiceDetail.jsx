import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import NotFound from './NotFound'
import PageWrap from '../components/PageWrap'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import CTA from '../components/CTA'
import FAQ from '../components/FAQ'
import Seo, { orgJsonLdNode } from '../components/Seo'
import SectionHead from '../components/SectionHead'
import ProjectCard from '../components/ProjectCard'
import BrandCard from '../components/BrandCard'
import Img from '../components/Img'
import useLocale from '../hooks/useLocale'
import { getService, services } from '../data/services'
import { projects } from '../data/projects'
import { serviceRelatedBrands } from '../data/serviceRelatedBrands'
import { buildFaqPageNode } from '../data/faq'
import { getWhatsappUrl } from '../data/site'
import { toHtmlLangAttr } from '../lib/locale'
import { trackContactClick } from '../lib/analytics'

const packages = [
  {
    name: { _k: "jsx.ServiceDetail.L24_0", en: "Basic" },
    note: { _k: "jsx.ServiceDetail.L25_1", en: "Single stage" },
    features: [
      { _k: "jsx.ServiceDetail.L27_2", en: "One type of work" },
      { _k: "jsx.ServiceDetail.L28_3", en: "Estimate and schedule" },
      { _k: "jsx.ServiceDetail.L29_4", en: "Reporting" },
    ],
  },
  {
    name: { _k: "jsx.ServiceDetail.L33_5", en: "Standard" },
    note: { _k: "jsx.ServiceDetail.L34_6", en: "Most popular" },
    popular: true,
    features: [
      { _k: "jsx.ServiceDetail.L37_7", en: "Several services" },
      { _k: "jsx.ServiceDetail.L38_8", en: "Project management" },
      { _k: "jsx.ServiceDetail.L39_9", en: "Supervision" },
      { _k: "jsx.ServiceDetail.L40_10", en: "Weekly reports" },
    ],
  },
  {
    name: { _k: "jsx.ServiceDetail.L44_11", en: "Premium" },
    note: { _k: "jsx.ServiceDetail.L45_12", en: "Turnkey" },
    features: [
      { _k: "jsx.ServiceDetail.L47_13", en: "Full cycle" },
      { _k: "jsx.ServiceDetail.L48_14", en: "Design + manufacturing" },
      { _k: "jsx.ServiceDetail.L49_15", en: "Designer supervision" },
      { _k: "jsx.ServiceDetail.L50_16", en: "5-year warranty" },
    ],
  },
]

export default function ServiceDetail() {
  const { t } = useTranslation()
  const { lang, loc, lp } = useLocale()
  const { slug } = useParams()
  const raw = getService(slug)
  if (!raw) return <NotFound />

  const service = loc(raw)
  const isProcurement = raw.slug === 'procurement'
  const relatedBrands = loc(serviceRelatedBrands[raw.slug] || [])
  const others = loc(services.filter((s) => s.slug !== slug).slice(0, 3))
  const waProcurementHref = getWhatsappUrl(
    lang,
    loc({ _k: "jsx.ServiceDetail.L68_17", en: "Hello The Wall Building! I would like to share a specification and order turnkey procurement in Dubai." }),
  )
  const crumbs = [{ label: t('nav.services'), to: '/services' }, { label: service.title }]

  return (
    <PageWrap>
      <Seo
        title={service.seoTitle || service.title}
        description={service.seoDescription || service.excerpt}
        path={`/services/${service.slug}`}
        image={service.image}
        crumbs={crumbs}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            inLanguage: toHtmlLangAttr(lang),
            name: service.title,
            description: service.seoDescription || service.excerpt,
            provider: orgJsonLdNode,
          },
          ...(Array.isArray(raw.faq) && raw.faq.length > 0
            ? [{ '@context': 'https://schema.org', ...buildFaqPageNode(lang, raw.faq) }]
            : []),
        ]}
      />
      <PageHero
        kicker={loc({ _k: "jsx.ServiceDetail.L100_18", en: "Service" })}
        title={service.title}
        text={service.excerpt}
        image={service.image}
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container detail">
          <div className="detail__main">
            <p className="detail__lead">{service.intro}</p>

            <Reveal as="h2" className="detail__subtitle" delay={0.05}>{t('labels.steps')}</Reveal>
            <ol className="steps">
              {service.process.map((p, i) => (
                <Reveal as="li" className="steps__item" key={p.step} delay={(i % 4) * 0.06}>
                  <span className="steps__num">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="steps__title">{p.step}</h3>
                    <p className="steps__text">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>

            {Array.isArray(service.scopes) && service.scopes.length > 0 && (
              <div className="detail__scopes">
                <Reveal as="h2" className="detail__subtitle" delay={0.05}>
                  {service.scopeHeading}
                </Reveal>
                <div className="detail__scope-list">
                  {service.scopes.map((item, i) => (
                    <Reveal as="article" className="detail__scope-card" key={item.title} delay={(i % 3) * 0.06}>
                      <h3 className="detail__scope-title">{item.title}</h3>
                      <p className="detail__scope-text">{item.text}</p>
                    </Reveal>
                  ))}
                </div>
              </div>
            )}

            {Array.isArray(service.crossLinks) && service.crossLinks.length > 0 && (
              <nav
                className="detail__links"
                aria-label={loc({ _k: "jsx.ServiceDetail.L144_19", en: "Related services & tools" })}
              >
                {service.crossLinks.map((linkItem) => (
                  <Link className="detail__link-pill" key={linkItem.to} to={lp(linkItem.to)}>
                    <span>{linkItem.label}</span>
                    <span className="detail__link-arrow" aria-hidden="true">→</span>
                  </Link>
                ))}
              </nav>
            )}
          </div>

          <aside className="detail__aside">
            <Reveal className="detail__card">
              {service.priceFrom && (
                <>
                  <div className="detail__price">
                    <span className="detail__price-label">{loc({ _k: "jsx.ServiceDetail.L166_20", en: "Cost" })}</span>
                    <span className="detail__price-value" dir="auto">{service.priceFrom}</span>
                  </div>
                  <p className="detail__price-note">
                    {loc({ _k: "jsx.ServiceDetail.L170_21", en: "Prices are indicative. The exact cost is agreed individually depending on the country and project." })}
                  </p>
                </>
              )}
              <h3 className="detail__card-title">{t('labels.included')}</h3>
              <ul className="detail__list">
                {service.deliverables.map((d) => (
                  <li className="detail__list-item" key={d}>
                    <span className="detail__list-mark" aria-hidden="true">✦</span>{d}
                  </li>
                ))}
              </ul>
              <Link className="btn btn--accent btn--block" to={lp('/contacts')}>{t('cta.order')}</Link>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* Packages */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead
            kicker={loc({ _k: "jsx.ServiceDetail.L197_22", en: "Packages" })}
            title={loc({ _k: "jsx.ServiceDetail.L198_23", en: "Pick a format" })}
            align="center"
          />
          <ul className="packages">
            {loc(packages).map((p, i) => (
              <Reveal as="li" className={`package${p.popular ? ' package--popular' : ''}`} key={p.name} delay={(i % 3) * 0.08}>
                {p.popular && <span className="package__badge">{loc({ _k: "jsx.ServiceDetail.L204_24", en: "Popular" })}</span>}
                <span className="package__note">{p.note}</span>
                <h3 className="package__name">{p.name}</h3>
                <ul className="package__list">
                  {p.features.map((f) => (
                    <li className="package__item" key={f}><span className="package__check" aria-hidden="true">✓</span>{f}</li>
                  ))}
                </ul>
                <Link className={`btn ${p.popular ? 'btn--accent' : 'btn--outline'} btn--block`} to={lp('/contacts')}>{loc({ _k: "jsx.ServiceDetail.L212_25", en: "Choose" })}</Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Related projects */}
      <section className="section">
        <div className="container">
          <SectionHead
            kicker={loc({ _k: "jsx.ServiceDetail.L223_26", en: "In practice" })}
            title={loc({ _k: "jsx.ServiceDetail.L224_27", en: "Projects with this service" })}
          />
          <ul className="projects-grid">
            {loc(projects).slice(0, 3).map((p) => <ProjectCard key={p.slug} project={p} />)}
          </ul>
        </div>
      </section>

      {relatedBrands.length > 0 && (
        <section className="section section--alt" id={isProcurement ? 'procurement-brands' : 'service-brands'}>
          <div className="container">
            <div className="section__top">
              <SectionHead
                kicker={t(isProcurement ? 'dyn.ServiceDetail.kickerProc' : 'dyn.ServiceDetail.kickerOther')}
                title={t(isProcurement ? 'dyn.ServiceDetail.titleProc' : 'dyn.ServiceDetail.titleOther')}
                lead={t(isProcurement ? 'dyn.ServiceDetail.leadProc' : 'dyn.ServiceDetail.leadOther')}
              />
              <Link className="link-arrow" to={lp('/procurement')}>
                {loc({ _k: "jsx.ServiceDetail.L273_31", en: "Open Procurement catalog" })}{' '}
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <ul className="brands-grid">
              {relatedBrands.slice(0, 6).map((b, i) => (
                <BrandCard
                  key={b.slug}
                  brand={b}
                  to={`/brands/${b.slug}`}
                  ctaLabel={loc({ _k: "jsx.ServiceDetail.L289_32", en: "Specs & procurement" })}
                  delay={(i % 3) * 0.06}
                  variant="procurement"
                />
              ))}
            </ul>

            <div className="service-brands__actions">
              <Link className="btn btn--accent" to={lp('/procurement')}>
                {loc({ _k: "jsx.ServiceDetail.L303_33", en: "Procurement catalog · 25 categories" })}
              </Link>
              <a
                className="btn btn--outline"
                href={waProcurementHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContactClick('whatsapp', 'service_procurement')}
              >
                {loc({ _k: "jsx.ServiceDetail.L317_34", en: "WhatsApp · Dubai Procurement" })}
              </a>
              <Link className="btn btn--ghost" to={lp('/brands')}>
                {loc({ _k: "jsx.ServiceDetail.L325_35", en: "All brands & factories" })}{' '}
                <span className="btn__arrow" aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className={`section${relatedBrands.length > 0 ? '' : ' section--alt'}`}>
        <div className="container">
          <h2 className="detail__related-title">{t('labels.otherServices')}</h2>
          <ul className="services-grid">
            {others.map((s, i) => (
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
                    <span className="service-card__more">{t('cta.more')} <span className="service-card__arrow" aria-hidden="true">→</span></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {Array.isArray(raw.faq) && raw.faq.length > 0 && (
        <FAQ
          items={raw.faq}
          kicker={loc({ _k: "jsx.ServiceDetail.L369_36", en: "Service FAQ" })}
          title={service.title}
          altBg={relatedBrands.length > 0}
        />
      )}

      <CTA />
    </PageWrap>
  )
}

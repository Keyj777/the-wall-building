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
import { trackContactClick } from '../lib/analytics'

const packages = [
  {
    name: { uk: 'Базовий', en: 'Basic', ru: 'Базовый', ar: 'الباقة الأساسية' },
    note: { uk: 'Окремий етап', en: 'Single stage', ru: 'Отдельный этап', ar: 'مرحلة محددة' },
    features: [
      { uk: 'Один напрям робіт', en: 'One type of work', ru: 'Одно направление работ', ar: 'تخصص أو مسار عمل واحد' },
      { uk: 'Кошторис і графік', en: 'Estimate and schedule', ru: 'Смета и график', ar: 'مقايسة مالية وجدول زمني' },
      { uk: 'Звітність', en: 'Reporting', ru: 'Отчётность', ar: 'تقارير تقدم دورية' },
    ],
  },
  {
    name: { uk: 'Оптимальний', en: 'Standard', ru: 'Оптимальный', ar: 'الباقة المتكاملة' },
    note: { uk: 'Найпопулярніший', en: 'Most popular', ru: 'Самый популярный', ar: 'الأكثر طلباً' },
    popular: true,
    features: [
      { uk: 'Кілька напрямів', en: 'Several services', ru: 'Несколько направлений', ar: 'دمج عدة خدمات مترابطة' },
      { uk: 'Управління проєктом', en: 'Project management', ru: 'Управление проектом', ar: 'إدارة هندسية شاملة للمشروع' },
      { uk: 'Технагляд', en: 'Supervision', ru: 'Технадзор', ar: 'إشراف فني وضبط جودة' },
      { uk: 'Щотижневі звіти', en: 'Weekly reports', ru: 'Еженедельные отчёты', ar: 'تقارير أسبوعية بالصور والفيديو' },
    ],
  },
  {
    name: { uk: 'Преміум', en: 'Premium', ru: 'Премиум', ar: 'باقة كبار الشخصيات (VIP)' },
    note: { uk: 'Під ключ', en: 'Turnkey', ru: 'Под ключ', ar: 'تسليم على المفتاح' },
    features: [
      { uk: 'Повний цикл', en: 'Full cycle', ru: 'Полный цикл', ar: 'دورة التنفيذ الكاملة من الألف إلى الياء' },
      { uk: 'Дизайн + виробництво', en: 'Design + manufacturing', ru: 'Дизайн + производство', ar: 'التصميم الداخلي وتصنيع الأثاث المخصص' },
      { uk: 'Авторський нагляд', en: 'Designer supervision', ru: 'Авторский надзор', ar: 'متابعة وإشراف المصمم بالموقع' },
      { uk: 'Гарантія 5 років', en: '5-year warranty', ru: 'Гарантия 5 лет', ar: 'ضمان تعاقدي لمدة 5 سنوات' },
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
    loc({
      uk: 'Вітаю! Хочу надіслати специфікацію та замовити комплектацію обʼєкта в Дубаї.',
      en: 'Hello The Wall Building! I would like to share a specification and order turnkey procurement in Dubai.',
      ru: 'Здравствуйте! Хочу отправить спецификацию и заказать комплектацию объекта под ключ в Дубае.',
      ar: 'مرحباً فريق The Wall Building، أرغب في إرسال جدول المواصفات وطلب توريد وتأثيث مشروعي في دبي.',
    }),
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
            inLanguage: lang,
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
        kicker={loc({ uk: 'Послуга', en: 'Service', ru: 'Услуга', ar: 'خدمة متخصصة' })}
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
                aria-label={loc({
                  uk: 'Повʼязані послуги й розділи',
                  en: 'Related services & tools',
                  ru: 'Связанные услуги и разделы',
                  ar: 'خدمات وأقسام ذات صلة',
                })}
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
                    <span className="detail__price-label">{loc({ uk: 'Вартість', en: 'Cost', ru: 'Стоимость', ar: 'التكلفة التقديرية' })}</span>
                    <span className="detail__price-value" dir="auto">{service.priceFrom}</span>
                  </div>
                  <p className="detail__price-note">
                    {loc({
                      uk: 'Ціни орієнтовні. Точну вартість погоджуємо індивідуально залежно від країни та обʼєкта.',
                      en: 'Prices are indicative. The exact cost is agreed individually depending on the country and project.',
                      ru: 'Цены ориентировочные. Точную стоимость согласуем индивидуально в зависимости от страны и объекта.',
                      ar: 'الأسعار المعروضة تقديرية؛ يتم اعتماد التكلفة النهائية بدقة وفق الدولة ومواصفات المشروع.',
                    })}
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
            kicker={loc({ uk: 'Пакети', en: 'Packages', ru: 'Пакеты', ar: 'الباقات' })}
            title={loc({ uk: 'Оберіть формат', en: 'Pick a format', ru: 'Выберите формат', ar: 'اختر صيغة التنفيذ المناسبة' })}
            align="center"
          />
          <ul className="packages">
            {loc(packages).map((p, i) => (
              <Reveal as="li" className={`package${p.popular ? ' package--popular' : ''}`} key={p.name} delay={(i % 3) * 0.08}>
                {p.popular && <span className="package__badge">{loc({ uk: 'Популярний', en: 'Popular', ru: 'Популярный', ar: 'الأكثر اختياراً' })}</span>}
                <span className="package__note">{p.note}</span>
                <h3 className="package__name">{p.name}</h3>
                <ul className="package__list">
                  {p.features.map((f) => (
                    <li className="package__item" key={f}><span className="package__check" aria-hidden="true">✓</span>{f}</li>
                  ))}
                </ul>
                <Link className={`btn ${p.popular ? 'btn--accent' : 'btn--outline'} btn--block`} to={lp('/contacts')}>{loc({ uk: 'Обрати', en: 'Choose', ru: 'Выбрать', ar: 'اختيار الباقة' })}</Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Related projects */}
      <section className="section">
        <div className="container">
          <SectionHead
            kicker={loc({ uk: 'Реалізації', en: 'In practice', ru: 'Реализации', ar: 'نماذج منفذة' })}
            title={loc({ uk: 'Проєкти з цією послугою', en: 'Projects with this service', ru: 'Проекты с этой услугой', ar: 'مشاريع اعتمدت هذه الخدمة' })}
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
                kicker={loc({
                  uk: isProcurement ? 'Напрям «Комплектація»' : 'Повʼязана комплектація',
                  en: isProcurement ? 'Procurement division' : 'Specified manufacturers',
                  ru: isProcurement ? 'Раздел «Комплектация»' : 'Производители направления',
                  ar: isProcurement ? 'قسم التوريد والتجهيز' : 'العلامات المرتبطة بالخدمة',
                })}
                title={loc({
                  uk: isProcurement
                    ? '25 категорій та перевірені виробники'
                    : 'Виробники, з якими ми працюємо в рамках цієї послуги',
                  en: isProcurement
                    ? '25 sourcing categories & architectural houses'
                    : 'Featured brands for this discipline',
                  ru: isProcurement
                    ? 'Каталог комплектации и производители в Дубае'
                    : 'Производители, интегрируемые в рамках этой услуги',
                  ar: isProcurement
                    ? 'كتالوج من 25 فئة وأبرز المصانع العالمية في دبي'
                    : 'علامات تجارية ننفذها ضمن نطاق هذه الخدمة',
                })}
                lead={loc({
                  uk: isProcurement
                    ? 'Перегляньте інтерактивний каталог із 25 категорій, знайдіть фабрики за проєктом або завантажте готову специфікацію на розрахунок.'
                    : 'Підбираємо оригінальну продукцію за вашим проєктом, узгоджуємо інженерні закладні й монтуємо на обʼєкті під єдину гарантію.',
                  en: isProcurement
                    ? 'Browse 25 structured product categories, explore verified European factories or submit a CAD/PDF/XLS specification schedule.'
                    : 'All specified collections are verified directly against construction drawings, MEP rough-ins and turnkey fit-out milestones.',
                  ru: isProcurement
                    ? 'Переходите в основной каталог направления «Комплектация»: 25 категорий, умный поиск по брендам и мгновенная отправка спецификации.'
                    : 'Все позиции согласуются с рабочими чертежами, инженерными закладными и общим графиком строительства под ключ.',
                  ar: isProcurement
                    ? 'استعرض كتالوج التوريد والتجهيز بـ 25 فئة مع بحث ذكي وإمكانية رفع جدول المواصفات مباشرة.'
                    : 'تُنسّق جميع المنتجات مباشرة مع المخططات التنفيذية ونقاط التأسيس الهندسي ضمن جدول التنفيذ الموحد.',
                })}
              />
              <Link className="link-arrow" to={lp('/procurement')}>
                {loc({
                  uk: 'Перейти до «Комплектації»',
                  en: 'Open Procurement catalog',
                  ru: 'Перейти в раздел «Комплектация»',
                  ar: 'فتح قسم التوريد والتجهيز',
                })}{' '}
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <ul className="brands-grid">
              {relatedBrands.slice(0, 6).map((b, i) => (
                <BrandCard
                  key={b.slug}
                  brand={b}
                  to={`/brands/${b.slug}`}
                  ctaLabel={loc({
                    uk: 'Специфікація і монтаж',
                    en: 'Specs & procurement',
                    ru: 'Подробнее',
                    ar: 'المواصفات والتوريد',
                  })}
                  delay={(i % 3) * 0.06}
                  variant="procurement"
                />
              ))}
            </ul>

            <div className="service-brands__actions">
              <Link className="btn btn--accent" to={lp('/procurement')}>
                {loc({
                  uk: 'Каталог комплектації · 25 категорій',
                  en: 'Procurement catalog · 25 categories',
                  ru: 'Каталог комплектации · 25 категорий',
                  ar: 'كتالوج التوريد · 25 فئة',
                })}
              </Link>
              <a
                className="btn btn--outline"
                href={waProcurementHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContactClick('whatsapp', 'service_procurement')}
              >
                {loc({
                  uk: 'WhatsApp · Комплектація в Дубаї',
                  en: 'WhatsApp · Dubai Procurement',
                  ru: 'WhatsApp · Запрос по комплектации',
                  ar: 'واتساب · قسم التوريد في دبي',
                })}
              </a>
              <Link className="btn btn--ghost" to={lp('/brands')}>
                {loc({
                  uk: 'Усі бренди та фабрики',
                  en: 'All brands & factories',
                  ru: 'Все бренды и фабрики',
                  ar: 'جميع العلامات والمصانع',
                })}{' '}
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
          kicker={loc({ uk: 'FAQ напряму', en: 'Service FAQ', ru: 'Частые вопросы', ar: 'أسئلة الخدمة' })}
          title={service.title}
          altBg={relatedBrands.length > 0}
        />
      )}

      <CTA />
    </PageWrap>
  )
}

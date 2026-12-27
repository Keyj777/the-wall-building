import { useParams, Link, Navigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import PageWrap from '../components/PageWrap'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import CTA from '../components/CTA'
import Seo, { orgJsonLdNode } from '../components/Seo'
import SectionHead from '../components/SectionHead'
import ProjectCard from '../components/ProjectCard'
import Img from '../components/Img'
import useLocale from '../hooks/useLocale'
import { getService, services } from '../data/services'
import { projects } from '../data/projects'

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
  if (!raw) return <Navigate to={lp('/services')} replace />

  const service = loc(raw)
  const others = loc(services.filter((s) => s.slug !== slug).slice(0, 3))
  const crumbs = [{ label: t('nav.services'), to: '/services' }, { label: service.title }]

  return (
    <PageWrap>
      <Seo
        title={service.title}
        description={service.excerpt}
        path={`/services/${service.slug}`}
        image={service.image}
        crumbs={crumbs}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          inLanguage: lang,
          name: service.title,
          description: service.excerpt,
          provider: orgJsonLdNode,
        }}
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
            <Reveal as="p" className="detail__lead">{service.intro}</Reveal>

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

      <section className="section section--alt">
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
                      sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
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

      <CTA />
    </PageWrap>
  )
}

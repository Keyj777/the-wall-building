import PageWrap from '../components/PageWrap'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import ServiceCard from '../components/ServiceCard'
import Stats from '../components/Stats'
import FAQ from '../components/FAQ'
import CTA from '../components/CTA'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import useLocale from '../hooks/useLocale'
import { services } from '../data/services'
import { buildFaqJsonLd } from '../data/faq'

const formats = [
  {
    n: '01',
    title: { uk: 'Окрема послуга', en: 'A single service', ru: 'Отдельная услуга', ar: 'خدمة متخصصة مستقلة' },
    text: {
      uk: 'Беремо лише потрібний етап — наприклад, технагляд чи дизайн інтерʼєру.',
      en: 'We take just the stage you need — say, supervision or interior design.',
      ru: 'Берём только нужный этап — например, технадзор или дизайн интерьера.',
      ar: 'ننفذ المرحلة التي تحتاجونها فقط، مثل الإشراف الفني المستقل أو التصميم الداخلي أو التوريد.',
    },
  },
  {
    n: '02',
    title: { uk: 'Комплекс під ключ', en: 'Full turnkey', ru: 'Комплекс под ключ', ar: 'التنفيذ الشامل على المفتاح' },
    text: {
      uk: 'Повний цикл від проєкту до ключів з одним центром відповідальності.',
      en: 'The full cycle from project to keys, with one point of responsibility.',
      ru: 'Полный цикл от проекта до ключей с одним центром ответственности.',
      ar: 'إدارة وتنفيذ المشروع كاملاً من التخطيط الهندسي حتى تسليم المفاتيح عبر مسؤولية موحدة.',
    },
  },
  {
    n: '03',
    title: { uk: 'Супровід та сервіс', en: 'Support & service', ru: 'Сопровождение и сервис', ar: 'الدعم وخدمة ما بعد التسليم' },
    text: {
      uk: 'Гарантійне обслуговування, доукомплектація та авторський нагляд.',
      en: 'Warranty service, finishing touches and designer supervision.',
      ru: 'Гарантийное обслуживание, доукомплектация и авторский надзор.',
      ar: 'الصيانة الضمانية واستكمال التأثيث والإشراف الميداني للمصمم بعد التسليم.',
    },
  },
]

export default function Services() {
  const { lang, loc } = useLocale()
  const crumbs = [{ label: loc({ uk: 'Послуги', en: 'Services', ru: 'Услуги', ar: 'الخدمات' }) }]

  return (
    <PageWrap>
      <Seo
        title={loc({
          uk: 'Послуги будівництва, дизайну й ремонту в Дубаї',
          en: 'Construction, Fit-Out & Furnishing Dubai',
          ru: 'Услуги строительства, дизайна и ремонта в Дубае',
          ar: 'خدمات البناء والتصميم الداخلي والتأثيث في دبي',
        })}
        description={loc({
          uk: 'Повний цикл послуг у Дубаї та Європі: управління проєктами PMC, будівництво й ремонт вілл під ключ, дизайн інтерʼєру, інженерія, технагляд і комплектація.',
          en: 'Full-cycle services in Dubai & Europe: construction management, turnkey villa building & renovation, interior design, MEP engineering, supervision and furnishing.',
          ru: 'Полный цикл услуг в Дубае и Европе: управление строительством, ремонт и строительство вилл под ключ, дизайн интерьера, ОВК, технадзор и комплектация.',
          ar: 'خدمات متكاملة في دبي وأوروبا: إدارة المشاريع الهندسية، بناء وتجديد الفلل على المفتاح، التصميم الداخلي، الأنظمة الهندسية، الإشراف وتوريد الأثاث.',
        })}
        path="/services"
        crumbs={crumbs}
        jsonLd={buildFaqJsonLd(lang)}
      />
      <PageHero
        kicker={loc({ uk: 'Послуги', en: 'Services', ru: 'Услуги', ar: 'خدماتنا' })}
        title={loc({
          uk: 'Повний цикл — від ідеї до ключів',
          en: 'The full cycle — from idea to keys',
          ru: 'Полный цикл — от идеи до ключей',
          ar: 'دورة متكاملة من الفكرة حتى تسليم المفاتيح',
        })}
        text={loc({
          uk: 'Сім напрямів, які можна замовити окремо або як комплекс під ключ.',
          en: 'Seven services you can order on their own or as a full turnkey package.',
          ru: 'Семь направлений, которые можно заказать отдельно или как комплекс под ключ.',
          ar: 'سبعة تخصصات مترابطة يمكنكم طلب كل منها بشكل مستقل أو كباقة تنفيذ شاملة على المفتاح.',
        })}
        image="/img/hero-build.jpg"
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container">
          <ul className="services-grid">
            {loc(services).map((s, i) => <ServiceCard key={s.slug} service={s} index={i} headingTag="h2" />)}
          </ul>
        </div>
      </section>

      {/* Formats of cooperation */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead
            kicker={loc({ uk: 'Формати співпраці', en: 'Ways to work with us', ru: 'Форматы сотрудничества', ar: 'صيغ التعاون' })}
            title={loc({ uk: 'Як з нами працювати', en: 'How to work with us', ru: 'Как с нами работать', ar: 'آليات العمل المتاحة' })}
          />
          <ul className="formats">
            {formats.map((f, i) => (
              <Reveal as="li" className="format-card" key={f.n} delay={(i % 3) * 0.08}>
                <span className="format-card__num">{f.n}</span>
                <h3 className="format-card__title">{loc(f.title)}</h3>
                <p className="format-card__text">{loc(f.text)}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Stats />
      <FAQ />
      <CTA />
    </PageWrap>
  )
}

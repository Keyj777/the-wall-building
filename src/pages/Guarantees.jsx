import { Link } from 'react-router-dom'
import PageWrap from '../components/PageWrap'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import Reveal from '../components/Reveal'
import Seo from '../components/Seo'
import CTA from '../components/CTA'
import useLocale from '../hooks/useLocale'

const guarantees = [
  {
    n: '5',
    unit: { uk: 'років', en: 'years', ru: 'лет', ar: 'سنوات' },
    title: { uk: 'Гарантія на роботи', en: 'Warranty on works', ru: 'Гарантия на работы', ar: 'ضمان شامل على الأعمال' },
    text: {
      uk: 'Несемо відповідальність за будівельні роботи протягом 5 років після здачі.',
      en: 'We stand behind our construction work for 5 years after handover.',
      ru: 'Несём ответственность за строительные работы в течение 5 лет после сдачи.',
      ar: 'نلتزم بمسؤولية الضمان الكامل على أعمال البناء والتنفيذ لمدة 5 سنوات بعد التسليم.',
    },
  },
  {
    n: '0',
    unit: { uk: 'прихованих', en: 'hidden', ru: 'скрытых', ar: 'رسوم خفية' },
    title: { uk: 'Без доплат «по факту»', en: 'No surprise charges', ru: 'Без доплат «по факту»', ar: 'ميزانية تعاقدية واضحة' },
    text: {
      uk: 'Фіксований кошторис: усі позиції узгоджені до старту робіт.',
      en: 'A fixed estimate: every line agreed before work begins.',
      ru: 'Фиксированная смета: все позиции согласованы до старта работ.',
      ar: 'تسعير تعاقدي ثابت يتم اعتماد كافة بنوده وتفاصيله قبل بدء أي عمل في الموقع.',
    },
  },
  {
    n: '7',
    unit: { uk: 'днів', en: 'days', ru: 'дней', ar: 'أيام' },
    title: { uk: 'Реакція на звернення', en: 'Response time', ru: 'Реакция на обращение', ar: 'سرعة الاستجابة للصيانة' },
    text: {
      uk: 'Гарантійні звернення обробляємо протягом тижня.',
      en: 'We handle warranty requests within a week.',
      ru: 'Гарантийные обращения обрабатываем в течение недели.',
      ar: 'نعالج كافة طلبات الصيانة والضمان الميدانية خلال مهلة أقصاها 7 أيام.',
    },
  },
  {
    n: '100',
    unit: '%',
    title: { uk: 'Офіційний договір', en: 'Formal contract', ru: 'Официальный договор', ar: 'عقد رسمي موثق' },
    text: {
      uk: 'Працюємо за договором з чіткими строками, бюджетом і відповідальністю.',
      en: 'We work under a contract with clear deadlines, budget and responsibility.',
      ru: 'Работаем по договору с чёткими сроками, бюджетом и ответственностью.',
      ar: 'تعاقد قانوني رسمي يحدد المواعيد النهائية والميزانية والالتزامات الفنية بوضوح تام.',
    },
  },
]

const certs = [
  { uk: 'ISO 9001 — менеджмент якості', en: 'ISO 9001 — quality management', ru: 'ISO 9001 — менеджмент качества', ar: 'شهادة ISO 9001 لإدارة الجودة' },
  { uk: 'DM, Trakhees та DDA — відповідність нормам ОАЕ', en: 'DM, Trakhees & DDA — Dubai code compliance', ru: 'DM, Trakhees и DDA — регламенты ОАЭ', ar: 'بلدية دبي وتراخيس وDDA — الامتثال الكامل للأكواد' },
  { uk: 'Ліцензоване будівництво й фітаут', en: 'Licensed contracting & fit-out', ru: 'Лицензированные строительные работы', ar: 'ترخيص معتمد لأعمال المقاولات والتشطيبات' },
  { uk: 'Сертифіковані матеріали й постачання', en: 'Certified materials & origin specs', ru: 'Сертифицированные материалы с заводов', ar: 'مواد إنشائية وتشطيبات معتمدة بشهادات منشأ' },
]

export default function Guarantees() {
  const { loc, lp } = useLocale()
  const crumbs = [{ label: loc({ uk: 'Гарантії', en: 'Guarantees', ru: 'Гарантии', ar: 'الضمانات' }) }]

  return (
    <PageWrap>
      <Seo
        title={loc({
          uk: 'Гарантії 5 років і фіксований кошторис',
          en: '5-Year Warranty & Dubai Code Compliance',
          ru: 'Гарантия 5 лет и смета без доплат · Дубай',
          ar: 'ضمان 5 سنوات والالتزام باشتراطات بلدية دبي',
        })}
        description={loc({
          uk: 'Офіційний договір, 5 років гарантії на роботи, фіксований кошторис без прихованих доплат і дотримання норм DM, Trakhees та DDA.',
          en: '5-year contractual warranty on Dubai villa construction & fit-out, fixed estimate with zero hidden charges, and DM/Trakhees/DDA compliance.',
          ru: 'Официальный договор, 5 лет гарантии на строительство и ремонт в Дубае, фиксированная смета без скрытых доплат и соблюдение норм DM и Trakhees.',
          ar: 'ضمان تعاقدي لمدة 5 سنوات، وميزانية ثابتة دون تكاليف خفية، والتزام هندسي تام بمعايير بلدية دبي وتراخيس وهيئة تطوير دبي.',
        })}
        path="/guarantees"
        crumbs={crumbs}
      />
      <PageHero
        kicker={loc({ uk: 'Гарантії', en: 'Guarantees', ru: 'Гарантии', ar: 'الضمانات' })}
        title={loc({ uk: 'Відповідаємо за результат', en: 'We stand behind the result', ru: 'Отвечаем за результат', ar: 'التزام تعاقدي كامل بجودة النتيجة' })}
        text={loc({
          uk: 'Прозорі умови, офіційний договір і гарантія, яку можна перевірити.',
          en: 'Clear terms, a formal contract and a warranty you can actually check.',
          ru: 'Прозрачные условия, официальный договор и гарантия, которую можно проверить.',
          ar: 'شروط واضحة وعقود رسمية وضمانات فعلية قابلة للتحقق والمتابعة.',
        })}
        image="/img/hero-house.jpg"
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container">
          <ul className="guarantee-grid">
            {guarantees.map((g, i) => (
              <Reveal as="li" className="guarantee" key={g.n} delay={(i % 4) * 0.07}>
                <div className="guarantee__num" dir="ltr">{g.n}<span className="guarantee__unit">{loc(g.unit)}</span></div>
                <h2 className="guarantee__title">{loc(g.title)}</h2>
                <p className="guarantee__text">{loc(g.text)}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead
            kicker={loc({ uk: 'Документи', en: 'Documents', ru: 'Документы', ar: 'الاعتمادات' })}
            title={loc({ uk: 'Сертифікати та ліцензії', en: 'Certificates & licences', ru: 'Сертификаты и лицензии', ar: 'الشهادات والتراخيص الهندسية' })}
            align="center"
          />
          <ul className="press">
            {certs.map((c, i) => (
              <Reveal as="li" className="press__item" key={c.uk} delay={(i % 4) * 0.06}>{loc(c)}</Reveal>
            ))}
          </ul>

          <nav
            className="detail__links detail__links--center"
            aria-label={loc({
              uk: 'Контроль якості та розрахунок бюджету',
              en: 'Quality control & budget tools',
              ru: 'Контроль качества и расчёт сметы',
              ar: 'مراقبة الجودة وحاسبة التكلفة',
            })}
          >
            <Link className="detail__link-pill" to={lp('/services/supervision')}>
              <span>{loc({ uk: 'Технічний нагляд на обʼєкті', en: 'Technical supervision & snagging', ru: 'Технический надзор на объекте', ar: 'الإشراف الهندسي وفحص الجودة' })}</span>
              <span className="detail__link-arrow" aria-hidden="true">→</span>
            </Link>
            <Link className="detail__link-pill" to={lp('/services/turnkey-construction')}>
              <span>{loc({ uk: 'Будівництво й ремонт під ключ', en: 'Turnkey villa & fit-out delivery', ru: 'Строительство и ремонт под ключ', ar: 'البناء والتجهيز على المفتاح' })}</span>
              <span className="detail__link-arrow" aria-hidden="true">→</span>
            </Link>
            <Link className="detail__link-pill" to={lp('/estimate')}>
              <span>{loc({ uk: 'Калькулятор вартості', en: 'Calculate project budget', ru: 'Калькулятор стоимости', ar: 'حاسبة التكلفة التقديرية' })}</span>
              <span className="detail__link-arrow" aria-hidden="true">→</span>
            </Link>
          </nav>
        </div>
      </section>

      <CTA />
    </PageWrap>
  )
}

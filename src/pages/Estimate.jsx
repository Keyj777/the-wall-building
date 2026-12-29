import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import PageWrap from '../components/PageWrap'
import PageHero from '../components/PageHero'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import useLocale from '../hooks/useLocale'
import { trackCalculatorComplete, trackCalculatorStart, trackQuoteRequest } from '../lib/analytics'

// Rates are in USD per m² (base, "standard" finish, turnkey scope).
const types = [
  { id: 'house', label: { uk: 'Приватний будинок', en: 'Private house', ru: 'Частный дом', ar: 'فيلا أو منزل خاص' }, rate: 680 },
  { id: 'apartment', label: { uk: 'Квартира', en: 'Apartment', ru: 'Квартира', ar: 'شقة سكنية أو بنتهاوس' }, rate: 540 },
  { id: 'commercial', label: { uk: 'Комерційний обʼєкт', en: 'Commercial', ru: 'Коммерческий объект', ar: 'مشروع تجاري أو مكتبي' }, rate: 580 },
]
const finishes = [
  { id: 'rough', label: { uk: 'Чорнове', en: 'Shell', ru: 'Черновая', ar: 'أساس وإنشائي (Shell)' }, k: 0.55 },
  { id: 'standard', label: { uk: 'Стандарт', en: 'Standard', ru: 'Стандарт', ar: 'تشطيب قياسي فاخر' }, k: 1 },
  { id: 'premium', label: { uk: 'Преміум', en: 'Premium', ru: 'Премиум', ar: 'تشطيب بريميوم مخصص' }, k: 1.55 },
]
const scopes = [
  { id: 'build', label: { uk: 'Лише будівництво', en: 'Construction only', ru: 'Только строительство', ar: 'أعمال البناء فقط' }, k: 0.85 },
  { id: 'turnkey', label: { uk: 'Під ключ', en: 'Turnkey', ru: 'Под ключ', ar: 'تسليم على المفتاح' }, k: 1 },
  { id: 'full', label: { uk: 'Під ключ + меблі', en: 'Turnkey + furniture', ru: 'Под ключ + мебель', ar: 'على المفتاح + التأثيث' }, k: 1.2 },
]

const fmt = (n) => '$' + new Intl.NumberFormat('en-US').format(Math.round(n / 500) * 500)

export default function Estimate() {
  const { loc, lp } = useLocale()
  const [type, setType] = useState(types[0].id)
  const [area, setArea] = useState(150)
  const [finish, setFinish] = useState('standard')
  const [scope, setScope] = useState('turnkey')
  const calcStartedRef = useRef(false)
  const lastCompletedSigRef = useRef('')

  const estimate = useMemo(() => {
    const tp = types.find((x) => x.id === type)
    const f = finishes.find((x) => x.id === finish)
    const s = scopes.find((x) => x.id === scope)
    const base = tp.rate * area * f.k * s.k
    return { low: base * 0.9, high: base * 1.15, perM: base / area }
  }, [type, area, finish, scope])

  const recordCalculation = (nextType = type, nextArea = area, nextFinish = finish, nextScope = scope) => {
    if (!calcStartedRef.current) {
      calcStartedRef.current = true
      trackCalculatorStart({
        property_type: nextType,
        finish_level: nextFinish,
        scope: nextScope,
        area_m2: nextArea,
      })
    }
    const sig = `${nextType}|${nextArea}|${nextFinish}|${nextScope}`
    if (lastCompletedSigRef.current === sig) return
    lastCompletedSigRef.current = sig
    const tp = types.find((x) => x.id === nextType)
    const f = finishes.find((x) => x.id === nextFinish)
    const s = scopes.find((x) => x.id === nextScope)
    const base = tp.rate * nextArea * f.k * s.k
    trackCalculatorComplete({
      property_type: nextType,
      finish_level: nextFinish,
      scope: nextScope,
      area_m2: nextArea,
      estimated_low_usd: Math.round((base * 0.9) / 500) * 500,
      estimated_high_usd: Math.round((base * 1.15) / 500) * 500,
    })
  }

  const m2 = loc({ uk: 'м²', en: 'm²', ru: 'м²', ar: 'م²' })
  const crumbs = [{ label: loc({ uk: 'Калькулятор', en: 'Estimate', ru: 'Калькулятор', ar: 'حاسبة التكلفة' }) }]

  return (
    <PageWrap>
      <Seo
        title={loc({
          uk: 'Калькулятор вартості будівництва та ремонту',
          en: 'Villa Build & Fit-Out Cost Calculator Dubai',
          ru: 'Калькулятор стоимости строительства и ремонта',
          ar: 'حاسبة تكلفة بناء وتجديد الفلل في دبي',
        })}
        description={loc({
          uk: 'Онлайн-розрахунок орієнтовного бюджету на будівництво, ремонт вілли або фітаут під ключ у Дубаї за площею та рівнем оздоблення.',
          en: 'Estimate indicative villa construction, renovation or luxury interior fit-out budgets in Dubai in under a minute by area and finishing tier.',
          ru: 'Онлайн-расчёт ориентировочного бюджета строительства, ремонта виллы или интерьера под ключ в Дубае с учётом площади и класса отделки.',
          ar: 'احسب الميزانية التقديرية لبناء أو تجديد فيلا أو شقة تسليم على المفتاح في دبي خلال دقيقة واحدة وفق المساحة ومستوى التشطيب.',
        })}
        path="/estimate"
        crumbs={crumbs}
      />
      <PageHero
        kicker={loc({ uk: 'Калькулятор', en: 'Estimate', ru: 'Калькулятор', ar: 'حاسبة التكلفة' })}
        title={loc({ uk: 'Орієнтовна вартість за хвилину', en: 'A ballpark figure in a minute', ru: 'Ориентировочная стоимость за минуту', ar: 'تقدير مبدئي للميزانية خلال دقيقة' })}
        text={loc({
          uk: 'Налаштуйте параметри — і отримайте діапазон бюджету. Точний кошторис складемо після зустрічі.',
          en: 'Set the parameters and get a budget range. We’ll prepare an exact estimate after a meeting.',
          ru: 'Настройте параметры — и получите диапазон бюджета. Точную смету составим после встречи.',
          ar: 'حددوا معطيات المشروع للحصول على النطاق التقديري للتكلفة، ونُعد المقايسة النهائية الدقيقة بعد المعاينة.',
        })}
        image="/img/hero-build.jpg"
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container estimate">
          <div className="estimate__controls">
            <Reveal className="estimate__group">
              <span className="estimate__label">{loc({ uk: 'Тип обʼєкта', en: 'Property type', ru: 'Тип объекта', ar: 'نوع العقار' })}</span>
              <div className="chips">
                {types.map((o) => (
                  <button
                    key={o.id}
                    className={`chip${type === o.id ? ' chip--active' : ''}`}
                    onClick={() => {
                      setType(o.id)
                      recordCalculation(o.id, area, finish, scope)
                    }}
                  >
                    {loc(o.label)}
                  </button>
                ))}
              </div>
            </Reveal>

            <Reveal className="estimate__group" delay={0.05}>
              <label className="estimate__label" htmlFor="estimate-area">{loc({ uk: 'Площа', en: 'Area', ru: 'Площадь', ar: 'المساحة الإجمالية' })} — <b>{area} {m2}</b></label>
              <input
                id="estimate-area"
                className="estimate__range"
                type="range"
                min="40"
                max="800"
                step="10"
                value={area}
                aria-label={loc({ uk: 'Площа обʼєкта у квадратних метрах', en: 'Property area in square metres', ru: 'Площадь объекта в квадратных метрах', ar: 'المساحة الإجمالية بالمتر المربع' })}
                onChange={(e) => {
                  const val = +e.target.value
                  setArea(val)
                }}
                onMouseUp={() => recordCalculation(type, area, finish, scope)}
                onTouchEnd={() => recordCalculation(type, area, finish, scope)}
                onKeyUp={() => recordCalculation(type, area, finish, scope)}
              />
              <div className="estimate__scale"><span>40 {m2}</span><span>800 {m2}</span></div>
            </Reveal>

            <Reveal className="estimate__group" delay={0.1}>
              <span className="estimate__label">{loc({ uk: 'Рівень оздоблення', en: 'Finish level', ru: 'Уровень отделки', ar: 'مستوى التشطيب' })}</span>
              <div className="chips">
                {finishes.map((o) => (
                  <button
                    key={o.id}
                    className={`chip${finish === o.id ? ' chip--active' : ''}`}
                    onClick={() => {
                      setFinish(o.id)
                      recordCalculation(type, area, o.id, scope)
                    }}
                  >
                    {loc(o.label)}
                  </button>
                ))}
              </div>
            </Reveal>

            <Reveal className="estimate__group" delay={0.15}>
              <span className="estimate__label">{loc({ uk: 'Обсяг робіт', en: 'Scope of work', ru: 'Объём работ', ar: 'نطاق التنفيذ' })}</span>
              <div className="chips">
                {scopes.map((o) => (
                  <button
                    key={o.id}
                    className={`chip${scope === o.id ? ' chip--active' : ''}`}
                    onClick={() => {
                      setScope(o.id)
                      recordCalculation(type, area, finish, o.id)
                    }}
                  >
                    {loc(o.label)}
                  </button>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal className="estimate__result" delay={0.1}>
            <div className="estimate__glow" aria-hidden="true" />
            <span className="estimate__result-label">{loc({ uk: 'Орієнтовний бюджет', en: 'Estimated budget', ru: 'Ориентировочный бюджет', ar: 'الميزانية التقديرية' })}</span>
            <div className="estimate__amount" aria-live="polite">
              <bdi dir="ltr">{fmt(estimate.low)} – {fmt(estimate.high)} <span className="estimate__cur">USD</span></bdi>
            </div>
            <span className="estimate__per">
              <bdi dir="ltr">≈ {fmt(estimate.perM)}</bdi> / {m2} · <bdi dir="ltr">{area}</bdi> {m2}
            </span>
            <p className="estimate__note">
              {loc({
                uk: 'Ціни орієнтовні для планування. Точну вартість погоджуємо індивідуально залежно від країни та обʼєкта — фіксований кошторис складаємо після зустрічі. Для вілл і пентхаусів у Дубаї також враховуємо погодження (NOC), інженерні розділи та графік комплектації.',
                en: 'Prices are indicative for planning purposes. The exact cost is agreed individually depending on the country and project — we prepare a fixed estimate after a meeting, including regulatory NOCs, MEP specifications and procurement scheduling.',
                ru: 'Цены ориентировочные для планирования. Точную стоимость согласуем индивидуально в зависимости от страны и объекта — фиксированную смету и ведомость объёмов работ (BOQ) составляем после аудита планировки или выезда инженера на объект в Дубае.',
                ar: 'هذه الأرقام استرشادية لأغراض التخطيط الأولي؛ وتُحدد التكلفة التعاقدية الثابتة بدقة بعد دراسة المخططات ومعاينة العقار مع إدراج متطلبات التراخيص الهندسية والأعمال الميكانيكية.',
              })}
            </p>
            <Link
              className="btn btn--accent btn--block btn--lg"
              to={lp('/contacts')}
              onClick={() => {
                recordCalculation(type, area, finish, scope)
                trackQuoteRequest('estimate', { area, finish, scope, type })
              }}
            >
              {loc({ uk: 'Отримати точний кошторис', en: 'Get an exact estimate', ru: 'Получить точную смету', ar: 'طلب مقايسة دقيقة ومفصلة' })}
            </Link>
          </Reveal>
        </div>
      </section>
    </PageWrap>
  )
}

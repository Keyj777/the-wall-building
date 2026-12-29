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
  { id: 'house', label: { _k: "jsx.Estimate.L12_0", en: "Private house" }, rate: 680 },
  { id: 'apartment', label: { _k: "jsx.Estimate.L13_1", en: "Apartment" }, rate: 540 },
  { id: 'commercial', label: { _k: "jsx.Estimate.L14_2", en: "Commercial" }, rate: 580 },
]
const finishes = [
  { id: 'rough', label: { _k: "jsx.Estimate.L17_3", en: "Shell" }, k: 0.55 },
  { id: 'standard', label: { _k: "jsx.Estimate.L18_4", en: "Standard" }, k: 1 },
  { id: 'premium', label: { _k: "jsx.Estimate.L19_5", en: "Premium" }, k: 1.55 },
]
const scopes = [
  { id: 'build', label: { _k: "jsx.Estimate.L22_6", en: "Construction only" }, k: 0.85 },
  { id: 'turnkey', label: { _k: "jsx.Estimate.L23_7", en: "Turnkey" }, k: 1 },
  { id: 'full', label: { _k: "jsx.Estimate.L24_8", en: "Turnkey + furniture" }, k: 1.2 },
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

  const m2 = loc({ _k: "jsx.Estimate.L73_9", en: "m²" })
  const crumbs = [{ label: loc({ _k: "jsx.Estimate.L74_10", en: "Estimate" }) }]

  return (
    <PageWrap>
      <Seo
        title={loc({ _k: "jsx.Estimate.L79_11", en: "Villa Build & Fit-Out Cost Calculator Dubai" })}
        description={loc({ _k: "jsx.Estimate.L85_12", en: "Estimate indicative villa construction, renovation or luxury interior fit-out budgets in Dubai in under a minute by area and finishing tier." })}
        path="/estimate"
        crumbs={crumbs}
      />
      <PageHero
        kicker={loc({ _k: "jsx.Estimate.L95_13", en: "Estimate" })}
        title={loc({ _k: "jsx.Estimate.L96_14", en: "A ballpark figure in a minute" })}
        text={loc({ _k: "jsx.Estimate.L97_15", en: "Set the parameters and get a budget range. We’ll prepare an exact estimate after a meeting." })}
        image="/img/hero-build.jpg"
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container estimate">
          <div className="estimate__controls">
            <Reveal className="estimate__group">
              <span className="estimate__label">{loc({ _k: "jsx.Estimate.L111_16", en: "Property type" })}</span>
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
              <label className="estimate__label" htmlFor="estimate-area">{loc({ _k: "jsx.Estimate.L129_17", en: "Area" })} — <b>{area} {m2}</b></label>
              <input
                id="estimate-area"
                className="estimate__range"
                type="range"
                min="40"
                max="800"
                step="10"
                value={area}
                aria-label={loc({ _k: "jsx.Estimate.L138_18", en: "Property area in square metres" })}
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
              <span className="estimate__label">{loc({ _k: "jsx.Estimate.L151_19", en: "Finish level" })}</span>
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
              <span className="estimate__label">{loc({ _k: "jsx.Estimate.L169_20", en: "Scope of work" })}</span>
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
            <span className="estimate__result-label">{loc({ _k: "jsx.Estimate.L189_21", en: "Estimated budget" })}</span>
            <div className="estimate__amount" aria-live="polite">
              <bdi dir="ltr">{fmt(estimate.low)} – {fmt(estimate.high)} <span className="estimate__cur">USD</span></bdi>
            </div>
            <span className="estimate__per">
              <bdi dir="ltr">≈ {fmt(estimate.perM)}</bdi> / {m2} · <bdi dir="ltr">{area}</bdi> {m2}
            </span>
            <p className="estimate__note">
              {loc({ _k: "jsx.Estimate.L197_22", en: "Prices are indicative for planning purposes. The exact cost is agreed individually depending on the country and project — we prepare a fixed estimate after a meeting, including regulatory NOCs, MEP specifications and procurement scheduling." })}
            </p>
            <Link
              className="btn btn--accent btn--block btn--lg"
              to={lp('/contacts')}
              onClick={() => {
                recordCalculation(type, area, finish, scope)
                trackQuoteRequest('estimate', { area, finish, scope, type })
              }}
            >
              {loc({ _k: "jsx.Estimate.L212_23", en: "Get an exact estimate" })}
            </Link>
          </Reveal>
        </div>
      </section>
    </PageWrap>
  )
}

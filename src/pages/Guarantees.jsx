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
    unit: { _k: "jsx.Guarantees.L13_0", en: "years" },
    title: { _k: "jsx.Guarantees.L14_1", en: "Warranty on works" },
    text: { _k: "jsx.Guarantees.L15_2", en: "We stand behind our construction work for 5 years after handover." },
  },
  {
    n: '0',
    unit: { _k: "jsx.Guarantees.L24_3", en: "hidden" },
    title: { _k: "jsx.Guarantees.L25_4", en: "No surprise charges" },
    text: { _k: "jsx.Guarantees.L26_5", en: "A fixed estimate: every line agreed before work begins." },
  },
  {
    n: '7',
    unit: { _k: "jsx.Guarantees.L35_6", en: "days" },
    title: { _k: "jsx.Guarantees.L36_7", en: "Response time" },
    text: { _k: "jsx.Guarantees.L37_8", en: "We handle warranty requests within a week." },
  },
  {
    n: '100',
    unit: '%',
    title: { _k: "jsx.Guarantees.L47_9", en: "Formal contract" },
    text: { _k: "jsx.Guarantees.L48_10", en: "We work under a contract with clear deadlines, budget and responsibility." },
  },
]

const certs = [
  { _k: "jsx.Guarantees.L58_11", en: "ISO 9001 — quality management" },
  { _k: "jsx.Guarantees.L59_12", en: "DM, Trakhees & DDA — Dubai code compliance" },
  { _k: "jsx.Guarantees.L60_13", en: "Licensed contracting & fit-out" },
  { _k: "jsx.Guarantees.L61_14", en: "Certified materials & origin specs" },
]

export default function Guarantees() {
  const { loc, lp } = useLocale()
  const crumbs = [{ label: loc({ _k: "jsx.Guarantees.L66_15", en: "Guarantees" }) }]

  return (
    <PageWrap>
      <Seo
        title={loc({ _k: "jsx.Guarantees.L71_16", en: "5-Year Warranty & Dubai Code Compliance" })}
        description={loc({ _k: "jsx.Guarantees.L77_17", en: "5-year contractual warranty on Dubai villa construction & fit-out, fixed estimate with zero hidden charges, and DM/Trakhees/DDA compliance." })}
        path="/guarantees"
        crumbs={crumbs}
      />
      <PageHero
        kicker={loc({ _k: "jsx.Guarantees.L87_18", en: "Guarantees" })}
        title={loc({ _k: "jsx.Guarantees.L88_19", en: "We stand behind the result" })}
        text={loc({ _k: "jsx.Guarantees.L89_20", en: "Clear terms, a formal contract and a warranty you can actually check." })}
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
            kicker={loc({ _k: "jsx.Guarantees.L116_21", en: "Documents" })}
            title={loc({ _k: "jsx.Guarantees.L117_22", en: "Certificates & licences" })}
            align="center"
          />
          <ul className="press">
            {certs.map((c, i) => (
              <Reveal as="li" className="press__item" key={c?.en || i} delay={(i % 4) * 0.06}>{loc(c)}</Reveal>
            ))}
          </ul>

          <nav
            className="detail__links detail__links--center"
            aria-label={loc({ _k: "jsx.Guarantees.L128_23", en: "Quality control & budget tools" })}
          >
            <Link className="detail__link-pill" to={lp('/services/supervision')}>
              <span>{loc({ _k: "jsx.Guarantees.L136_24", en: "Technical supervision & snagging" })}</span>
              <span className="detail__link-arrow" aria-hidden="true">→</span>
            </Link>
            <Link className="detail__link-pill" to={lp('/services/turnkey-construction')}>
              <span>{loc({ _k: "jsx.Guarantees.L140_25", en: "Turnkey villa & fit-out delivery" })}</span>
              <span className="detail__link-arrow" aria-hidden="true">→</span>
            </Link>
            <Link className="detail__link-pill" to={lp('/estimate')}>
              <span>{loc({ _k: "jsx.Guarantees.L144_26", en: "Calculate project budget" })}</span>
              <span className="detail__link-arrow" aria-hidden="true">→</span>
            </Link>
          </nav>
        </div>
      </section>

      <CTA />
    </PageWrap>
  )
}

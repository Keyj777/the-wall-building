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
    title: { _k: "jsx.Services.L17_0", en: "A single service" },
    text: { _k: "jsx.Services.L18_1", en: "We take just the stage you need — say, supervision or interior design." },
  },
  {
    n: '02',
    title: { _k: "jsx.Services.L27_2", en: "Full turnkey" },
    text: { _k: "jsx.Services.L28_3", en: "The full cycle from project to keys, with one point of responsibility." },
  },
  {
    n: '03',
    title: { _k: "jsx.Services.L37_4", en: "Support & service" },
    text: { _k: "jsx.Services.L38_5", en: "Warranty service, finishing touches and designer supervision." },
  },
]

export default function Services() {
  const { lang, loc } = useLocale()
  const crumbs = [{ label: loc({ _k: "jsx.Services.L49_6", en: "Services" }) }]

  return (
    <PageWrap>
      <Seo
        title={loc({ _k: "jsx.Services.L54_7", en: "Construction, Fit-Out & Furnishing Dubai" })}
        description={loc({ _k: "jsx.Services.L60_8", en: "Full-cycle services in Dubai & Europe: construction management, turnkey villa building & renovation, interior design, MEP engineering, supervision and furnishing." })}
        path="/services"
        crumbs={crumbs}
        jsonLd={buildFaqJsonLd(lang)}
      />
      <PageHero
        kicker={loc({ _k: "jsx.Services.L71_9", en: "Services" })}
        title={loc({ _k: "jsx.Services.L72_10", en: "The full cycle — from idea to keys" })}
        text={loc({ _k: "jsx.Services.L78_11", en: "Seven services you can order on their own or as a full turnkey package." })}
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
            kicker={loc({ _k: "jsx.Services.L100_12", en: "Ways to work with us" })}
            title={loc({ _k: "jsx.Services.L101_13", en: "How to work with us" })}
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

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import PageWrap from '../components/PageWrap'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import Stats from '../components/Stats'
import Clients from '../components/Clients'
import CTA from '../components/CTA'
import Reveal from '../components/Reveal'
import Seo from '../components/Seo'
import Img from '../components/Img'
import useLocale from '../hooks/useLocale'

const values = [
  {
    title: { _k: "jsx.About.L16_0", en: "Transparency" },
    text: { _k: "jsx.About.L17_1", en: "We fix the budget in the contract and send a weekly report with photos. No “we’ll add it later”." },
  },
  {
    title: { _k: "jsx.About.L25_2", en: "Quality" },
    text: { _k: "jsx.About.L26_3", en: "We check more than what’s visible. Hidden engineering and joints are controlled too." },
  },
  {
    title: { _k: "jsx.About.L34_4", en: "Timelines" },
    text: { _k: "jsx.About.L35_5", en: "We make an honest schedule, not one “just to get a signature”. And we keep to it." },
  },
  {
    title: { _k: "jsx.About.L43_6", en: "Ownership" },
    text: { _k: "jsx.About.L44_7", en: "We’re responsible for the whole site. No figuring out who’s to blame among five crews." },
  },
]

const process = [
  {
    step: '01',
    title: { _k: "jsx.About.L56_8", en: "Getting to know you" },
    text: { _k: "jsx.About.L57_9", en: "We meet, look at the site or flat, and work out what you actually want." },
  },
  {
    step: '02',
    title: { _k: "jsx.About.L66_10", en: "Design & estimate" },
    text: { _k: "jsx.About.L67_11", en: "We prepare the documentation and a cost we won’t “recalculate as we go”." },
  },
  {
    step: '03',
    title: { _k: "jsx.About.L76_12", en: "Construction" },
    text: { _k: "jsx.About.L77_13", en: "We build stage by stage, with supervision and reports, so you stay in the loop." },
  },
  {
    step: '04',
    title: { _k: "jsx.About.L86_14", en: "Turnkey handover" },
    text: { _k: "jsx.About.L87_15", en: "We hand over the site with documents and stay in touch for the warranty." },
  },
]

const timeline = [
  {
    y: '2012',
    t: { _k: "jsx.About.L99_16", en: "Founded" },
    d: { _k: "jsx.About.L100_17", en: "The Wall Building starts out doing apartment renovations in Málaga." },
  },
  {
    y: '2015',
    t: { _k: "jsx.About.L109_18", en: "First turnkey projects" },
    d: { _k: "jsx.About.L110_19", en: "We move to full-cycle construction." },
  },
  {
    y: '2018',
    t: { _k: "jsx.About.L119_20", en: "Own workshop" },
    d: { _k: "jsx.About.L120_21", en: "We open a workshop for cabinetry and upholstery." },
  },
  {
    y: '2021',
    t: { _k: "jsx.About.L129_22", en: "Commercial spaces" },
    d: { _k: "jsx.About.L130_23", en: "Offices, hotels and showrooms join the portfolio." },
  },
  {
    y: '2024',
    t: { _k: "jsx.About.L139_24", en: "700+ projects" },
    d: { _k: "jsx.About.L140_25", en: "Working across the UAE and Europe, a team of 64." },
  },
]

export default function About() {
  const { loc } = useLocale()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  const crumbs = [{ label: loc({ _k: "jsx.About.L155_26", en: "About" }) }]

  return (
    <PageWrap>
      <Seo
        title={loc({ _k: "jsx.About.L160_27", en: "About Us · Engineering & Fit-Out Studio Dubai" })}
        description={loc({ _k: "jsx.About.L166_28", en: "13+ years of experience and 700+ completed projects across Dubai and Europe. Architects, MEP engineers and builders delivering turnkey villas & fit-out." })}
        path="/about"
        crumbs={crumbs}
      />
      <PageHero
        kicker={loc({ _k: "jsx.About.L176_29", en: "About the studio" })}
        title={loc({ _k: "jsx.About.L177_30", en: "13 years, 700+ projects and no “that’s not our problem”" })}
        text={loc({ _k: "jsx.About.L183_31", en: "A team of engineers, architects and builders who take a project from the first sketch to the keys." })}
        image="/img/hero-wide.jpg"
        crumbs={crumbs}
      />

      {/* Intro split */}
      <section className="section">
        <div className="container about-intro" ref={ref}>
          <motion.div className="about-intro__media" style={{ y }}>
            <Img
              className="about-intro__img"
              src="/img/int-1.jpg"
              alt={loc({ _k: "jsx.About.L200_32", en: "The Wall Building project interior" })}
              sizes="(min-width:1024px) 560px, 100vw"
            />
          </motion.div>
          <div className="about-intro__content">
            <SectionHead
              kicker={loc({ _k: "jsx.About.L211_33", en: "Who we are" })}
              title={loc({ _k: "jsx.About.L212_34", en: "Designers and builders under one roof" })}
            />
            <Reveal as="p" className="about-intro__text" delay={0.1}>
              {loc({ _k: "jsx.About.L220_35", en: "We started in 2012 with apartment renovations. We quickly got tired of designers blaming builders and builders blaming suppliers, so we put everyone under one roof. That leaves the client with one contact — and us with no one to blame but ourselves." })}
            </Reveal>
            <Reveal as="p" className="about-intro__text" delay={0.15}>
              {loc({ _k: "jsx.About.L228_36", en: "Today we build private residences and commercial spaces across the UAE and Europe. We make furniture in our own workshop, and whoever designed the project visits the site regularly — so paper and reality match." })}
            </Reveal>
          </div>
        </div>
      </section>

      <Stats />

      {/* Values */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead
            kicker={loc({ _k: "jsx.About.L245_37", en: "Values" })}
            title={loc({ _k: "jsx.About.L246_38", en: "What we build on" })}
            align="center"
          />
          <ul className="values-grid">
            {values.map((v, i) => (
              <Reveal as="li" className="value-card" key={v.title?.en || i} delay={(i % 4) * 0.07}>
                <span className="value-card__mark" aria-hidden="true">✦</span>
                <h3 className="value-card__title">{loc(v.title)}</h3>
                <p className="value-card__text">{loc(v.text)}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="section">
        <div className="container">
          <SectionHead
            kicker={loc({ _k: "jsx.About.L265_39", en: "Process" })}
            title={loc({ _k: "jsx.About.L266_40", en: "How we work" })}
          />
          <ol className="process">
            {process.map((p, i) => (
              <Reveal as="li" className="process__item" key={p.step} delay={(i % 4) * 0.06}>
                <span className="process__step">{p.step}</span>
                <h3 className="process__title">{loc(p.title)}</h3>
                <p className="process__text">{loc(p.text)}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Timeline */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead
            kicker={loc({ _k: "jsx.About.L284_41", en: "History" })}
            title={loc({ _k: "jsx.About.L285_42", en: "The studio’s path" })}
          />
          <ol className="timeline">
            {timeline.map((m, i) => (
              <Reveal as="li" className="timeline__item" key={m.y} delay={(i % 5) * 0.05}>
                <span className="timeline__year">{m.y}</span>
                <div className="timeline__body">
                  <h3 className="timeline__title">{loc(m.t)}</h3>
                  <p className="timeline__text">{loc(m.d)}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Press */}
      <section className="section">
        <div className="container">
          <SectionHead
            kicker={loc({ _k: "jsx.About.L305_43", en: "Press" })}
            title={loc({ _k: "jsx.About.L306_44", en: "As featured in" })}
            align="center"
          />
          <ul className="press" dir="ltr">
            {['DOM.RIA', 'Domus', 'AD Magazine', 'Building UA', 'Forbes'].map((p, i) => (
              <Reveal as="li" className="press__item" key={p} delay={(i % 5) * 0.05}>{p}</Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Clients />
      <CTA />
    </PageWrap>
  )
}

import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import PageWrap from '../components/PageWrap'
import HomeHero from '../components/HomeHero'
import SectionHead from '../components/SectionHead'
import ServiceCard from '../components/ServiceCard'
import ProjectCard from '../components/ProjectCard'
import Stats from '../components/Stats'
import Clients from '../components/Clients'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import CTA from '../components/CTA'
import Reveal from '../components/Reveal'
import Seo, { orgJsonLdNode } from '../components/Seo'
import Img from '../components/Img'
import useLocale from '../hooks/useLocale'
import { services } from '../data/services'
import { projects } from '../data/projects'
import { home } from '../data/site'
import { buildFaqPageNode } from '../data/faq'

const PROCESS = [
  {
    step: '01',
    title: { _k: "jsx.Home.L25_0", en: "Getting to know you" },
    text: { _k: "jsx.Home.L26_1", en: "A meeting, a brief, and a look at the site and constraints." },
  },
  {
    step: '02',
    title: { _k: "jsx.Home.L35_2", en: "Design & estimate" },
    text: { _k: "jsx.Home.L36_3", en: "Concept, documentation, a fixed price." },
  },
  {
    step: '03',
    title: { _k: "jsx.Home.L45_4", en: "Construction" },
    text: { _k: "jsx.Home.L46_5", en: "Stage-by-stage work under supervision." },
  },
  {
    step: '04',
    title: { _k: "jsx.Home.L55_6", en: "Turnkey handover" },
    text: { _k: "jsx.Home.L56_7", en: "Handover of the site, documents and warranty service." },
  },
]

const AWARDS = [
  { y: '2024', t: { _k: "jsx.Home.L66_8", en: "PinWin — Project of the Year" } },
  { y: '2023', t: { _k: "jsx.Home.L67_9", en: "Ukrainian Design Awards" } },
  { y: '2022', t: { _k: "jsx.Home.L68_10", en: "Best Office Interior" } },
  { y: '2021', t: { _k: "jsx.Home.L69_11", en: "ISO 9001 — quality" } },
]

export default function Home() {
  const { t } = useTranslation()
  const { lang, loc, lp } = useLocale()
  const homeJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [orgJsonLdNode, buildFaqPageNode(lang)],
  }
  return (
    <PageWrap>
      <Seo path="/" jsonLd={homeJsonLd} />
      <HomeHero />

      {/* Services preview */}
      <section className="section">
        <div className="container">
          <div className="section__top">
            <SectionHead
              kicker={loc({ _k: "jsx.Home.L89_12", en: "What we do" })}
              title={loc({ _k: "jsx.Home.L90_13", en: "Full-cycle services" })}
              lead={loc({ _k: "jsx.Home.L91_14", en: "Seven services covering the whole journey — from idea to a working building." })}
            />
            <Reveal className="section__top-link">
              <Link className="link-arrow" to={lp('/services')}>{t('cta.allServices')} <span aria-hidden="true">→</span></Link>
            </Reveal>
          </div>
          <ul className="services-grid">
            {loc(services).map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}
          </ul>
        </div>
      </section>

      {/* Featured projects */}
      <section className="section section--alt">
        <div className="container">
          <div className="section__top">
            <SectionHead
              kicker={loc({ _k: "jsx.Home.L113_15", en: "Portfolio" })}
              title={loc({ _k: "jsx.Home.L114_16", en: "Selected projects" })}
            />
            <Reveal className="section__top-link">
              <Link className="link-arrow" to={lp('/projects')}>{t('cta.allProjects')} <span aria-hidden="true">→</span></Link>
            </Reveal>
          </div>
          <ul className="projects-grid">
            {loc(projects).slice(0, 6).map((p) => <ProjectCard key={p.slug} project={p} />)}
          </ul>
        </div>
      </section>

      <Stats />

      {/* About teaser */}
      <section className="section">
        <div className="container about-teaser">
          <Reveal className="about-teaser__media">
            <Img
              className="about-teaser__img"
              src={home.aboutTeaser.image}
              alt={loc({ _k: "jsx.Home.L135_17", en: "The Wall Building project interior" })}
              sizes="(min-width:1024px) 560px, 100vw"
            />
          </Reveal>
          <div className="about-teaser__content">
            <SectionHead kicker={loc(home.aboutTeaser.kicker)} title={loc(home.aboutTeaser.title)} />
            <Reveal as="p" className="about-teaser__text" delay={0.1}>{loc(home.aboutTeaser.text)}</Reveal>
            <Reveal delay={0.15}>
              <Link className="btn btn--outline" to={lp('/about')}>{t('cta.aboutStudio')}</Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead
            kicker={loc({ _k: "jsx.Home.L158_18", en: "Process" })}
            title={loc({ _k: "jsx.Home.L159_19", en: "Four steps to the result" })}
          />
          <ol className="process">
            {PROCESS.map((p, i) => (
              <Reveal as="li" className="process__item" key={p.step} delay={(i % 4) * 0.06}>
                <span className="process__step">{p.step}</span>
                <h3 className="process__title">{loc(p.title)}</h3>
                <p className="process__text">{loc(p.text)}</p>
              </Reveal>
            ))}
          </ol>

          <div className="awards">
            {AWARDS.map((a, i) => (
              <Reveal as="div" className="award" key={a.y} delay={(i % 4) * 0.06}>
                <span className="award__year">{a.y}</span>
                <span className="award__title">{loc(a.t)}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <Clients />
      <FAQ />
      <CTA />
    </PageWrap>
  )
}

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import PageWrap from '../components/PageWrap'
import PageHero from '../components/PageHero'
import ProjectCard from '../components/ProjectCard'
import Stats from '../components/Stats'
import CTA from '../components/CTA'
import Seo from '../components/Seo'
import SectionHead from '../components/SectionHead'
import useLocale from '../hooks/useLocale'
import { projects, projectFilters } from '../data/projects'

const STEP = 6

export default function Projects() {
  const { loc } = useLocale()
  const [filter, setFilter] = useState('all')
  const [count, setCount] = useState(STEP)
  const filtered = projects.filter((p) => filter === 'all' || p.cat === filter)
  const visible = loc(filtered.slice(0, count))

  const changeFilter = (id) => { setFilter(id); setCount(STEP) }
  const crumbs = [{ label: loc({ _k: "jsx.Projects.L23_0", en: "Projects" }) }]

  return (
    <PageWrap>
      <Seo
        title={loc({ _k: "jsx.Projects.L28_1", en: "Portfolio · Luxury Villas & Interiors in UAE" })}
        description={loc({ _k: "jsx.Projects.L34_2", en: "Completed luxury villas, penthouses and commercial interiors in Dubai, Abu Dhabi & Europe by The Wall Building." })}
        path="/projects"
        crumbs={crumbs}
      />
      <PageHero
        kicker={loc({ _k: "jsx.Projects.L44_3", en: "Portfolio" })}
        title={loc({ _k: "jsx.Projects.L45_4", en: "Projects we’re proud of" })}
        text={loc({ _k: "jsx.Projects.L46_5", en: "Private residences and commercial spaces in the UAE and across Europe." })}
        image="/img/hero-construction.jpg"
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container">
          <div className="section__top">
            <SectionHead
              kicker={loc({ _k: "jsx.Projects.L55_6", en: "700+ projects" })}
              title={loc({ _k: "jsx.Projects.L56_7", en: "Every project is its own story" })}
              lead={loc({ _k: "jsx.Projects.L57_8", en: "From private residences to headquarters: we’re accountable for every metre." })}
            />
          </div>

          <div className="projects-bar">
            {loc(projectFilters).map((f) => (
              <button
                key={f.id}
                className={`projects-bar__filter${filter === f.id ? ' projects-bar__filter--active' : ''}`}
                onClick={() => changeFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <motion.ul className="projects-grid" layout>
            <AnimatePresence mode="popLayout">
              {visible.map((p) => <ProjectCard key={p.slug} project={p} />)}
            </AnimatePresence>
          </motion.ul>

          {count < filtered.length && (
            <div className="load-more">
              <button className="btn btn--outline btn--lg" onClick={() => setCount((c) => c + STEP)}>
                {loc({ _k: "jsx.Projects.L87_9", en: "Show more" })}
              </button>
            </div>
          )}
        </div>
      </section>

      <Stats />
      <CTA />
    </PageWrap>
  )
}

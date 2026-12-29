import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import useLocale from '../hooks/useLocale'
import { isInitialHydration } from '../lib/hydration'
import Img from './Img'

export default function ProjectCard({ project }) {
  const { lp } = useLocale()
  return (
    <motion.li
      className="project-card"
      layout
      initial={isInitialHydration() ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link className="project-card__link" to={lp(`/projects/${project.slug}`)}>
        <div className="project-card__media">
          <Img className="project-card__img" src={project.cover} alt={project.title} sizes="(min-width:1280px) 384px, (min-width:1024px) 29vw, (min-width:480px) 44vw, calc(100vw - 42px)" />
        </div>
        <div className="project-card__meta">
          <span className="project-card__tag">{project.tag} · {project.year}</span>
          <h3 className="project-card__title">{project.title}</h3>
          <span className="project-card__loc">{project.location}</span>
        </div>
        <span className="project-card__plus" aria-hidden="true">↗</span>
      </Link>
    </motion.li>
  )
}

import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import useLocale from '../hooks/useLocale'
import Img from './Img'
import BrandVisualPlate from './BrandVisualPlate'

/**
 * Cinematic inner-page header: dark image, glow, kicker + serif title + crumbs.
 */
export default function PageHero({
  kicker,
  title,
  text,
  image,
  imagePosition,
  plateBrand = null,
  crumbs = [],
  homeTo = '/',
  homeLabel,
}) {
  const { t } = useTranslation()
  const { lp } = useLocale()
  return (
    <section className="page-hero">
      <div className="page-hero__media">
        {image ? (
          <Img
            className="page-hero__img"
            src={image}
            alt=""
            eager
            style={imagePosition ? { objectPosition: imagePosition } : undefined}
          />
        ) : plateBrand ? (
          <BrandVisualPlate brand={plateBrand} variant="hero" />
        ) : null}
        <div className="page-hero__overlay" />
        <div className="page-hero__glow" aria-hidden="true" />
      </div>

      <div className="container page-hero__inner">
        {crumbs.length > 0 && (
          <nav className="crumbs" aria-label={t('labels.breadcrumbs')}>
            <Link className="crumbs__link" to={lp(homeTo)}>{homeLabel || t('labels.crumbHome')}</Link>
            {crumbs.map((c) => (
              <span className="crumbs__part" key={c.label}>
                <span className="crumbs__sep">/</span>
                {c.to ? <Link className="crumbs__link" to={lp(c.to)}>{c.label}</Link>
                      : <span className="crumbs__current">{c.label}</span>}
              </span>
            ))}
          </nav>
        )}

        {kicker && (
          <motion.span
            className="page-hero__kicker"
            initial={typeof window === 'undefined' ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {kicker}
          </motion.span>
        )}

        <motion.h1
          className="page-hero__title"
          initial={typeof window === 'undefined' ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        >
          {title}
        </motion.h1>

        {text && (
          <motion.p
            className="page-hero__text"
            initial={typeof window === 'undefined' ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18 }}
          >
            {text}
          </motion.p>
        )}
      </div>
    </section>
  )
}

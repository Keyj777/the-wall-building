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
          <span className="page-hero__kicker">
            {kicker}
          </span>
        )}

        <h1 className="page-hero__title">
          {title}
        </h1>

        {text && (
          <p className="page-hero__text">
            {text}
          </p>
        )}
      </div>
    </section>
  )
}

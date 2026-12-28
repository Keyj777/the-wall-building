import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import useLocale from '../hooks/useLocale'
import Img from './Img'
import BrandVisualPlate from './BrandVisualPlate'
import meta from '../data/imageMeta.json'
import { asset, assetSrcSet } from '../lib/asset'

/**
 * Cinematic inner-page header: dark image, glow, kicker + serif title + crumbs.
 */
export default function PageHero({
  kicker,
  title,
  text,
  image,
  imagePosition,
  mobileImage,
  mobileImagePosition,
  plateBrand = null,
  crumbs = [],
  homeTo = '/',
  homeLabel,
}) {
  const { t } = useTranslation()
  const { lp } = useLocale()
  const hasArtDirection = Boolean(image && mobileImage)
  const deskInfo = image ? meta[image] : null
  const mobInfo = mobileImage ? meta[mobileImage] : null
  const deskAvif = deskInfo?.avif?.length ? assetSrcSet(deskInfo.avif.join(', ')) : null
  const deskWebp = deskInfo?.webp?.length ? assetSrcSet(deskInfo.webp.join(', ')) : null
  const mobAvif = mobInfo?.avif?.length ? assetSrcSet(mobInfo.avif.join(', ')) : null
  const mobWebp = mobInfo?.webp?.length ? assetSrcSet(mobInfo.webp.join(', ')) : null

  return (
    <section className="page-hero">
      <div className="page-hero__media">
        {hasArtDirection ? (
          <picture className="pic">
            {mobAvif && (
              <source
                media="(max-width: 767px) and (orientation: portrait)"
                type="image/avif"
                srcSet={mobAvif}
                sizes="100vw"
                width={mobInfo?.w}
                height={mobInfo?.h}
              />
            )}
            {mobWebp && (
              <source
                media="(max-width: 767px) and (orientation: portrait)"
                type="image/webp"
                srcSet={mobWebp}
                sizes="100vw"
                width={mobInfo?.w}
                height={mobInfo?.h}
              />
            )}
            {!mobAvif && !mobWebp && (
              <source
                media="(max-width: 767px) and (orientation: portrait)"
                srcSet={asset(mobileImage)}
                sizes="100vw"
              />
            )}
            {deskAvif && (
              <source
                media="(min-width: 768px), (orientation: landscape)"
                type="image/avif"
                srcSet={deskAvif}
                sizes="100vw"
                width={deskInfo?.w}
                height={deskInfo?.h}
              />
            )}
            {deskWebp && (
              <source
                media="(min-width: 768px), (orientation: landscape)"
                type="image/webp"
                srcSet={deskWebp}
                sizes="100vw"
                width={deskInfo?.w}
                height={deskInfo?.h}
              />
            )}
            <img
              src={asset(image)}
              alt=""
              className="page-hero__img"
              width={deskInfo?.w}
              height={deskInfo?.h}
              loading="eager"
              decoding="async"
              fetchpriority="high"
              style={{
                ...(imagePosition ? { '--hero-pos': imagePosition } : null),
                ...(mobileImagePosition ? { '--hero-pos-mobile': mobileImagePosition } : null),
              }}
            />
          </picture>
        ) : image ? (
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

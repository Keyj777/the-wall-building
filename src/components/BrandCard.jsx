import { Link } from 'react-router-dom'
import Img from './Img'
import BrandVisualPlate from './BrandVisualPlate'
import Reveal from './Reveal'
import useLocale from '../hooks/useLocale'

export default function BrandCard({
  brand,
  to,
  ctaLabel,
  delay = 0,
  variant = 'default', // 'default' | 'procurement'
  headingTag = 'h3',
  useSprite = false,
}) {
  const { lp } = useLocale()
  const Heading = headingTag
  const isCompact = variant === 'procurement'
  const mediaSrc = brand.cardImage || brand.heroImage

  return (
    <Reveal as="li" className={`brand-card${isCompact ? ' brand-card--procurement' : ''}`} delay={delay}>
      <Link className="brand-card__link" to={lp(to)}>
        <div className="brand-card__media">
          {mediaSrc ? (
            <Img
              className="brand-card__img"
              src={mediaSrc}
              alt={brand.name}
              sizes="(min-width:1280px) 384px, (min-width:1024px) 29vw, (min-width:640px) 44vw, calc(100vw - 42px)"
              style={brand.cardPosition ? { objectPosition: brand.cardPosition } : undefined}
            />
          ) : (
            <BrandVisualPlate brand={brand} variant="card" useSprite={useSprite} />
          )}
          {!isCompact && (
            <>
              <div className="brand-card__shade" aria-hidden="true" />
              <span className="brand-card__index">{brand.code}</span>
              <span className="brand-card__cat">{brand.categoryLabel}</span>
            </>
          )}
        </div>

        <div className="brand-card__body">
          {isCompact ? (
            <>
              <Heading className="brand-card__title" dir="ltr">{brand.name}</Heading>
              <p className="brand-card__meta">{brand.cardMeta || brand.origin}</p>
              <span className="brand-card__more">
                {ctaLabel} <span className="brand-card__arrow brand-card__arrow--ne" aria-hidden="true">↗</span>
              </span>
            </>
          ) : (
            <>
              <span className="brand-card__origin">{brand.origin || brand.cardMeta}</span>
              <Heading className="brand-card__title" dir="ltr">{brand.name}</Heading>
              {brand.summary && <p className="brand-card__text">{brand.summary}</p>}
              <span className="brand-card__more">
                {ctaLabel} <span className="brand-card__arrow" aria-hidden="true">→</span>
              </span>
            </>
          )}
        </div>
      </Link>
    </Reveal>
  )
}

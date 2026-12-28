import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import Magnetic from './Magnetic'
import { asset, assetSrcSet } from '../lib/asset'
import { trackContactClick } from '../lib/analytics'
import useLocale from '../hooks/useLocale'
import { home } from '../data/site'

const DESKTOP_PARALLAX_MQ = '(min-width: 768px) and (hover: hover) and (pointer: fine)'

function DesktopHeroParallax({ targetRef, mediaY, mediaScale, innerOpacity }) {
  const { scrollYProgress } = useScroll({ target: targetRef, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '6%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0])

  useMotionValueEvent(y, 'change', (v) => mediaY.set(v))
  useMotionValueEvent(scale, 'change', (v) => mediaScale.set(v))
  useMotionValueEvent(fade, 'change', (v) => innerOpacity.set(v))

  useEffect(() => {
    mediaY.set(y.get())
    mediaScale.set(scale.get())
    innerOpacity.set(fade.get())
    return () => {
      mediaY.set('0%')
      mediaScale.set(1)
      innerOpacity.set(1)
    }
  }, [y, scale, fade, mediaY, mediaScale, innerOpacity])

  return null
}

export default function HomeHero() {
  const { t } = useTranslation()
  const { loc, lp } = useLocale()
  const ref = useRef(null)
  const mediaY = useMotionValue('0%')
  const mediaScale = useMotionValue(1)
  const innerOpacity = useMotionValue(1)
  const [desktopParallax, setDesktopParallax] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_PARALLAX_MQ)
    const sync = () => setDesktopParallax(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  return (
    <section className="home-hero" ref={ref}>
      {desktopParallax && (
        <DesktopHeroParallax
          targetRef={ref}
          mediaY={mediaY}
          mediaScale={mediaScale}
          innerOpacity={innerOpacity}
        />
      )}
      <motion.div
        className="home-hero__media"
        style={desktopParallax ? { y: mediaY, scale: mediaScale } : undefined}
      >
        <picture className="pic">
          <source
            media="(max-width: 767px) and (orientation: portrait)"
            type="image/avif"
            srcSet={assetSrcSet('/img/hero-palm-villa-mobile-9x16-v2-480.avif 480w, /img/hero-palm-villa-mobile-9x16-v2-768.avif 768w, /img/hero-palm-villa-mobile-9x16-v2-1125.avif 1125w')}
            sizes="100vw"
            width="1125"
            height="2000"
          />
          <source
            media="(max-width: 767px) and (orientation: portrait)"
            type="image/webp"
            srcSet={assetSrcSet('/img/hero-palm-villa-mobile-9x16-v2-480.webp 480w, /img/hero-palm-villa-mobile-9x16-v2-768.webp 768w, /img/hero-palm-villa-mobile-9x16-v2-1125.webp 1125w')}
            sizes="100vw"
            width="1125"
            height="2000"
          />
          <source
            media="(min-width: 768px) and (max-width: 1199px) and (orientation: portrait)"
            type="image/avif"
            srcSet={assetSrcSet('/img/hero-palm-villa-tablet-3x4-v2-900.avif 900w, /img/hero-palm-villa-tablet-3x4-v2-1200.avif 1200w, /img/hero-palm-villa-tablet-3x4-v2-1500.avif 1500w')}
            sizes="100vw"
            width="1500"
            height="2000"
          />
          <source
            media="(min-width: 768px) and (max-width: 1199px) and (orientation: portrait)"
            type="image/webp"
            srcSet={assetSrcSet('/img/hero-palm-villa-tablet-3x4-v2-900.webp 900w, /img/hero-palm-villa-tablet-3x4-v2-1200.webp 1200w, /img/hero-palm-villa-tablet-3x4-v2-1500.webp 1500w')}
            sizes="100vw"
            width="1500"
            height="2000"
          />
          <source
            type="image/avif"
            srcSet={assetSrcSet('/img/hero-palm-villa-1200-v1.avif 1200w, /img/hero-palm-villa-1440-v1.avif 1440w, /img/hero-palm-villa-1920-v1.avif 1920w, /img/hero-palm-villa-2000-v1.avif 2000w')}
            sizes="100vw"
            width="2000"
            height="1125"
          />
          <source
            type="image/webp"
            srcSet={assetSrcSet('/img/hero-palm-villa-1200-v1.webp 1200w, /img/hero-palm-villa-1440-v1.webp 1440w, /img/hero-palm-villa-1920-v1.webp 1920w, /img/hero-palm-villa-2000-v1.webp 2000w')}
            sizes="100vw"
            width="2000"
            height="1125"
          />
          <img
            className="home-hero__img"
            src={asset(home.hero.image)}
            alt={loc(home.hero.alt)}
            width="2000"
            height="1125"
            loading="eager"
            decoding="async"
            fetchpriority="high"
          />
        </picture>
        <div className="home-hero__overlay" aria-hidden="true" />
      </motion.div>

      <motion.div
        className="container home-hero__inner"
        style={desktopParallax ? { opacity: innerOpacity } : undefined}
      >
        <div className="home-hero__copy">
          <span className="home-hero__kicker">
            {loc(home.hero.kicker)}
          </span>

          <h1 className="home-hero__title">
            {loc(home.hero.title).map((line, i) => (
              <span className="home-hero__line" key={i}>
                {i > 0 ? ' ' : ''}
                <span className="home-hero__line-inner">
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p className="home-hero__text">
            {loc(home.hero.text)}
          </p>
        </div>

        <div className="home-hero__actions">
          <Magnetic>
            <Link className="btn btn--accent btn--lg" to={lp('/contacts')} onClick={() => trackContactClick('hero_start_project', 'hero')}>{t('cta.start')}</Link>
          </Magnetic>
          <Magnetic>
            <Link className="btn btn--outline btn--lg" to={lp('/projects')}>{t('cta.works')}</Link>
          </Magnetic>
        </div>
      </motion.div>

      <div className="home-hero__scroll" aria-hidden="true">
        <span className="home-hero__scroll-line" />
        {t('labels.scroll')}
      </div>
    </section>
  )
}

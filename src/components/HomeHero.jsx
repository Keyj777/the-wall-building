import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion, useScroll, useTransform } from 'framer-motion'
import Magnetic from './Magnetic'
import { asset, assetSrcSet } from '../lib/asset'
import useLocale from '../hooks/useLocale'
import { home } from '../data/site'

const lineVariants = {
  hidden: { opacity: 0, y: '110%' },
  show: (i) => ({
    opacity: 1,
    y: '0%',
    transition: { duration: 1, delay: 0.2 + i * 0.14, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function HomeHero() {
  const { t } = useTranslation()
  const { loc, lp } = useLocale()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '6%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0])

  return (
    <section className="home-hero" ref={ref}>
      <motion.div className="home-hero__media" style={{ y, scale }}>
        <picture className="pic">
          <source
            media="(max-width: 767px) and (orientation: portrait)"
            type="image/jpeg"
            srcSet={asset('/img/hero-palm-villa-mobile-9x16-v2.jpg')}
            width="1125"
            height="2000"
          />
          <source
            media="(min-width: 768px) and (max-width: 1199px) and (orientation: portrait)"
            type="image/jpeg"
            srcSet={asset('/img/hero-palm-villa-tablet-3x4-v2.jpg')}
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

      <motion.div className="container home-hero__inner" style={{ opacity: fade }}>
        <div className="home-hero__copy">
          <motion.span
            className="home-hero__kicker"
            initial={typeof window === 'undefined' ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {loc(home.hero.kicker)}
          </motion.span>

          <h1 className="home-hero__title">
            {loc(home.hero.title).map((line, i) => (
              <span className="home-hero__line" key={i}>
                <motion.span
                  className="home-hero__line-inner"
                  custom={i}
                  variants={lineVariants}
                  initial={typeof window === 'undefined' ? false : 'hidden'}
                  animate="show"
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="home-hero__text"
            initial={typeof window === 'undefined' ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            {loc(home.hero.text)}
          </motion.p>
        </div>

        <motion.div
          className="home-hero__actions"
          initial={typeof window === 'undefined' ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
        >
          <Magnetic>
            <Link className="btn btn--accent btn--lg" to={lp('/contacts')}>{t('cta.start')}</Link>
          </Magnetic>
          <Magnetic>
            <Link className="btn btn--outline btn--lg" to={lp('/projects')}>{t('cta.works')}</Link>
          </Magnetic>
        </motion.div>
      </motion.div>

      <div className="home-hero__scroll" aria-hidden="true">
        <span className="home-hero__scroll-line" />
        {t('labels.scroll')}
      </div>
    </section>
  )
}

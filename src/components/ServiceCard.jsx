import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import useLocale from '../hooks/useLocale'
import Reveal from './Reveal'
import Img from './Img'

export default function ServiceCard({ service, index = 0, headingTag = 'h3' }) {
  const { t } = useTranslation()
  const { lp } = useLocale()
  const Heading = headingTag
  return (
    <Reveal as="li" className="service-card" delay={(index % 3) * 0.08}>
      <Link className="service-card__link" to={lp(`/services/${service.slug}`)}>
        <div className="service-card__media">
          <Img
            className="service-card__img"
            src={service.image}
            alt={service.title}
            sizes="(min-width:1280px) 384px, (min-width:1024px) 29vw, (min-width:768px) 44vw, calc(100vw - 42px)"
            style={service.imagePosition ? { objectPosition: service.imagePosition } : undefined}
          />
          <div className="service-card__shade" />
        </div>
        <div className="service-card__body">
          <span className="service-card__index">{String(index + 1).padStart(2, '0')}</span>
          <Heading className="service-card__title">{service.title}</Heading>
          <p className="service-card__text">{service.excerpt}</p>
          <span className="service-card__more">
            {t('cta.more')} <span className="service-card__arrow" aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
    </Reveal>
  )
}

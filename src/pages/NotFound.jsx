import { Link } from 'react-router-dom'
import PageWrap from '../components/PageWrap'
import Seo from '../components/Seo'
import useLocale from '../hooks/useLocale'

export default function NotFound() {
  const { loc, lp } = useLocale()
  const title = loc({ uk: 'Сторінку не знайдено', en: 'Page not found', ru: 'Страница не найдена', ar: 'الصفحة غير موجودة' })
  return (
    <PageWrap>
      <Seo title={`404 — ${title}`} alternates={false} robots="noindex, nofollow" canonical={false} />
      <section className="notfound">
        <div className="container notfound__inner">
          <span className="notfound__code" dir="ltr">404</span>
          <h1 className="notfound__title">{title}</h1>
          <p className="notfound__text">
            {loc({
              uk: 'Можливо, її переміщено або вона ще будується.',
              en: 'It may have moved, or it’s still under construction.',
              ru: 'Возможно, она перемещена или ещё строится.',
              ar: 'ربما تم نقل هذه الصفحة أو أنها ما زالت قيد التطوير.',
            })}
          </p>
          <Link className="btn btn--accent btn--lg" to={lp('/')}>
            {loc({ uk: 'На головну', en: 'Back home', ru: 'На главную', ar: 'العودة للرئيسية' })}
          </Link>
        </div>
      </section>
    </PageWrap>
  )
}

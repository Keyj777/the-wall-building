import { Link } from 'react-router-dom'
import PageWrap from '../components/PageWrap'
import Seo from '../components/Seo'
import useLocale from '../hooks/useLocale'

export default function NotFound() {
  const { loc, lp } = useLocale()
  const title = loc({ _k: "jsx.NotFound.L8_0", en: "Page not found" })
  return (
    <PageWrap>
      <Seo title={`404 — ${title}`} alternates={false} robots="noindex, nofollow" canonical={false} />
      <section className="notfound">
        <div className="container notfound__inner">
          <span className="notfound__code" dir="ltr">404</span>
          <h1 className="notfound__title">{title}</h1>
          <p className="notfound__text">
            {loc({ _k: "jsx.NotFound.L17_1", en: "It may have moved, or it’s still under construction." })}
          </p>
          <Link className="btn btn--accent btn--lg" to={lp('/')}>
            {loc({ _k: "jsx.NotFound.L25_2", en: "Back home" })}
          </Link>
        </div>
      </section>
    </PageWrap>
  )
}

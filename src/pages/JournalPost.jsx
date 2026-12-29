import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import NotFound from './NotFound'
import PageWrap from '../components/PageWrap'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Seo, { orgJsonLdNode } from '../components/Seo'
import Share from '../components/Share'
import ReadingProgress from '../components/ReadingProgress'
import CTA from '../components/CTA'
import useLocale from '../hooks/useLocale'
import { SITE_URL, toHtmlLangAttr } from '../lib/locale'
import { getPost, posts } from '../data/journal'

export default function JournalPost() {
  const { t } = useTranslation()
  const { lang, loc, lp } = useLocale()
  const { slug } = useParams()
  const raw = getPost(slug)
  if (!raw) return <NotFound />

  const post = loc(raw)
  const idx = posts.findIndex((p) => p.slug === slug)
  const next = loc(posts[(idx + 1) % posts.length])
  const crumbs = [{ label: t('nav.journal'), to: '/journal' }, { label: post.title }]

  return (
    <PageWrap>
      <ReadingProgress />
      <Seo
        title={post.title}
        description={post.excerpt}
        path={`/journal/${post.slug}`}
        image={post.cover}
        crumbs={crumbs}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          inLanguage: toHtmlLangAttr(lang),
          headline: post.title,
          datePublished: post.date,
          image: post.cover?.startsWith('http') ? post.cover : `${SITE_URL}${post.cover}`,
          author: orgJsonLdNode,
        }}
      />
      <PageHero
        kicker={`${post.category} · ${post.read} ${t('labels.minRead')}`}
        title={post.title}
        text={post.excerpt}
        image={post.cover}
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container article">
          {post.body.map((para, i) => (
            <Reveal as="p" className="article__p" key={i} delay={(i % 3) * 0.05}>{para}</Reveal>
          ))}

          <Reveal><Share title={post.title} /></Reveal>

          <div className="article__next">
            <span className="next-project__label">{t('sections.allPosts')}</span>
            <Link className="next-project__link" to={lp(`/journal/${next.slug}`)}>
              {next.title} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <CTA />
    </PageWrap>
  )
}

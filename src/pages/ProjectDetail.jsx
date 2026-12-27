import { useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import PageWrap from '../components/PageWrap'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Seo from '../components/Seo'
import SectionHead from '../components/SectionHead'
import Lightbox from '../components/Lightbox'
import BeforeAfter from '../components/BeforeAfter'
import Img from '../components/Img'
import Share from '../components/Share'
import ProjectCard from '../components/ProjectCard'
import CTA from '../components/CTA'
import useLocale from '../hooks/useLocale'
import { getProject, projects, projectsByCat } from '../data/projects'

export default function ProjectDetail() {
  const { t } = useTranslation()
  const { loc, lp } = useLocale()
  const { slug } = useParams()
  const [lb, setLb] = useState(null)
  const raw = getProject(slug)
  if (!raw) return <Navigate to={lp('/projects')} replace />

  const project = loc(raw)
  const idx = projects.findIndex((p) => p.slug === slug)
  const next = loc(projects[(idx + 1) % projects.length])
  const related = loc(projectsByCat(raw.cat, raw.slug).slice(0, 3))
  const crumbs = [{ label: t('nav.projects'), to: '/projects' }, { label: project.title }]

  const facts = [
    { label: loc({ uk: 'Локація', en: 'Location', ru: 'Локация', ar: 'الموقع' }), value: project.location },
    { label: loc({ uk: 'Рік', en: 'Year', ru: 'Год', ar: 'سنة الإنجاز' }), value: project.year },
    { label: loc({ uk: 'Площа', en: 'Area', ru: 'Площадь', ar: 'المساحة' }), value: project.area },
    { label: loc({ uk: 'Категорія', en: 'Category', ru: 'Категория', ar: 'التصنيف' }), value: project.tag },
  ]

  return (
    <PageWrap>
      <Seo title={project.title} description={project.summary} path={`/projects/${project.slug}`} image={project.cover} crumbs={crumbs} />
      <PageHero
        kicker={loc({ uk: 'Проєкт', en: 'Project', ru: 'Проект', ar: 'دراسة مشروع' })}
        title={project.title}
        text={project.summary}
        image={project.cover}
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container">
          <ul className="facts">
            {facts.map((f, i) => (
              <Reveal as="li" className="facts__item" key={f.label} delay={(i % 4) * 0.06}>
                <span className="facts__label">{f.label}</span>
                <span className="facts__value">{f.value}</span>
              </Reveal>
            ))}
          </ul>

          {/* Case narrative */}
          <div className="case">
            <div className="case__story">
              {project.challenge && (
                <Reveal className="case__block">
                  <span className="case__label">{loc({ uk: 'Задача', en: 'Challenge', ru: 'Задача', ar: 'التحدي الهندسي' })}</span>
                  <p className="case__text">{project.challenge}</p>
                </Reveal>
              )}
              {project.solution && (
                <Reveal className="case__block" delay={0.06}>
                  <span className="case__label">{loc({ uk: 'Рішення', en: 'Solution', ru: 'Решение', ar: 'الحل المعماري' })}</span>
                  <p className="case__text">{project.solution}</p>
                </Reveal>
              )}
              {project.result && (
                <Reveal className="case__block" delay={0.12}>
                  <span className="case__label">{loc({ uk: 'Результат', en: 'Result', ru: 'Результат', ar: 'النتيجة النهائية' })}</span>
                  <p className="case__text">{project.result}</p>
                </Reveal>
              )}
            </div>
            {project.scope && (
              <Reveal className="case__scope" delay={0.08}>
                <h3 className="case__scope-title">{loc({ uk: 'Обсяг робіт', en: 'Scope of work', ru: 'Объём работ', ar: 'نطاق الأعمال المنفذة' })}</h3>
                <ul className="case__scope-list">
                  {project.scope.map((s) => (
                    <li className="case__scope-item" key={s}>
                      <span className="case__scope-mark" aria-hidden="true">✦</span>{s}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>

          {project.quote && (
            <Reveal className="case-quote">
              <p className="case-quote__text">«{project.quote.text}»</p>
              <span className="case-quote__author">— {project.quote.author}</span>
            </Reveal>
          )}

          <Reveal><Share title={project.title} /></Reveal>

          {/* Before / after */}
          <Reveal className="ba-block">
            <span className="ba-block__label">{loc({ uk: 'До / Після', en: 'Before / After', ru: 'До / После', ar: 'قبل / بعد التنفيذ' })}</span>
            <BeforeAfter
              before={project.gallery[1]}
              after={project.gallery[0]}
              labelBefore={loc({ uk: 'До', en: 'Before', ru: 'До', ar: 'قبل' })}
              labelAfter={loc({ uk: 'Після', en: 'After', ru: 'После', ar: 'بعد' })}
            />
          </Reveal>

          {/* Gallery → click opens lightbox */}
          <div className="gallery">
            {project.gallery.map((src, i) => (
              <Reveal className={`gallery__item${i % 3 === 0 ? ' gallery__item--wide' : ''}`} key={src + i} delay={(i % 2) * 0.08}>
                <button className="gallery__btn" onClick={() => setLb(i)} aria-label={`${loc({ uk: 'Відкрити фото', en: 'Open photo', ru: 'Открыть фото', ar: 'عرض الصورة' })} ${i + 1}`}>
                  <Img className="gallery__img" src={src} alt={`${project.title} — ${i + 1}`} sizes="(min-width:768px) 50vw, 100vw" />
                  <span className="gallery__zoom" aria-hidden="true">⤢</span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Lightbox images={project.gallery} index={lb} onClose={() => setLb(null)} onIndex={setLb} />

      {related.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHead
              kicker={loc({ uk: 'Схожі роботи', en: 'Similar work', ru: 'Похожие работы', ar: 'أعمال مشابهة' })}
              title={loc({ uk: 'Інші проєкти', en: 'Other projects', ru: 'Другие проекты', ar: 'مشاريع أخرى من أعمالنا' })}
            />
            <ul className="projects-grid">
              {related.map((p) => <ProjectCard key={p.slug} project={p} />)}
            </ul>
          </div>
        </section>
      )}

      <section className="section section--alt">
        <div className="container next-project">
          <span className="next-project__label">{t('labels.nextProject')}</span>
          <Link className="next-project__link" to={lp(`/projects/${next.slug}`)}>
            {next.title} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <CTA />
    </PageWrap>
  )
}

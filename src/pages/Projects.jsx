import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import PageWrap from '../components/PageWrap'
import PageHero from '../components/PageHero'
import ProjectCard from '../components/ProjectCard'
import Stats from '../components/Stats'
import CTA from '../components/CTA'
import Seo from '../components/Seo'
import SectionHead from '../components/SectionHead'
import useLocale from '../hooks/useLocale'
import { projects, projectFilters } from '../data/projects'

const STEP = 6

export default function Projects() {
  const { loc } = useLocale()
  const [filter, setFilter] = useState('all')
  const [count, setCount] = useState(STEP)
  const filtered = projects.filter((p) => filter === 'all' || p.cat === filter)
  const visible = loc(filtered.slice(0, count))

  const changeFilter = (id) => { setFilter(id); setCount(STEP) }
  const crumbs = [{ label: loc({ uk: 'Проєкти', en: 'Projects', ru: 'Проекты', ar: 'المشاريع' }) }]

  return (
    <PageWrap>
      <Seo
        title={loc({
          uk: 'Портфоліо проєктів · Вілли й інтерʼєри в ОАЕ',
          en: 'Portfolio · Luxury Villas & Interiors in UAE',
          ru: 'Портфолио проектов · Виллы и интерьеры в Дубае',
          ar: 'معرض المشاريع · فلل وشقق فاخرة في دبي وأوروبا',
        })}
        description={loc({
          uk: 'Реалізовані вілли, пентхауси та комерційні обʼєкти в ОАЕ та Європі — портфоліо будівництва, дизайну й ремонту під ключ The Wall Building.',
          en: 'Completed luxury villas, penthouses and commercial interiors in Dubai, Abu Dhabi & Europe by The Wall Building.',
          ru: 'Реализованные виллы, апартаменты и коммерческие объекты в Дубае, Абу-Даби и Европе — портфолио студии The Wall Building.',
          ar: 'معرض أعمال الفلل الفاخرة والبنتهاوس والمساحات التجارية المنجزة في دبي وأبوظبي وأوروبا بإدارة شركة The Wall Building.',
        })}
        path="/projects"
        crumbs={crumbs}
      />
      <PageHero
        kicker={loc({ uk: 'Портфоліо', en: 'Portfolio', ru: 'Портфолио', ar: 'معرض الأعمال' })}
        title={loc({ uk: 'Проєкти, якими пишаємось', en: 'Projects we’re proud of', ru: 'Проекты, которыми гордимся', ar: 'مشاريع نفخر بإنجازها' })}
        text={loc({ uk: 'Приватні резиденції та комерційні обʼєкти в ОАЕ та Європі.', en: 'Private residences and commercial spaces in the UAE and across Europe.', ru: 'Частные резиденции и коммерческие объекты в ОАЭ и Европе.', ar: 'فلل سكنية خاصة ومساحات تجارية رائدة في الإمارات وأوروبا.' })}
        image="/img/hero-construction.jpg"
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container">
          <div className="section__top">
            <SectionHead
              kicker={loc({ uk: '700+ обʼєктів', en: '700+ projects', ru: '700+ объектов', ar: 'أكثر من 700 مشروع' })}
              title={loc({ uk: 'Кожен проєкт — окрема історія', en: 'Every project is its own story', ru: 'Каждый проект — отдельная история', ar: 'كل مشروع يحمل بصمته الهندسية الخاصة' })}
              lead={loc({
                uk: 'Від приватних резиденцій до штаб-квартир: ми відповідаємо за результат на кожному метрі.',
                en: 'From private residences to headquarters: we’re accountable for every metre.',
                ru: 'От частных резиденций до штаб-квартир: мы отвечаем за результат на каждом метре.',
                ar: 'من القصور الخاصة إلى المقار الإدارية الكبرى؛ نضمن جودة التنفيذ في كل متر مربع.',
              })}
            />
          </div>

          <div className="projects-bar">
            {loc(projectFilters).map((f) => (
              <button
                key={f.id}
                className={`projects-bar__filter${filter === f.id ? ' projects-bar__filter--active' : ''}`}
                onClick={() => changeFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <motion.ul className="projects-grid" layout>
            <AnimatePresence mode="popLayout">
              {visible.map((p) => <ProjectCard key={p.slug} project={p} />)}
            </AnimatePresence>
          </motion.ul>

          {count < filtered.length && (
            <div className="load-more">
              <button className="btn btn--outline btn--lg" onClick={() => setCount((c) => c + STEP)}>
                {loc({ uk: 'Показати ще', en: 'Show more', ru: 'Показать ещё', ar: 'عرض المزيد' })}
              </button>
            </div>
          )}
        </div>
      </section>

      <Stats />
      <CTA />
    </PageWrap>
  )
}

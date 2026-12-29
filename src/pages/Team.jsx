import PageWrap from '../components/PageWrap'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import TeamCard from '../components/TeamCard'
import Stats from '../components/Stats'
import Banner from '../components/Banner'
import CTA from '../components/CTA'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import useLocale from '../hooks/useLocale'
import { team } from '../data/team'

const culture = [
  {
    title: { _k: "jsx.Team.L15_0", en: "Craft" },
    text: { _k: "jsx.Team.L16_1", en: "We take pride in the details no one sees — the ones that hold the quality together." },
  },
  {
    title: { _k: "jsx.Team.L24_2", en: "Honesty" },
    text: { _k: "jsx.Team.L25_3", en: "Transparent budgets and realistic timelines — even when that’s inconvenient." },
  },
  {
    title: { _k: "jsx.Team.L33_4", en: "Care" },
    text: { _k: "jsx.Team.L34_5", en: "We treat a client’s project as if we were building it for ourselves." },
  },
  {
    title: { _k: "jsx.Team.L42_6", en: "Growth" },
    text: { _k: "jsx.Team.L43_7", en: "We learn, test materials and tech, and grow together." },
  },
]

export default function Team() {
  const { loc } = useLocale()
  const crumbs = [{ label: loc({ _k: "jsx.Team.L54_8", en: "Team" }) }]

  return (
    <PageWrap>
      <Seo
        title={loc({ _k: "jsx.Team.L59_9", en: "Team of Architects & Engineers" })}
        description={loc({ _k: "jsx.Team.L65_10", en: "Engineers, architects and managers who take your project from idea to keys." })}
        path="/team"
        crumbs={crumbs}
      />
      <PageHero
        kicker={loc({ _k: "jsx.Team.L75_11", en: "Team" })}
        title={loc({ _k: "jsx.Team.L76_12", en: "The people who build The Wall Building" })}
        text={loc({ _k: "jsx.Team.L82_13", en: "Engineers, architects and managers who take your project from idea to keys." })}
        image="/img/office-prohub.jpg"
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container">
          <ul className="team-grid">
            {loc(team).map((m, i) => <TeamCard key={m.name} member={m} index={i} headingTag="h2" />)}
          </ul>
        </div>
      </section>

      <Stats />

      {/* Culture / values */}
      <section className="section section--alt">
        <div className="container">
          <SectionHead
            kicker={loc({ _k: "jsx.Team.L106_14", en: "Culture" })}
            title={loc({ _k: "jsx.Team.L107_15", en: "What we believe" })}
            align="center"
          />
          <ul className="values-grid">
            {culture.map((c, i) => (
              <Reveal as="li" className="value-card" key={c.title?.en || i} delay={(i % 4) * 0.07}>
                <span className="value-card__mark" aria-hidden="true">✦</span>
                <h3 className="value-card__title">{loc(c.title)}</h3>
                <p className="value-card__text">{loc(c.text)}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Banner
        kicker={loc({ _k: "jsx.Team.L123_16", en: "Careers" })}
        title={loc({ _k: "jsx.Team.L124_17", en: "We’re looking for people who build better" })}
        text={loc({ _k: "jsx.Team.L125_18", en: "Open to engineers, site managers and designers who love what they do. Send your CV — let’s talk." })}
        btn={loc({ _k: "jsx.Team.L131_19", en: "Send your CV" })}
        to="/contacts"
      />

      <CTA />
    </PageWrap>
  )
}

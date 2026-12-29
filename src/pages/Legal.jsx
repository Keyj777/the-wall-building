import PageWrap from '../components/PageWrap'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Seo from '../components/Seo'
import useLocale from '../hooks/useLocale'

const content = {
  privacy: {
    title: { _k: "jsx.Legal.L9_0", en: "Privacy policy" },
    desc: { _k: "jsx.Legal.L15_1", en: "How we collect, use and protect your personal data." },
    sections: [
      {
        h: { _k: "jsx.Legal.L23_2", en: "What data we collect" },
        p: { _k: "jsx.Legal.L24_3", en: "Your name, phone, email and message left via the request form, plus anonymous visit statistics." },
      },
      {
        h: { _k: "jsx.Legal.L32_4", en: "How we use the data" },
        p: { _k: "jsx.Legal.L33_5", en: "Solely to contact you about your request and to improve the service. We don’t share your data with third parties for marketing." },
      },
      {
        h: { _k: "jsx.Legal.L41_6", en: "Storage and protection" },
        p: { _k: "jsx.Legal.L42_7", en: "Data is kept on secure servers and accessible only to authorised staff. We apply technical and organisational measures to protect it." },
      },
      {
        h: { _k: "jsx.Legal.L50_8", en: "Your rights" },
        p: { _k: "jsx.Legal.L51_9", en: "You can request access to, correction of, or deletion of your data by emailing us at the address in Contacts." },
      },
    ],
  },
  cookies: {
    title: { _k: "jsx.Legal.L61_10", en: "Cookie policy" },
    desc: { _k: "jsx.Legal.L67_11", en: "Which cookies we use and how to manage them." },
    sections: [
      {
        h: { _k: "jsx.Legal.L75_12", en: "What cookies are" },
        p: { _k: "jsx.Legal.L76_13", en: "Cookies are small text files stored in your browser that help the site work correctly." },
      },
      {
        h: { _k: "jsx.Legal.L84_14", en: "Which cookies we use" },
        p: { _k: "jsx.Legal.L85_15", en: "Technical ones (required for the site) and analytics ones (anonymous visit stats). Analytics only loads after your consent." },
      },
      {
        h: { _k: "jsx.Legal.L93_16", en: "Managing cookies" },
        p: { _k: "jsx.Legal.L94_17", en: "You can accept or decline analytics cookies in the consent banner, and clear them in your browser settings at any time." },
      },
    ],
  },
}

export default function Legal({ kind = 'privacy' }) {
  const { loc } = useLocale()
  const data = content[kind] || content.privacy
  const path = kind === 'cookies' ? '/cookies' : '/privacy'
  const crumbs = [{ label: loc(data.title) }]

  return (
    <PageWrap>
      <Seo title={loc(data.title)} description={loc(data.desc)} path={path} crumbs={crumbs} />
      <PageHero
        kicker={loc({ _k: "jsx.Legal.L115_18", en: "Legal" })}
        title={loc(data.title)}
        text={loc(data.desc)}
        image="/img/int-3.jpg"
        crumbs={crumbs}
      />
      <section className="section">
        <div className="container article">
          {data.sections.map((s, i) => (
            <Reveal className="legal__block" key={s.h?.en || i} delay={(i % 4) * 0.05}>
              <h2 className="legal__h">{loc(s.h)}</h2>
              <p className="article__p">{loc(s.p)}</p>
            </Reveal>
          ))}
          <p className="legal__updated">{loc({ _k: "jsx.Legal.L129_19", en: "Updated: June 2026" })}</p>
        </div>
      </section>
    </PageWrap>
  )
}

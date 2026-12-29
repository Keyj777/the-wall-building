import PageWrap from '../components/PageWrap'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import ContactForm from '../components/ContactForm'
import Seo, { orgJsonLd } from '../components/Seo'
import useLocale from '../hooks/useLocale'
import { trackContactClick } from '../lib/analytics'
import { contact, getWhatsappUrl } from '../data/site'

export default function Contacts() {
  const { lang, loc } = useLocale()
  const crumbs = [{ label: loc({ _k: "jsx.Contacts.L12_0", en: "Contacts" }) }]

  return (
    <PageWrap>
      <Seo
        title={loc({ _k: "jsx.Contacts.L17_1", en: "Contact Dubai Office · Barsha Heights" })}
        description={loc({ _k: "jsx.Contacts.L23_2", en: "Contact The Wall Building in Dubai (Office 3303, I-Rise Tower, Barsha Heights): +971 58 534 6063, email & WhatsApp for villa builds, renovation and procurement." })}
        path="/contacts"
        crumbs={crumbs}
        jsonLd={orgJsonLd}
      />
      <PageHero
        kicker={loc({ _k: "jsx.Contacts.L34_3", en: "Contacts" })}
        title={loc({ _k: "jsx.Contacts.L35_4", en: "Let’s talk about your project" })}
        text={loc({ _k: "jsx.Contacts.L36_5", en: "Leave a request or reach us directly — we’ll reply within one business day." })}
        image="/img/com-office1.jpg"
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container contacts">
          <div className="contacts__info">
            <ul className="contacts__list">
              <li className="contacts__item">
                <span className="contacts__label">{loc({ _k: "jsx.Contacts.L51_6", en: "Phone" })}</span>
                <a className="contacts__value" href={`tel:${contact.phone.replace(/\s/g, '')}`} dir="ltr" onClick={() => trackContactClick('phone', 'contacts_page')}>{contact.phone}</a>
              </li>
              <li className="contacts__item">
                <span className="contacts__label">{loc({ _k: "jsx.Contacts.L55_7", en: "Email" })}</span>
                <a className="contacts__value" href={`mailto:${contact.email}`} dir="ltr" onClick={() => trackContactClick('email', 'contacts_page')}>{contact.email}</a>
              </li>
              <li className="contacts__item">
                <span className="contacts__label">{loc({ _k: "jsx.Contacts.L59_8", en: "Address" })}</span>
                <a className="contacts__value contacts__value--address" href={contact.addressUrl} target="_blank" rel="noopener noreferrer" dir="ltr">{loc(contact.address)}</a>
              </li>
              <li className="contacts__item">
                <span className="contacts__label">{loc({ _k: "jsx.Contacts.L63_9", en: "Hours" })}</span>
                <span className="contacts__value">{loc(contact.hours)}</span>
              </li>
            </ul>

            <p className="contacts__brief">
              {loc({ _k: "jsx.Contacts.L69_10", en: "Our Dubai studio in I-Rise Tower (Barsha Heights) hosts project briefings, material sample reviews and technical procurement consultations for residences across Palm Jumeirah, Dubai Hills Estate, Emirates Hills, Saadiyat Island and European locations." })}
            </p>

            <div className="contacts__socials">
              {contact.socials.map((s) => (
                <a
                  key={s.label}
                  className="contacts__social"
                  href={s.label === 'WhatsApp' ? getWhatsappUrl(lang) : s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  onClick={() => trackContactClick(s.label.toLowerCase(), 'contacts_page')}
                >
                  <span aria-hidden="true">{s.short}</span>
                </a>
              ))}
            </div>

            <div className="contacts__map">
              <iframe
                className="contacts__map-frame"
                title={loc({ _k: "jsx.Contacts.L96_11", en: "Map — The Wall Building office in Dubai" })}
                loading="lazy"
                src="https://maps.google.com/maps?q=I-Rise+Tower,+Barsha+Heights,+Dubai,+UAE&z=16&output=embed"
              />
            </div>
          </div>

          <Reveal className="contacts__form-wrap" delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </PageWrap>
  )
}

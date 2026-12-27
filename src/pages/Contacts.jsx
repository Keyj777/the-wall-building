import PageWrap from '../components/PageWrap'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import ContactForm from '../components/ContactForm'
import Seo from '../components/Seo'
import useLocale from '../hooks/useLocale'
import { contact, getWhatsappUrl } from '../data/site'

export default function Contacts() {
  const { lang, loc } = useLocale()
  const crumbs = [{ label: loc({ uk: 'Контакти', en: 'Contacts', ru: 'Контакты', ar: 'تواصل معنا' }) }]

  return (
    <PageWrap>
      <Seo
        title={loc({ uk: 'Контакти', en: 'Contacts', ru: 'Контакты', ar: 'تواصل معنا' })}
        description={loc({
          uk: 'Звʼяжіться зі студією The Wall Building: телефон, email, адреса. Відповідаємо протягом дня.',
          en: 'Get in touch with The Wall Building: phone, email, address. We reply within a day.',
          ru: 'Свяжитесь со студией The Wall Building: телефон, email, адрес. Отвечаем в течение дня.',
          ar: 'تواصلوا مع شركة The Wall Building في دبي: الهاتف، البريد الإلكتروني، عنوان المكتب في برشا هايتس، واتساب.',
        })}
        path="/contacts"
        crumbs={crumbs}
      />
      <PageHero
        kicker={loc({ uk: 'Контакти', en: 'Contacts', ru: 'Контакты', ar: 'تواصل معنا' })}
        title={loc({ uk: 'Поговоримо про ваш проєкт', en: 'Let’s talk about your project', ru: 'Поговорим о вашем проекте', ar: 'لنناقش تفاصيل مشروعكم القادم' })}
        text={loc({
          uk: 'Залиште заявку або звʼяжіться напряму — відповімо протягом одного робочого дня.',
          en: 'Leave a request or reach us directly — we’ll reply within one business day.',
          ru: 'Оставьте заявку или свяжитесь напрямую — ответим в течение одного рабочего дня.',
          ar: 'أرسلوا طلبكم أو تواصلوا معنا مباشرة — نرد على جميع الاستفسارات خلال يوم عمل واحد.',
        })}
        image="/img/com-office1.jpg"
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container contacts">
          <div className="contacts__info">
            <ul className="contacts__list">
              <li className="contacts__item">
                <span className="contacts__label">{loc({ uk: 'Телефон', en: 'Phone', ru: 'Телефон', ar: 'رقم الهاتف' })}</span>
                <a className="contacts__value" href={`tel:${contact.phone.replace(/\s/g, '')}`} dir="ltr">{contact.phone}</a>
              </li>
              <li className="contacts__item">
                <span className="contacts__label">{loc({ uk: 'Пошта', en: 'Email', ru: 'Почта', ar: 'البريد الإلكتروني' })}</span>
                <a className="contacts__value" href={`mailto:${contact.email}`} dir="ltr">{contact.email}</a>
              </li>
              <li className="contacts__item">
                <span className="contacts__label">{loc({ uk: 'Адреса', en: 'Address', ru: 'Адрес', ar: 'عنوان المكتب' })}</span>
                <a className="contacts__value contacts__value--address" href={contact.addressUrl} target="_blank" rel="noopener noreferrer" dir="ltr">{loc(contact.address)}</a>
              </li>
              <li className="contacts__item">
                <span className="contacts__label">{loc({ uk: 'Графік', en: 'Hours', ru: 'Часы работы', ar: 'ساعات العمل' })}</span>
                <span className="contacts__value">{loc(contact.hours)}</span>
              </li>
            </ul>

            <div className="contacts__socials">
              {contact.socials.map((s) => (
                <a
                  key={s.label}
                  className="contacts__social"
                  href={s.label === 'WhatsApp' ? getWhatsappUrl(lang) : s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                >
                  {s.short}
                </a>
              ))}
            </div>

            <div className="contacts__map">
              <iframe
                className="contacts__map-frame"
                title={loc({ uk: 'Карта — офіс The Wall Building', en: 'Map — The Wall Building office', ru: 'Карта — офис The Wall Building', ar: 'خريطة موقع مكتب The Wall Building في دبي' })}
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

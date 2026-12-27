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
  const crumbs = [{ label: loc({ uk: 'Контакти', en: 'Contacts', ru: 'Контакты', ar: 'تواصل معنا' }) }]

  return (
    <PageWrap>
      <Seo
        title={loc({ uk: 'Контакти офісу в Дубаї', en: 'Contacts', ru: 'Контакты в Дубае', ar: 'تواصل معنا' })}
        description={loc({
          uk: 'Звʼяжіться зі студією The Wall Building у Дубаї (I-Rise Tower, Barsha Heights): телефон, email, WhatsApp. Відповідаємо протягом дня.',
          en: 'Get in touch with The Wall Building in Dubai (I-Rise Tower, Barsha Heights): phone, email, WhatsApp. We reply within one business day.',
          ru: 'Свяжитесь со студией The Wall Building в Дубае (I-Rise Tower, Barsha Heights): телефон, email, WhatsApp. Отвечаем в течение рабочего дня.',
          ar: 'تواصلوا مع شركة The Wall Building في دبي (برشا هايتس، برج I-Rise): الهاتف، البريد الإلكتروني، عنوان المكتب، واتساب.',
        })}
        path="/contacts"
        crumbs={crumbs}
        jsonLd={orgJsonLd}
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
                <a className="contacts__value" href={`tel:${contact.phone.replace(/\s/g, '')}`} dir="ltr" onClick={() => trackContactClick('phone', 'contacts_page')}>{contact.phone}</a>
              </li>
              <li className="contacts__item">
                <span className="contacts__label">{loc({ uk: 'Пошта', en: 'Email', ru: 'Почта', ar: 'البريد الإلكتروني' })}</span>
                <a className="contacts__value" href={`mailto:${contact.email}`} dir="ltr" onClick={() => trackContactClick('email', 'contacts_page')}>{contact.email}</a>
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

            <p className="contacts__brief">
              {loc({
                uk: 'Головний офіс у Дубаї розташований у бізнес-центрі I-Rise Tower (Barsha Heights): проводимо очні технічні наради, перегляди каталогів європейських фабрик і виїзні інспекції на обʼєкти в Palm Jumeirah, Dubai Hills Estate, Emirates Hills, Jumeirah Islands, Downtown Dubai та по всій Європі.',
                en: 'Our Dubai studio in I-Rise Tower (Barsha Heights) hosts project briefings, material sample reviews and technical procurement consultations for residences across Palm Jumeirah, Dubai Hills Estate, Emirates Hills, Saadiyat Island and European locations.',
                ru: 'Офис в Дубае расположен в деловом центре I-Rise Tower (Barsha Heights): проводим очные проектные встречи, согласование слэбов и образцов европейских фабрик, а также выездной инженерный аудит объектов в Palm Jumeirah, Dubai Hills Estate, Emirates Hills, Абу-Даби и Европе.',
                ar: 'يستقبل مكتبنا الرئيسي في برج I-Rise بمنطقة برشا هايتس في دبي اجتماعات العملاء ومراجعة عينات الخامات وجداول المواصفات لمشاريع الفلل في نخلة جميرا ودبي هيلز إستيت وتلال الإمارات وأبوظبي وأوروبا.',
              })}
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
                title={loc({ uk: 'Карта — офіс The Wall Building у Дубаї', en: 'Map — The Wall Building office in Dubai', ru: 'Карта — офис The Wall Building в Дубае', ar: 'خريطة موقع مكتب The Wall Building في دبي' })}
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

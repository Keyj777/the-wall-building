import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import useLocale from '../hooks/useLocale'
import { brand, contact, getWhatsappUrl } from '../data/site'
import { asset, assetSrcSet } from '../lib/asset'
import { trackContactClick } from '../lib/analytics'
import SocialIcon from './SocialIcon'

const SERVICE_LINKS = [
  {
    to: '/services/project-management',
    label: { uk: 'Управління проєктом', en: 'Project Management', ru: 'Управление проектом', ar: 'إدارة المشاريع الهندسية' },
  },
  {
    to: '/services/turnkey-construction',
    label: { uk: 'Будівництво під ключ', en: 'Turnkey Construction', ru: 'Строительство под ключ', ar: 'البناء والتنفيذ على المفتاح' },
  },
  {
    to: '/services/interior-design',
    label: { uk: 'Дизайн інтерʼєру', en: 'Interior Design', ru: 'Дизайн интерьера', ar: 'التصميم الداخلي الفاخر' },
  },
  {
    to: '/services/engineering',
    label: { uk: 'Інженерні системи', en: 'Engineering Systems', ru: 'Инженерные системы', ar: 'الأنظمة الهندسية' },
  },
  {
    to: '/services/supervision',
    label: { uk: 'Технічний нагляд', en: 'Technical Supervision', ru: 'Технический надзор', ar: 'الإشراف الفني والهندسي' },
  },
  {
    to: '/services/furniture',
    label: { uk: 'Виробництво меблів', en: 'Custom Furniture', ru: 'Производство мебели', ar: 'تصنيع الأثاث حسب الطلب' },
  },
  {
    to: '/services/procurement',
    label: { uk: 'Меблювання та комплектація', en: 'Furnishing & Procurement', ru: 'Меблировка и комплектация', ar: 'التأثيث والتوريد المتكامل' },
  },
]

function FooterAccordionSection({ id, title, isMobile, isOpen, onToggle, children }) {
  return (
    <div className={`footer__col footer__col--accordion${isOpen ? ' footer__col--open' : ''}`}>
      {isMobile ? (
        <button
          type="button"
          className="footer__accordion-btn"
          aria-expanded={isOpen}
          aria-controls={id}
          onClick={onToggle}
        >
          <span className="footer__col-title">{title}</span>
          <span className="footer__accordion-icon" aria-hidden="true">
            <span className="footer__accordion-bar footer__accordion-bar--h" />
            <span className="footer__accordion-bar footer__accordion-bar--v" />
          </span>
        </button>
      ) : (
        <h2 className="footer__col-title">{title}</h2>
      )}

      <div
        id={id}
        className="footer__accordion-panel"
        aria-hidden={isMobile && !isOpen ? true : undefined}
      >
        <div className="footer__accordion-inner">{children}</div>
      </div>
    </div>
  )
}

export default function Footer() {
  const { t } = useTranslation()
  const { lang, loc, lp } = useLocale()
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
  )
  const [openAcc, setOpenAcc] = useState({ company: false, services: false })

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const sync = (ev) => {
      setIsMobile(ev.matches)
      if (!ev.matches) setOpenAcc({ company: false, services: false })
    }
    setIsMobile(mq.matches)
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const year = new Date().getFullYear()
  const whatsappSocial = {
    label: 'WhatsApp',
    href: getWhatsappUrl(lang),
  }
  const telegramSocial = contact.socials.find((s) => s.label === 'Telegram') || {
    label: 'Telegram',
    href: 'https://t.me/The_Wall_Building',
  }
  const footerSocials = [whatsappSocial, telegramSocial]

  const companyLinks = [
    { to: '/about', label: t('footer.aboutUs') },
    { to: '/projects', label: t('footer.projects') },
    { to: '/team', label: t('footer.ourTeam') },
    { to: '/journal', label: t('footer.journal') },
    { to: '/procurement', label: t('footer.procurement') },
    { to: '/brands', label: t('footer.brandsFactories') },
    { to: '/contacts', label: t('nav.contacts') },
  ]

  const toggleSection = (key) => {
    setOpenAcc((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <footer className="footer">
      <div className="footer__glow" aria-hidden="true" />

      <div className="container footer__top">
        {/* Column 01: Brand emblem, description, socials & Dubai Skyline */}
        <div className="footer__col footer__col--brand">
          <Link to={lp('/')} className="footer__logo" dir="ltr" aria-label={`${brand.name} — ${t('nav.home')}`}>
            <img
              className="footer__logo-mark"
              src={asset('/img/brand-emblem.svg')}
              alt=""
              width={30}
              height={50}
              decoding="async"
              aria-hidden="true"
            />
            <span className="footer__logo-text">
              {brand.name}<span className="footer__logo-dot">.</span>
            </span>
          </Link>

          <p className="footer__desc">{t('footer.description')}</p>

          <div className="footer__brand-media">
            <div className="footer__socials">
              {footerSocials.map((s) => (
                <a
                  key={s.label}
                  className="footer__social"
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  onClick={() => trackContactClick(s.label.toLowerCase(), 'footer')}
                >
                  <SocialIcon label={s.label} />
                </a>
              ))}
            </div>
            <div className="footer__skyline-wrap" aria-hidden="true">
              <picture className="pic">
                <source
                  type="image/avif"
                  srcSet={assetSrcSet('/img/dubai-skyline-v1-420.avif 420w, /img/dubai-skyline-v1-840.avif 840w')}
                  sizes="(max-width: 767px) 260px, 340px"
                />
                <source
                  type="image/webp"
                  srcSet={assetSrcSet('/img/dubai-skyline-v1-420.webp 420w, /img/dubai-skyline-v1-840.webp 840w')}
                  sizes="(max-width: 767px) 260px, 340px"
                />
                <img
                  className="footer__skyline"
                  src={asset('/img/dubai-skyline-v1.webp')}
                  alt=""
                  width={1867}
                  height={505}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </div>
          </div>
        </div>

        {/* Column 02: Company navigation (Accordion on mobile) */}
        <FooterAccordionSection
          id="footer-panel-company"
          title={t('footer.company')}
          isMobile={isMobile}
          isOpen={openAcc.company}
          onToggle={() => toggleSection('company')}
        >
          <ul className="footer__list">
            {companyLinks.map((item) => (
              <li key={item.to}>
                <Link
                  className="footer__link"
                  to={lp(item.to)}
                  tabIndex={isMobile && !openAcc.company ? -1 : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </FooterAccordionSection>

        {/* Column 03: Services navigation (Accordion on mobile) */}
        <FooterAccordionSection
          id="footer-panel-services"
          title={t('footer.services')}
          isMobile={isMobile}
          isOpen={openAcc.services}
          onToggle={() => toggleSection('services')}
        >
          <ul className="footer__list">
            {SERVICE_LINKS.map((item) => (
              <li key={item.to}>
                <Link
                  className="footer__link"
                  to={lp(item.to)}
                  tabIndex={isMobile && !openAcc.services ? -1 : undefined}
                >
                  {loc(item.label)}
                </Link>
              </li>
            ))}
          </ul>
        </FooterAccordionSection>

        {/* Column 04: Contacts + Get an Estimate CTA */}
        <div className="footer__col footer__col--contacts">
          <h2 className="footer__col-title">{t('footer.contacts')}</h2>

          <div className="footer__contacts">
            <a
              className="footer__contact-row footer__contact-row--strong"
              href={`tel:${contact.phone.replace(/\s/g, '')}`}
              onClick={() => trackContactClick('phone', 'footer')}
            >
              <svg className="footer__contact-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span dir="ltr">{contact.phone}</span>
            </a>

            <a
              className="footer__contact-row footer__contact-row--strong"
              href={`mailto:${contact.email}`}
              onClick={() => trackContactClick('email', 'footer')}
            >
              <svg className="footer__contact-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
                <path d="m3.5 6 8.5 6.5L20.5 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span dir="ltr">{contact.email}</span>
            </a>

            <a
              className="footer__contact-row footer__contact-row--address"
              href={contact.addressUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className="footer__contact-icon footer__contact-icon--pin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M20 10c0 5-8 11.5-8 11.5S4 15 4 10a8 8 0 1 1 16 0Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="10" r="2.6" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              <span className="footer__address" dir="ltr">
                <span className="footer__address-line1">Office 3303, I-Rise Tower</span>
                <span className="footer__address-line2">Barsha Heights, Dubai, UAE</span>
              </span>
            </a>
          </div>

          <Link className="footer__cta" to={lp('/estimate')}>
            <span>{t('footer.estimateCta')}</span>
            <svg className="footer__cta-arrow" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M6 14 14 6M8 6h6v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Bottom legal & copyright panel */}
      <div className="container footer__bottom-wrap">
        <div className="footer__divider" aria-hidden="true" />
        <div className="footer__bottom">
          <p className="footer__copy">
            <bdi dir="ltr">© {year} {brand.name}</bdi> · {t('footer.rights')}
          </p>

          <div className="footer__bottom-right">
            <nav className="footer__legal" aria-label={t('footer.legal')}>
              <Link className="footer__legal-link" to={lp('/guarantees')}>{t('footer.guarantees')}</Link>
              <span className="footer__legal-sep" aria-hidden="true">|</span>
              <Link className="footer__legal-link" to={lp('/privacy')}>{t('footer.privacy')}</Link>
              <span className="footer__legal-sep" aria-hidden="true">|</span>
              <Link className="footer__legal-link" to={lp('/cookies')}>{t('footer.cookies')}</Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}

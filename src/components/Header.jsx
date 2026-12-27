import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { brand, nav, contact } from '../data/site'
import { asset } from '../lib/asset'
import { trackContactClick } from '../lib/analytics'
import useLocale from '../hooks/useLocale'
import LanguageToggle from './LanguageToggle'
import useFocusTrap from '../hooks/useFocusTrap'

export default function Header() {
  const { t } = useTranslation()
  const { lp } = useLocale()
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const navRef = useRef(null)
  useFocusTrap(navRef, open)

  // Always close mobile navigation when route changes (Back/Forward, logo click, etc.).
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header className={`header${scrolled ? ' header--scrolled' : ''}${open ? ' header--open' : ''}`}>
      <div className="header__inner container">
        <Link
          to={lp('/')}
          className="header__logo"
          dir="ltr"
          aria-label={`${brand.name} — ${t('nav.home')}`}
          onClick={() => setOpen(false)}
        >
          <img
            className="header__logo-mark"
            src={asset('/img/header-logo.svg')}
            alt=""
            width={29}
            height={56}
            decoding="async"
            aria-hidden="true"
          />
          <span className="header__logo-text">
            {brand.name}<span className="header__logo-dot">.</span>
          </span>
        </Link>

        <nav ref={navRef} className={`header__nav${open ? ' header__nav--open' : ''}`} aria-label={t('labels.mainNav')}>
          <ul className="header__list">
            {nav.map((item) => (
              <li key={item.to} className="header__item">
                <NavLink
                  to={lp(item.to)}
                  className={({ isActive }) => `header__link${isActive ? ' header__link--active' : ''}`}
                  onClick={() => setOpen(false)}
                >
                  {t(`nav.${item.key}`)}
                </NavLink>
              </li>
            ))}
          </ul>
          <a
            className="header__nav-phone"
            href={`tel:${contact.phone.replace(/\s/g, '')}`}
            dir="ltr"
            onClick={() => trackContactClick('phone', 'header')}
          >
            {contact.phone}
          </a>
        </nav>

        <div className="header__actions">
          <LanguageToggle className="header__lang" />
          <button
            className={`burger${open ? ' burger--active' : ''}`}
            aria-label={t('labels.menu')}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  )
}

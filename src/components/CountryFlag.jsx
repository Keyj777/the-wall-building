/**
 * Crisp inline vector flags for supported international geography countries.
 * Avoids OS emoji inconsistency and keeps sizing sharp at small scales.
 */
export default function CountryFlag({ code, className = 'faq__geo-flag' }) {
  switch (code) {
    case 'ae':
      return (
        <svg className={className} viewBox="0 0 24 16" width="22" height="15" aria-hidden="true">
          <rect x="6" y="0" width="18" height="5.34" fill="#00732f" />
          <rect x="6" y="5.33" width="18" height="5.34" fill="#ffffff" />
          <rect x="6" y="10.66" width="18" height="5.34" fill="#111114" />
          <rect x="0" y="0" width="6.2" height="16" fill="#ce1126" />
          <rect x="0.25" y="0.25" width="23.5" height="15.5" rx="1.5" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="0.5" />
        </svg>
      )
    case 'es':
      return (
        <svg className={className} viewBox="0 0 24 16" width="22" height="15" aria-hidden="true">
          <rect x="0" y="0" width="24" height="4" fill="#aa151b" />
          <rect x="0" y="4" width="24" height="8" fill="#f1bf00" />
          <rect x="0" y="12" width="24" height="4" fill="#aa151b" />
          <rect x="5" y="5.6" width="2.4" height="4.8" rx="0.8" fill="#aa151b" opacity="0.85" />
          <rect x="0.25" y="0.25" width="23.5" height="15.5" rx="1.5" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="0.5" />
        </svg>
      )
    case 'ch':
      return (
        <svg className={className} viewBox="0 0 24 16" width="22" height="15" aria-hidden="true">
          <rect x="4" y="0" width="16" height="16" rx="2" fill="#d52b1e" />
          <rect x="10.6" y="3.2" width="2.8" height="9.6" fill="#ffffff" />
          <rect x="7.2" y="6.6" width="9.6" height="2.8" fill="#ffffff" />
          <rect x="4.25" y="0.25" width="15.5" height="15.5" rx="1.75" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="0.5" />
        </svg>
      )
    case 'cz':
      return (
        <svg className={className} viewBox="0 0 24 16" width="22" height="15" aria-hidden="true">
          <rect x="0" y="0" width="24" height="8" fill="#ffffff" />
          <rect x="0" y="8" width="24" height="8" fill="#d7141a" />
          <polygon points="0,0 12,8 0,16" fill="#11457e" />
          <rect x="0.25" y="0.25" width="23.5" height="15.5" rx="1.5" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="0.5" />
        </svg>
      )
    case 'pl':
      return (
        <svg className={className} viewBox="0 0 24 16" width="22" height="15" aria-hidden="true">
          <rect x="0" y="0" width="24" height="8" fill="#ffffff" />
          <rect x="0" y="8" width="24" height="8" fill="#dc143c" />
          <rect x="0.25" y="0.25" width="23.5" height="15.5" rx="1.5" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="0.5" />
        </svg>
      )
    default:
      return null
  }
}

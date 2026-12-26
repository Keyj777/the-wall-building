/**
 * Pure vector architectural line-art illustration of the Dubai Skyline
 * featuring modern Dubai high-rises, Burj Khalifa and Burj Al Arab in thin
 * Champagne Gold contour strokes (transparent background, no solid fills).
 * Subtle contour draw-in triggers once when entering the viewport.
 */
export default function DubaiSkyline({ visible = false }) {
  return (
    <svg
      className={`footer__skyline${visible ? ' footer__skyline--visible' : ''}`}
      viewBox="0 0 360 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="twbSkylineStroke" x1="0" y1="56" x2="360" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#c2b184" stopOpacity="0.35" />
          <stop offset="16%" stopColor="#c2b184" stopOpacity="0.92" />
          <stop offset="56%" stopColor="#e6cda0" stopOpacity="1" />
          <stop offset="88%" stopColor="#c2b184" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#c2b184" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="twbSkylineBase" x1="0" y1="106" x2="360" y2="106" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#c2b184" stopOpacity="0" />
          <stop offset="14%" stopColor="#c2b184" stopOpacity="0.85" />
          <stop offset="86%" stopColor="#c2b184" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#c2b184" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Architectural horizon baseline fading smoothly toward both edges */}
      <path
        className="skyline-path skyline-path--base"
        pathLength="1"
        d="M4 106 H356"
        stroke="url(#twbSkylineBase)"
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Left Dubai Marina & Downtown architectural silhouettes */}
      <path
        className="skyline-path skyline-path--main"
        pathLength="1"
        d="M22 106 V90 H32 V83 H42 V106
           M45 106 V70 H51 V64 H57 V106
           M61 106 V58 L67 52 L75 56 V106
           M79 106 V80 H92 V106
           M95 106 V56 L108 49 V106
           M112 106 V68 H124 V106
           M127 106 V48 H131 V43 H139 V48 H143 V106
           M147 106 V60 L153 54 H160 V106
           M164 106 V72 H174 V106"
        stroke="url(#twbSkylineStroke)"
        strokeWidth="1.05"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Burj Khalifa — unmistakable Y-setback silhouette soaring cleanly above skyline */}
      <path
        className="skyline-path skyline-path--hero"
        pathLength="1"
        d="M178 106 V92 H184 V80 H189 V68 H193.5 V55 H197 V43 H199.5 V31 H201.5 V20 L203 7.5
           L204.5 20 V31 H206.5 V43 H209 V55 H212.5 V68 H217 V80 H222 V92 H228 V106"
        stroke="url(#twbSkylineStroke)"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Right-side contemporary skyscrapers & Emirates/coastal silhouettes */}
      <path
        className="skyline-path skyline-path--main"
        pathLength="1"
        d="M232 106 V67 H245 V106
           M249 106 V56 L261 48 V106
           M265 106 V69 H278 V106
           M282 106 V82 H292 V106"
        stroke="url(#twbSkylineStroke)"
        strokeWidth="1.05"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Burj Al Arab — outer sail contour, mast, and cantilevered helipad */}
      <path
        className="skyline-path skyline-path--hero"
        pathLength="1"
        d="M297 106 V27
           M293 31 H302
           M297 41 H291 L297 44
           M297 34 C317 44 333 74 328 106
           M332 106 C337 78 327 49 306 36"
        stroke="url(#twbSkylineStroke)"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Fine internal architectural ribs & structural mullions */}
      <path
        className="skyline-path skyline-path--detail"
        pathLength="1"
        d="M51 70 V106
           M68 54 V106
           M101 53 V106
           M135 45 V106
           M154 55 V106
           M193.5 68 V106
           M199.5 43 V106
           M203 20 V106
           M206.5 43 V106
           M212.5 68 V106
           M255 53 V106
           M297 56 Q315 56 327 59
           M297 71 Q318 71 330 74
           M297 86 Q318 86 330 89"
        stroke="url(#twbSkylineStroke)"
        strokeWidth="0.72"
        strokeOpacity="0.58"
        strokeLinecap="round"
      />
    </svg>
  )
}

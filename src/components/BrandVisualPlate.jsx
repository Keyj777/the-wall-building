import useLocale from '../hooks/useLocale'

const DISCIPLINE_SHAPES = {
  kitchens: (
    <g stroke="currentColor" strokeWidth="1.2" fill="none">
      <rect x="44" y="66" width="212" height="58" rx="3" />
      <rect x="58" y="34" width="184" height="22" rx="2" strokeOpacity="0.65" />
      <line x1="44" y1="95" x2="256" y2="95" strokeOpacity="0.4" />
      <line x1="114" y1="66" x2="114" y2="124" strokeOpacity="0.4" />
      <line x1="186" y1="66" x2="186" y2="124" strokeOpacity="0.4" />
      <path d="M90 66 v-12 c0-4 12-4 12 0" strokeOpacity="0.85" />
    </g>
  ),
  lighting: (
    <g stroke="currentColor" strokeWidth="1.2" fill="none">
      <line x1="150" y1="18" x2="150" y2="54" strokeOpacity="0.5" />
      <ellipse cx="150" cy="68" rx="54" ry="12" />
      <ellipse cx="150" cy="90" rx="36" ry="8" strokeOpacity="0.7" />
      <circle cx="150" cy="112" r="10" strokeOpacity="0.85" />
      <path d="M102 82 L76 132 M198 82 L224 132" strokeDasharray="3 4" strokeOpacity="0.35" />
    </g>
  ),
  sanitaryware: (
    <g stroke="currentColor" strokeWidth="1.2" fill="none">
      <path d="M84 96 h132 l-10 30 H94 Z" />
      <path d="M122 96 v-28 c0-16 28-16 28 0 v8" strokeWidth="1.4" />
      <line x1="150" y1="42" x2="150" y2="62" strokeOpacity="0.55" />
      <circle cx="178" cy="84" r="6" />
      <line x1="60" y1="126" x2="240" y2="126" strokeOpacity="0.35" />
    </g>
  ),
  hardware: (
    <g stroke="currentColor" strokeWidth="1.2" fill="none">
      <rect x="46" y="42" width="128" height="76" rx="2" strokeOpacity="0.55" />
      <rect x="94" y="64" width="148" height="28" rx="2" />
      <circle cx="122" cy="78" r="7" />
      <line x1="138" y1="78" x2="226" y2="78" strokeDasharray="4 3" strokeOpacity="0.6" />
      <path d="M72 42 L94 64 M72 118 L94 92" strokeOpacity="0.35" />
    </g>
  ),
  stone: (
    <g stroke="currentColor" strokeWidth="1.2" fill="none">
      <polygon points="56,118 112,44 244,44 188,118" />
      <polygon points="74,132 130,58 256,58 200,132" strokeOpacity="0.45" />
      <path d="M82 96 Q128 74 168 88 T224 58" strokeOpacity="0.6" />
      <path d="M100 108 Q152 90 198 104" strokeOpacity="0.4" />
    </g>
  ),
  wardrobe: (
    <g stroke="currentColor" strokeWidth="1.2" fill="none">
      <rect x="48" y="34" width="204" height="96" rx="2" />
      <line x1="100" y1="34" x2="100" y2="130" strokeOpacity="0.6" />
      <line x1="150" y1="34" x2="150" y2="130" />
      <line x1="202" y1="34" x2="202" y2="130" strokeOpacity="0.6" />
      <line x1="100" y1="62" x2="150" y2="62" strokeOpacity="0.45" />
      <line x1="100" y1="90" x2="150" y2="90" strokeOpacity="0.45" />
      <line x1="202" y1="74" x2="252" y2="74" strokeOpacity="0.45" />
    </g>
  ),
  facades: (
    <g stroke="currentColor" strokeWidth="1.2" fill="none">
      <rect x="40" y="32" width="220" height="98" rx="2" />
      <line x1="95" y1="32" x2="95" y2="130" />
      <line x1="150" y1="32" x2="150" y2="130" />
      <line x1="205" y1="32" x2="205" y2="130" />
      <path d="M112 52 l22 -14 m0 0 l-18 28" strokeOpacity="0.4" />
      <path d="M168 58 l22 -14 m0 0 l-18 28" strokeOpacity="0.4" />
    </g>
  ),
  smart: (
    <g stroke="currentColor" strokeWidth="1.2" fill="none">
      <rect x="86" y="36" width="128" height="88" rx="6" />
      <rect x="102" y="52" width="96" height="56" rx="2" strokeOpacity="0.45" />
      <circle cx="130" cy="80" r="14" />
      <circle cx="174" cy="68" r="5" />
      <circle cx="174" cy="92" r="5" />
    </g>
  ),
  climate: (
    <g stroke="currentColor" strokeWidth="1.2" fill="none">
      <rect x="46" y="48" width="208" height="62" rx="3" />
      <line x1="62" y1="68" x2="238" y2="68" />
      <line x1="62" y1="79" x2="238" y2="79" />
      <line x1="62" y1="90" x2="238" y2="90" />
      <path d="M88 122 Q118 112 150 122 T212 122" strokeDasharray="3 3" strokeOpacity="0.55" />
    </g>
  ),
  living: (
    <g stroke="currentColor" strokeWidth="1.2" fill="none">
      <rect x="46" y="68" width="208" height="44" rx="4" />
      <rect x="46" y="52" width="28" height="60" rx="3" />
      <rect x="226" y="52" width="28" height="60" rx="3" />
      <rect x="74" y="48" width="152" height="20" rx="3" strokeOpacity="0.7" />
      <line x1="150" y1="68" x2="150" y2="112" strokeOpacity="0.4" />
      <line x1="58" y1="112" x2="58" y2="124" />
      <line x1="242" y1="112" x2="242" y2="124" />
    </g>
  ),
}

function pickDisciplineKey(catSlug = '') {
  if (['kitchens', 'home-appliances'].includes(catSlug)) return 'kitchens'
  if (['lighting'].includes(catSlug)) return 'lighting'
  if (['sanitaryware', 'plumbing-water', 'pools-spa'].includes(catSlug)) return 'sanitaryware'
  if (['furniture-hardware', 'door-hardware'].includes(catSlug)) return 'hardware'
  if (['stone-surfaces', 'tiles-porcelain', 'parquet-flooring', 'construction-materials', 'decorative-coatings'].includes(catSlug)) return 'stone'
  if (['dressing-systems', 'doors-partitions'].includes(catSlug)) return 'wardrobe'
  if (['windows-facades'].includes(catSlug)) return 'facades'
  if (['smart-home', 'electrical', 'audio-home-cinema'].includes(catSlug)) return 'smart'
  if (['hvac'].includes(catSlug)) return 'climate'
  return 'living'
}

export function BrandPlateSprite() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden', pointerEvents: 'none' }}
    >
      <defs>
        {Object.entries(DISCIPLINE_SHAPES).map(([key, shape]) => (
          <g id={`twb-plate-${key}`} key={key}>
            <line x1="22" y1="22" x2="278" y2="22" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.22" />
            <line x1="22" y1="138" x2="278" y2="138" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.22" />
            {shape}
          </g>
        ))}
      </defs>
    </svg>
  )
}

export default function BrandVisualPlate({
  brand,
  variant = 'card', // 'card' | 'hero' | 'panel-1' | 'panel-2' | 'panel-3'
  caption = '',
  className = '',
  useSprite = false,
}) {
  const { loc } = useLocale()
  const catSlug = brand?.category || brand?.categories?.[0] || 'premium-furniture'
  const disciplineKey = pickDisciplineKey(catSlug)
  const schematic = DISCIPLINE_SHAPES[disciplineKey] || DISCIPLINE_SHAPES.living

  const ariaLabel = loc({
    uk: `Архітектурний профіль комплектації ${brand?.name || ''}`,
    en: `Architectural specification profile for ${brand?.name || ''}`,
    ru: `Архитектурный профиль комплектации ${brand?.name || ''}`,
    ar: `الملف المعماري والتقني للعلامة ${brand?.name || ''}`,
  })

  const queueTag = loc({
    uk: variant === 'panel-1' ? 'Композиційний сценарій · ОАЕ' : variant === 'panel-2' ? 'Специфікація матеріалів і вузлів' : variant === 'panel-3' ? 'Монтаж та сервісна інтеграція' : 'Специфікація · ОАЕ',
    en: variant === 'panel-1' ? 'Spatial Composition · UAE' : variant === 'panel-2' ? 'Material & Technical Tolerance' : variant === 'panel-3' ? 'Site Fit-Out & MEP Plan' : 'Architectural Spec · UAE',
    ru: variant === 'panel-1' ? 'Пространственный сценарий · ОАЭ' : variant === 'panel-2' ? 'Материалы и технические узлы' : variant === 'panel-3' ? 'Интеграция в стройку под ключ' : 'Спецификация · ОАЭ',
    ar: variant === 'panel-1' ? 'التنسيق المكاني · الإمارات' : variant === 'panel-2' ? 'المواد والدقة الهندسية' : variant === 'panel-3' ? 'التكامل الهندسي في الموقع' : 'مواصفات التوريد · الإمارات',
  })

  const isPanel = variant.startsWith('panel-')
  const isHero = variant === 'hero'

  return (
    <div
      className={`brand-plate brand-plate--${variant}${className ? ` ${className}` : ''}`}
      role={isHero ? undefined : 'img'}
      aria-label={isHero ? undefined : ariaLabel}
      aria-hidden={isHero ? 'true' : undefined}
    >
      <div className="brand-plate__grid" aria-hidden="true" />
      <div className="brand-plate__corners" aria-hidden="true" />

      {!isHero && (
        <div className="brand-plate__inner">
          <div className="brand-plate__top">
            <span className="brand-plate__code" dir="ltr">REF · {brand?.code || '00'}</span>
            {brand?.founded && (
              <span className="brand-plate__founded" dir="ltr">EST. {brand.founded}</span>
            )}
          </div>

          <svg className="brand-plate__svg" viewBox="0 0 300 156" fill="none" aria-hidden="true">
            {useSprite ? (
              <use href={`#twb-plate-${disciplineKey}`} />
            ) : (
              <>
                <line x1="22" y1="22" x2="278" y2="22" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.22" />
                <line x1="22" y1="138" x2="278" y2="138" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.22" />
                {schematic}
              </>
            )}
          </svg>

          <div className="brand-plate__bottom">
            <span className="brand-plate__badge">
              {isPanel && caption ? caption : queueTag}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}

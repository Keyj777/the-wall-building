import Reveal from './Reveal'
import Img from './Img'
import { getInitials } from '../lib/initials'

export default function TeamCard({ member, index = 0, headingTag = 'h3' }) {
  const Heading = headingTag
  return (
    <Reveal as="li" className="team-card" delay={(index % 3) * 0.08}>
      <div className="team-card__media">
        {member.photo ? (
          <Img className="team-card__img" src={member.photo} alt={member.name} sizes="(min-width:1280px) 384px, (min-width:1024px) 29vw, (min-width:480px) 44vw, calc(100vw - 42px)" />
        ) : (
          <div className="team-card__monogram" aria-hidden="true">
            <span className="team-card__monogram-index">{String(index + 1).padStart(2, '0')}</span>
            <span className="team-card__monogram-ring">{getInitials(member.name)}</span>
          </div>
        )}
      </div>
      <div className="team-card__body">
        <Heading className="team-card__name">{member.name}</Heading>
        <span className="team-card__role">{member.role}</span>
      </div>
    </Reveal>
  )
}

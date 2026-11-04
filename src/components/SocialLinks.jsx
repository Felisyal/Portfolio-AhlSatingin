// Renders a row of round logo links (GitHub, LinkedIn, Email) picked by id from content.socials.
import { Mail } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { FaLinkedinIn } from 'react-icons/fa6'
import content from '../content.js'
import './SocialLinks.css'

const ICONS = {
  github: SiGithub,
  linkedin: FaLinkedinIn,
  email: Mail,
}

export default function SocialLinks({ ids, className = '' }) {
  const links = ids
    .map((id) => content.socials.find((social) => social.id === id))
    .filter(Boolean)

  return (
    <ul className={'social-links ' + className}>
      {links.map((social) => {
        const Icon = ICONS[social.id]
        const isExternal = social.href.startsWith('http')
        return (
          <li key={social.id}>
            <a
              className="social-link"
              href={social.href}
              aria-label={social.label}
              title={social.label}
              {...(isExternal ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              {Icon && <Icon size={18} aria-hidden="true" />}
            </a>
          </li>
        )
      })}
    </ul>
  )
}

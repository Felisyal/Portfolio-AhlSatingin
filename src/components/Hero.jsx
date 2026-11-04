// Renders the hero: greeting, big headline, subtitle, buttons, and the framed portrait.
import { ArrowRight, Mail } from 'lucide-react'
import content, { asset } from '../content.js'
import SmartImage from './SmartImage.jsx'
import SocialLinks from './SocialLinks.jsx'
import './Hero.css'

export default function Hero() {
  const { hero } = content

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-silk" aria-hidden="true">
        <span className="silk-blob silk-1" />
        <span className="silk-blob silk-2" />
        <span className="silk-blob silk-3" />
      </div>

      <div className="container hero-inner">
        <div className="hero-text">
          <p className="hero-greeting">{hero.greeting}</p>
          <h1 id="hero-title" className="hero-headline">
            <span>{hero.headlineLine1}</span>
            <span>{hero.headlineLine2}</span>
          </h1>
          <p className="hero-subtitle">{hero.subtitle}</p>
          <SocialLinks ids={hero.socialLinks} className="hero-socials" />

          <div className="hero-buttons">
            <a className="btn btn-primary" href={'mailto:' + content.email}>
              <Mail size={17} aria-hidden="true" />
              {hero.primaryButton}
            </a>
            <a className="btn btn-secondary" href="#projects">
              {hero.secondaryButton}
              <ArrowRight className="btn-arrow" size={17} aria-hidden="true" />
            </a>
          </div>

          <p className="hero-meta">{hero.meta}</p>
        </div>

        <div className="hero-photo">
          <div className={'photo-frame' + (content.photoGrayscale ? ' is-grayscale' : '')}>
            <SmartImage
              src={asset(hero.photo)}
              alt={hero.photoAlt}
              initials={content.initials}
              className="photo-img"
              width="800"
              height="800"
              fetchpriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

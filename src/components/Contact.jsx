// Renders the Contact section: big headline, email button, resume download, and social icons.
import { Download, Mail } from 'lucide-react'
import content, { asset } from '../content.js'
import useReveal from '../hooks/useReveal.js'
import SocialLinks from './SocialLinks.jsx'
import './Contact.css'

export default function Contact() {
  const { contact } = content
  const revealRef = useReveal()

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div ref={revealRef} className="container contact-inner reveal">
        <h2 id="contact-title" className="section-title">{contact.title}</h2>
        <p className="section-subtitle">{contact.copy}</p>

        <div className="contact-buttons">
          <a className="btn btn-primary" href={'mailto:' + content.email}>
            <Mail size={17} aria-hidden="true" />
            {contact.emailButton}
          </a>
          <a className="btn btn-secondary" href={asset(contact.resume)} download>
            {contact.resumeButton}
            <Download size={17} aria-hidden="true" />
          </a>
        </div>

        <SocialLinks ids={contact.socialLinks} className="contact-socials" />

        <p className="contact-email">{content.email}</p>
      </div>
    </section>
  )
}

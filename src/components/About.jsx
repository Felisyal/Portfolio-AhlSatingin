// Renders the About section: a short paragraph plus Education, Certification, and Languages lists.
import content from '../content.js'
import useReveal from '../hooks/useReveal.js'
import Gallery from './Gallery.jsx'
import './About.css'

export default function About() {
  const { about } = content
  const revealRef = useReveal()

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div ref={revealRef} className="container about-inner reveal">
        <div className="about-intro">
          <h2 id="about-title" className="section-title">{about.title}</h2>
          <p className="about-paragraph">{about.paragraph}</p>
        </div>

        <div className="about-lists">
          <div className="about-block">
            <h3 className="about-heading">Education</h3>
            <ul className="about-list">
              {about.education.map((item) => (
                <li key={item.school}>
                  <p className="about-item-title">{item.school}</p>
                  <p className="about-item-detail">{item.detail}</p>
                  {item.note && <p className="about-item-note">{item.note}</p>}
                </li>
              ))}
            </ul>
          </div>

          <div className="about-block">
            <h3 className="about-heading">Certification</h3>
            <ul className="about-list">
              {about.certifications.map((item) => (
                <li key={item.name}>
                  <p className="about-item-title">{item.name}</p>
                  <p className="about-item-detail">{item.detail}</p>
                  {item.image && (
                    <Gallery images={[item.image]} title="Certificate" className="about-cert-image" />
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="about-block">
            <h3 className="about-heading">Languages</h3>
            <ul className="about-languages">
              {about.languages.map((item) => (
                <li key={item.name}>
                  <span className="about-item-title">{item.name}</span>
                  <span className="about-item-detail">{item.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

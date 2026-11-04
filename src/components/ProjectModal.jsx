// Renders the project details window: demo, overview, objectives, key features, results, stack, gallery.
import { useEffect, useRef } from 'react'
import { ExternalLink, X } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import MediaPlayer from './MediaPlayer.jsx'
import Gallery from './Gallery.jsx'
import { BoldText, getInitials, shortTitle } from './projectText.jsx'
import './ProjectModal.css'

function DetailSection({ title, children }) {
  return (
    <section className="modal-section">
      <h3 className="modal-section-title">{title}</h3>
      {children}
    </section>
  )
}

function BulletList({ items }) {
  return (
    <ul className="modal-list">
      {items.map((item) => (
        <li key={item}>
          <BoldText text={item} />
        </li>
      ))}
    </ul>
  )
}

export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null)
  const details = project.details || {}
  const name = shortTitle(project.title)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  const close = () => dialogRef.current.close()

  return (
    <dialog
      ref={dialogRef}
      className="project-modal"
      aria-labelledby="project-modal-title"
      // Only react to this dialog closing (React also passes up close events from the gallery lightbox).
      onClose={(event) => event.target === event.currentTarget && onClose()}
      onClick={(event) => {
        // Clicking the dimmed backdrop closes the window.
        if (event.target === event.currentTarget) close()
      }}
    >
      <div className="modal-panel">
        <header className="modal-header">
          <div>
            {project.badge && <p className="project-badge">{project.badge}</p>}
            <h2 id="project-modal-title" className="modal-title">{project.title}</h2>
            <p className="modal-role">{project.role}</p>
          </div>
          <button type="button" className="modal-close" onClick={close} aria-label="Close project details">
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        <div className="modal-media">
          <MediaPlayer
            title={name}
            initials={getInitials(project.title)}
            video={project.video}
            poster={project.poster}
            youtube={project.youtube}
          />
        </div>

        <div className="modal-body">
          <DetailSection title="Overview">
            <p className="modal-text">{details.overview || project.description}</p>
          </DetailSection>

          {details.objectives && details.objectives.length > 0 && (
            <DetailSection title="Objectives">
              <BulletList items={details.objectives} />
            </DetailSection>
          )}

          {details.features && details.features.length > 0 && (
            <DetailSection title="Key features">
              <BulletList items={details.features} />
            </DetailSection>
          )}

          <DetailSection title="Results">
            <BulletList items={project.results} />
          </DetailSection>

          <DetailSection title="Tech stack">
            <ul className="project-tags modal-tags">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </DetailSection>

          {project.gallery && project.gallery.length > 0 && (
            <DetailSection title="Gallery">
              <Gallery images={project.gallery} title={name} />
            </DetailSection>
          )}

          {(project.github || project.live) && (
            <div className="modal-links">
              {project.live && (
                <a className="btn btn-primary" href={project.live} target="_blank" rel="noreferrer">
                  <ExternalLink size={16} aria-hidden="true" />
                  Visit live site
                </a>
              )}
              {project.github && (
                <a className="btn btn-secondary" href={project.github} target="_blank" rel="noreferrer">
                  <SiGithub size={16} aria-hidden="true" />
                  View on GitHub
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </dialog>
  )
}

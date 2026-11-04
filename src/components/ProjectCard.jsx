// Renders one project card: demo media, title, role, description, results, tags, and links.
// Clicking the card (or "View details") opens the full project details window.
import { ArrowRight, ExternalLink } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import useReveal from '../hooks/useReveal.js'
import MediaPlayer from './MediaPlayer.jsx'
import Gallery from './Gallery.jsx'
import { BoldText, getInitials, shortTitle } from './projectText.jsx'
import './ProjectCard.css'

export default function ProjectCard({ project, onOpen }) {
  const revealRef = useReveal()
  const hasLinks = project.github || project.live
  const hasGallery = project.gallery && project.gallery.length > 0

  // Open details when the card body is clicked, but not when a link or button inside it is.
  const handleBodyClick = (event) => {
    if (event.target.closest('a, button')) return
    onOpen(project)
  }

  return (
    <article ref={revealRef} className={'project-card reveal' + (project.featured ? ' is-featured' : '')}>
      <div className="project-media">
        <MediaPlayer
          title={shortTitle(project.title)}
          initials={getInitials(project.title)}
          video={project.video}
          poster={project.poster}
          youtube={project.youtube}
        />
      </div>

      <div className="project-body" onClick={handleBodyClick}>
        {project.badge && <p className="project-badge">{project.badge}</p>}
        <h3 className="project-title">{project.title}</h3>
        <p className="project-role">{project.role}</p>
        <p className="project-description">{project.description}</p>

        <ul className="project-results">
          {project.results.map((result) => (
            <li key={result}>
              <BoldText text={result} />
            </li>
          ))}
        </ul>

        {hasGallery && (
          <Gallery images={project.gallery} title={shortTitle(project.title)} className="project-gallery" />
        )}

        <ul className="project-tags" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <div className="project-footer">
          <button type="button" className="project-details-btn" onClick={() => onOpen(project)}>
            View details
            <ArrowRight className="btn-arrow" size={16} aria-hidden="true" />
          </button>

          {hasLinks && (
            <div className="project-links">
              {project.github && (
                <a className="project-link" href={project.github} target="_blank" rel="noreferrer">
                  <SiGithub size={15} aria-hidden="true" />
                  GitHub
                </a>
              )}
              {project.live && (
                <a className="project-link" href={project.live} target="_blank" rel="noreferrer">
                  <ExternalLink size={15} aria-hidden="true" />
                  Live
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

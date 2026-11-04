// Renders the "Selected work" section: a grid of project cards (first one featured)
// and the details window for whichever project is opened.
import { useState } from 'react'
import content from '../content.js'
import ProjectCard from './ProjectCard.jsx'
import ProjectModal from './ProjectModal.jsx'
import './Projects.css'

export default function Projects() {
  const { projects } = content
  const [openProject, setOpenProject] = useState(null)

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <header className="section-header">
          <h2 id="projects-title" className="section-title">{projects.title}</h2>
          <p className="section-subtitle">{projects.subtitle}</p>
        </header>

        <div className="projects-grid">
          {projects.items.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={setOpenProject} />
          ))}
        </div>
      </div>

      {openProject && (
        <ProjectModal key={openProject.id} project={openProject} onClose={() => setOpenProject(null)} />
      )}
    </section>
  )
}

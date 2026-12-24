import ProjectCard from './ProjectCard'
import { projects } from './projectsData'
import './Projects.css'

function Projects() {
  const countLabel = `${projects.length} ${projects.length === 1 ? 'project' : 'projects'}`

  return (
    <section
      id="projects"
      className="projects card"
      aria-labelledby="projects-title"
    >
      <div className="projects__head">
        <h2 id="projects-title" className="projects__title">
          Projects
        </h2>
        <p className="projects__count">{countLabel}</p>
      </div>

      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </section>
  )
}

export default Projects

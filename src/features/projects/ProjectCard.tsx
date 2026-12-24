import type { Project } from './projectsData'

type ProjectCardProps = {
  project: Project
}

function ProjectCard({ project }: ProjectCardProps) {
  const { slug, title, summary, tools, status, statusLabel, images } = project
  const [image] = images
  const comingSoon = project.screenshotPlaceholder === 'coming-soon'

  return (
    <article className="project-card">
      <div
        className={`project-card__thumb${comingSoon && !image ? ' project-card__thumb--soon' : ''}`}
      >
        {image ? (
          <img className="project-card__image" src={image.src} alt={image.alt} />
        ) : (
          <div className="project-card__placeholder" aria-hidden="true">
            <span className="project-card__pic" />
            <span className="project-card__placeholder-text">
              {comingSoon ? 'Screenshot coming soon' : 'Project screenshot'}
            </span>
          </div>
        )}
      </div>

      <div className="project-card__body">
        {status === 'in-progress' && (
          <p className="project-card__badge">
            <span className="project-card__badge-square" aria-hidden="true" />
            {statusLabel ?? 'In progress'}
          </p>
        )}

        <div className="project-card__top">
          <div>
            <h3 className="project-card__title">
              <a
                className="project-card__link"
                href={`/projects/${slug}`}
                aria-label={`View project: ${title}`}
              >
                {title}
              </a>
            </h3>
            <p className="project-card__summary">{summary}</p>
          </div>
          <span className="project-card__arrow" aria-hidden="true">
            ↗
          </span>
        </div>

        {tools.length > 0 && (
          <ul className="project-card__tools" aria-label="Tools">
            {tools.map((tool) => (
              <li key={tool} className="project-card__tool">
                {tool}
              </li>
            ))}
          </ul>
        )}

        <span className="project-card__view" aria-hidden="true">
          View project <span>→</span>
        </span>
      </div>
    </article>
  )
}

export default ProjectCard

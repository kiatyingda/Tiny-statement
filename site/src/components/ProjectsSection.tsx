import { projects } from '../data/content'

export default function ProjectsSection() {
  return (
    <section id="projects" className="section">
      <h2 className="section-title">Projects</h2>
      <ul className="list">
        {projects.map((project) => (
          <li key={project.name} className="list-item">
            <a className="list-link" href={project.link} target="_blank" rel="noreferrer">
              <span className="list-title">{project.name}</span>
              <span className="list-arrow">→</span>
            </a>
            <p>{project.description}</p>
            <div className="tags">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

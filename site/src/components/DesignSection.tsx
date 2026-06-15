import { designWorks } from '../data/content'

export default function DesignSection() {
  return (
    <section id="design" className="section">
      <h2 className="section-title">Design</h2>
      <div className="design-grid">
        {designWorks.map((work) => (
          <article className="card" key={work.title}>
            <div className="card-header">
              <h3>{work.title}</h3>
              <span className="year">{work.year}</span>
            </div>
            <p>{work.description}</p>
            <div className="tags">
              {work.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
            {work.link && work.link !== '#' && (
              <a className="card-link" href={work.link} target="_blank" rel="noreferrer">
                View →
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

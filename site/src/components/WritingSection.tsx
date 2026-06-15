import { writings } from '../data/content'

export default function WritingSection() {
  return (
    <section id="writing" className="section">
      <h2 className="section-title">Writing</h2>
      <ul className="list">
        {writings.map((post) => (
          <li key={post.title} className="list-item">
            <a className="list-link" href={post.link} target="_blank" rel="noreferrer">
              <span className="list-title">{post.title}</span>
              <span className="list-date">{post.date}</span>
            </a>
            <p>{post.excerpt}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

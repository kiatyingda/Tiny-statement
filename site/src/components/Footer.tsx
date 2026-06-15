import { profile } from '../data/content'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <p>
        <a href={profile.social.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        {' · '}
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </p>
      <p className="copyright">
        © {year} {profile.name}
      </p>
    </footer>
  )
}

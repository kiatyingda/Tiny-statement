import { profile } from '../data/content'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <h1>{profile.name}</h1>
      <p className="hero-title">{profile.title}</p>
      <p className="hero-tagline">{profile.tagline}</p>
      <p className="hero-bio">{profile.bio}</p>
      <div className="hero-links">
        <a href={profile.social.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href={`mailto:${profile.email}`}>Email</a>
        {profile.social.twitter && (
          <a href={profile.social.twitter} target="_blank" rel="noreferrer">
            X / Twitter
          </a>
        )}
      </div>
    </section>
  )
}

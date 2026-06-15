import { profile } from '../data/content'
import ThemeToggle from './ThemeToggle'

const navLinks = [
  { label: 'Design', href: '#design' },
  { label: 'Projects', href: '#projects' },
  { label: 'Writing', href: '#writing' },
]

export default function Header() {
  return (
    <header className="site-header">
      <a className="wordmark" href="#top">
        {profile.name}
      </a>
      <nav className="nav">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <ThemeToggle />
    </header>
  )
}

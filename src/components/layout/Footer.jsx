import { Link } from 'react-router-dom'
import { profile } from '../../data/profile'
import { GitHubIcon, LinkedInIcon, MailIcon } from '../ui/Icons'
import { navItems } from './navigation'

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="page grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-lg font-bold">{profile.name}</p>
          <p className="mt-1 text-muted">{profile.title}</p>
          <p className="mt-1 text-muted">{profile.location}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-muted">
            {[...navItems, { to: '/resume', label: 'Résumé' }].map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-fg">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="flex flex-col gap-2 text-muted">
          <li>
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 hover:text-fg">
              <MailIcon /> {profile.email}
            </a>
          </li>
          <li>
            <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-fg">
              <GitHubIcon /> GitHub
            </a>
          </li>
          {profile.linkedinUrl && (
            <li>
              <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-fg">
                <LinkedInIcon /> LinkedIn
              </a>
            </li>
          )}
        </ul>
      </div>
      <div className="page border-t border-line py-6 text-sm text-muted">
        © {new Date().getFullYear()} {profile.name}. Built with React, JavaScript, and Tailwind CSS.
      </div>
    </footer>
  )
}

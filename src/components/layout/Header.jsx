import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { profile } from '../../data/profile'
import { CloseIcon, MenuIcon } from '../ui/Icons'
import { navItems } from './navigation'
import ThemeToggle from './ThemeToggle'

const navClass = ({ isActive }) =>
  `relative py-2 text-[0.95rem] font-medium transition-colors ${
    isActive ? 'text-fg after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-signal' : 'text-muted hover:text-fg'
  }`

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/85 backdrop-blur-md">
      <div className="page flex h-16 items-center justify-between gap-6">
        <Link to="/" className="text-lg font-bold tracking-tight" aria-label={`${profile.name}, home`}>
          <span className="mr-1 font-mono text-base font-semibold text-api" aria-hidden="true">
            ~/
          </span>
          {profile.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={navClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Link to="/resume" className="btn btn-primary ml-2 hidden py-2.5 sm:inline-flex">
            Résumé
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full text-fg lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-line bg-bg lg:hidden">
          <ul className="page flex flex-col py-3">
            {[...navItems, { to: '/resume', label: 'Résumé' }].map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `block rounded-lg px-2 py-3 text-lg font-medium ${isActive ? 'text-fg' : 'text-muted'}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

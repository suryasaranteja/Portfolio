import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'

export default function NotFound() {
  usePageMeta('Page not found')
  return (
    <section className="page py-24 md:py-32">
      <p className="font-mono text-sm text-muted">404</p>
      <h1 className="text-title mt-3">This page doesn’t exist</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">
        The link may be out of date or mistyped. Head back to the homepage or browse the projects.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/" className="btn btn-primary">
          Go to homepage
        </Link>
        <Link to="/projects" className="btn btn-secondary">
          Browse projects
        </Link>
      </div>
    </section>
  )
}

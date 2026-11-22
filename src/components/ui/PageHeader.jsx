import { useLocation } from 'react-router-dom'

export default function PageHeader({ title, lead, children }) {
  const { pathname } = useLocation()
  return (
    <header className="tech-grid">
      <div className="page pt-14 pb-10 md:pt-20 md:pb-14">
        <p className="kicker mb-4" aria-hidden="true">
          ~{pathname}
          <span className="cursor" />
        </p>
        <h1 className="text-title max-w-3xl">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl text-lg text-muted md:text-xl">{lead}</p>}
        {children}
      </div>
    </header>
  )
}

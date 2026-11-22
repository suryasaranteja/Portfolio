import { Link } from 'react-router-dom'

export default function SectionHeading({ id, title, action, children }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
      <div>
        <p className="kicker mb-2" aria-hidden="true">
          {'// '}
          {title.toLowerCase().replace(/\s+/g, '-')}
        </p>
        <h2 id={id} className="text-2xl font-bold md:text-3xl">
          {title}
        </h2>
        {children && <p className="mt-2 max-w-xl text-muted">{children}</p>}
      </div>
      {action && (
        <Link to={action.to} className="link font-semibold">
          {action.label}
        </Link>
      )}
    </div>
  )
}

import { Link } from 'react-router-dom'
import StrataBar from '../ui/StrataBar'

export default function ProjectCard({ project, prominent = false }) {
  return (
    <article
      className={`group relative flex flex-col rounded-3xl border border-line bg-surface transition-colors hover:border-api ${
        prominent ? 'p-7 md:p-9' : 'p-6'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <StrataBar touched={project.layers} size={prominent ? 'md' : 'sm'} />
        <span className="text-sm text-muted">
          {project.context}
          {project.period ? `, ${project.period}` : ''}
        </span>
      </div>

      <h3 className={`mt-6 font-bold ${prominent ? 'text-3xl md:text-[2.1rem]' : 'text-xl'}`}>
        <Link to={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:rounded-3xl">
          {project.title}
        </Link>
      </h3>
      <p className={`mt-3 text-muted ${prominent ? 'max-w-xl text-lg' : ''}`}>{project.summary}</p>

      {prominent && project.features.length > 0 && (
        <ul className="mt-6 max-w-xl space-y-2 border-t border-line pt-6">
          {project.features.map((f) => (
            <li key={f} className="flex gap-3">
              <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-api" />
              {f}
            </li>
          ))}
        </ul>
      )}

      <ul className="mt-auto flex flex-wrap gap-2 pt-6" aria-label="Technologies">
        {project.stack.slice(0, prominent ? 6 : 4).map((tech) => (
          <li key={tech} className="chip">
            {tech}
          </li>
        ))}
      </ul>
      <span className="mt-5 text-sm font-semibold text-fg underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-signal">
        Read case study
      </span>
    </article>
  )
}

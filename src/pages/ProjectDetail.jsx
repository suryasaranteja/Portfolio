import { Link, useParams } from 'react-router-dom'
import ApprovalNote from '../components/ui/ApprovalNote'
import { ExternalIcon, GitHubIcon } from '../components/ui/Icons'
import StrataBar from '../components/ui/StrataBar'
import { findProject, projects } from '../data/projects'
import { usePageMeta } from '../hooks/usePageMeta'
import NotFound from './NotFound'

function Block({ title, children }) {
  return (
    <section className="mt-12 first:mt-0">
      <h2 className="text-2xl font-bold">{title}</h2>
      <div className="prose-serif mt-4">{children}</div>
    </section>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = findProject(slug)
  usePageMeta(project?.title ?? 'Project not found', project?.summary)

  if (!project) return <NotFound />

  const hasDetails = Boolean(
    project.problem || project.features.length || project.architecture || project.challenges?.length || project.lessons,
  )
  const index = projects.indexOf(project)
  const next = projects[(index + 1) % projects.length]

  return (
    <article>
      <header className="page pt-12 pb-10 md:pt-16">
        <Link to="/projects" className="link text-sm font-semibold">
          All projects
        </Link>
        <h1 className="text-title mt-6 max-w-4xl">{project.title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted md:text-xl">{project.summary}</p>
        <div className="mt-6">
          <StrataBar touched={project.layers} size="md" />
        </div>
      </header>

      <div className="page grid gap-12 border-t border-line pt-10 lg:grid-cols-[16rem_1fr] lg:gap-16">
        {/* Sticky facts column */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <dl className="space-y-5">
            <div>
              <dt className="text-sm text-muted">Type</dt>
              <dd className="font-semibold">{project.context} project</dd>
            </div>
            {project.period && (
              <div>
                <dt className="text-sm text-muted">Timeline</dt>
                <dd className="font-semibold">{project.period}</dd>
              </div>
            )}
            <div>
              <dt className="text-sm text-muted">Stack</dt>
              <dd>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {project.stack.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
          {(project.githubUrl || project.liveUrl) && (
            <div className="mt-7 flex flex-col gap-3">
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn btn-secondary justify-center">
                  <GitHubIcon width={18} height={18} /> View code
                </a>
              )}
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary justify-center">
                  Open live demo <ExternalIcon />
                </a>
              )}
            </div>
          )}
        </aside>

        <div>
          <ApprovalNote items={project.pending} />

          {!hasDetails && (
            <Block title="Overview">
              <p>{project.summary}</p>
            </Block>
          )}

          {project.problem && (
            <Block title="Problem and objectives">
              <p>{project.problem}</p>
            </Block>
          )}

          {project.features.length > 0 && (
            <Block title="What it does">
              <ul className="list-disc space-y-2 pl-5 marker:text-api">
                {project.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </Block>
          )}

          {project.architecture && (
            <Block title="Architecture">
              <p>{project.architecture}</p>
            </Block>
          )}

          {project.challenges && project.challenges.length > 0 && (
            <Block title="Engineering challenges">
              <ul className="list-disc space-y-2 pl-5 marker:text-api">
                {project.challenges.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </Block>
          )}

          {project.lessons && (
            <Block title="Results and lessons learned">
              <p>{project.lessons}</p>
            </Block>
          )}

          {next && next.slug !== project.slug && (
            <Link
              to={`/projects/${next.slug}`}
              className="mt-16 flex flex-col gap-1 rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-api"
            >
              <span className="text-sm text-muted">Next project</span>
              <span className="text-xl font-bold">{next.title}</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}

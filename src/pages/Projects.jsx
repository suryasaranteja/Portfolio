import { useMemo, useState } from 'react'
import ProjectCard from '../components/sections/ProjectCard'
import PageHeader from '../components/ui/PageHeader'
import { layerOrder, layers } from '../data/layers'
import { projects } from '../data/projects'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Projects() {
  usePageMeta('Projects', 'Full-stack, cloud, and design projects by Surya Saran Teja, with case studies.')
  const [selected, setSelected] = useState([])
  const [query, setQuery] = useState('')

  const toggle = (layer) =>
    setSelected((cur) => (cur.includes(layer) ? cur.filter((l) => l !== layer) : [...cur, layer]))

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projects.filter((p) => {
      const matchesLayers = selected.every((l) => p.layers.includes(l))
      const haystack = [p.title, p.summary, ...p.stack].join(' ').toLowerCase()
      return matchesLayers && (!q || haystack.includes(q))
    })
  }, [selected, query])

  return (
    <>
      <PageHeader
        title="Projects"
        lead="Select layers to find projects that touched all of them, or search by name or technology."
      />

      <section className="page">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by stack layer">
            {layerOrder.map((l) => (
              <button key={l} type="button" className="filter" aria-pressed={selected.includes(l)} onClick={() => toggle(l)}>
                <span className={`h-2.5 w-2.5 rounded-full ${layers[l].band}`} aria-hidden="true" />
                {layers[l].label}
              </button>
            ))}
            {selected.length > 0 && (
              <button type="button" className="link px-2 text-sm font-semibold" onClick={() => setSelected([])}>
                Clear layers
              </button>
            )}
          </div>
          <div className="lg:w-72">
            <label htmlFor="project-search" className="sr-only">
              Search projects
            </label>
            <input
              id="project-search"
              type="search"
              className="field"
              placeholder="Search, e.g. PostgreSQL"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <p className="mt-6 text-sm text-muted" aria-live="polite">
          {results.length === projects.length ? `${projects.length} projects` : `${results.length} of ${projects.length} projects`}
        </p>

        {results.length > 0 ? (
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            {results.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        ) : (
          <div className="mt-4 rounded-3xl border border-dashed border-line p-10 text-center">
            <p className="text-lg font-semibold">No projects match these filters</p>
            <p className="mt-2 text-muted">Remove a layer or try a different search term.</p>
            <button
              type="button"
              className="btn btn-secondary mt-6"
              onClick={() => {
                setSelected([])
                setQuery('')
              }}
            >
              Show all projects
            </button>
          </div>
        )}
      </section>
    </>
  )
}

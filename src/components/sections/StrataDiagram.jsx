import { layerOrder, layers } from '../../data/layers'

/**
 * The site's signature element: the four layers of the stack.
 * On load, a single request pulse travels from the interface down to the cloud and returns 200 OK.
 */
export default function StrataDiagram() {
  return (
    <figure className="relative">
      <div className="relative pl-9">
        <span className="absolute top-3 bottom-3 left-3 w-px bg-line" aria-hidden="true" />
        <span className="strata-pulse" aria-hidden="true" />

        <ol className="flex flex-col gap-2.5">
          {layerOrder.map((id, index) => {
            const layer = layers[id]
            return (
              <li
                key={id}
                className={`group rounded-2xl px-5 py-4 shadow-sm shadow-ink/10 transition-transform duration-300 ease-out hover:translate-x-1.5 ${layer.band} ${layer.text}`}
                style={{ marginRight: `${index * 0.6}rem` }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <span className="text-lg font-bold">{layer.label}</span>
                  <code className="font-mono text-[0.8rem] opacity-80">{layer.sample}</code>
                </div>
                <p className="mt-1 text-[0.95rem] opacity-90">{layer.tools.join(', ')}</p>
              </li>
            )
          })}
        </ol>

        <p className="strata-ok mt-2.5 flex items-center gap-2 pl-1 font-mono text-sm text-muted">
          <span className="font-semibold text-fg">200 OK</span> request served end to end
        </p>
      </div>
      <figcaption className="sr-only">
        The four layers of the stack I work across: interface, API, data, and cloud, with the main tools I use in each.
      </figcaption>
    </figure>
  )
}

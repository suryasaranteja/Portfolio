import { layerOrder, layers } from '../../data/layers'

/** Four stacked segments showing which layers of the stack a project touched. */
export default function StrataBar({ touched, size = 'sm' }) {
  const names = layerOrder.filter((l) => touched.includes(l)).map((l) => layers[l].label)
  const segment = size === 'sm' ? 'h-1.5 w-7' : 'h-2 w-12'
  return (
    <div className="flex items-center gap-3">
      <div className="flex flex-col gap-[3px]" role="img" aria-label={`Stack layers: ${names.join(', ')}`}>
        {layerOrder.map((l) => (
          <span
            key={l}
            className={`${segment} rounded-full ${touched.includes(l) ? layers[l].band : 'bg-line'}`}
          />
        ))}
      </div>
      <span className="text-sm text-muted">{names.join(', ')}</span>
    </div>
  )
}

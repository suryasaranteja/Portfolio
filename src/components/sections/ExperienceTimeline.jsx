import ApprovalNote from '../ui/ApprovalNote'
import CompanyLogo from '../ui/CompanyLogo'

export default function ExperienceTimeline({ items, compact = false }) {
  return (
    <ol className="relative">
      {items.map((item, index) => {
        const isCurrent = item.end === 'Present'
        const extra = item.highlights.slice(3)
        return (
          <li key={`${item.company}-${item.start}`} className="relative grid gap-2 pb-10 pl-8 md:grid-cols-[11rem_1fr] md:gap-8 md:pl-0">
            {/* Timeline rail and marker */}
            <span
              aria-hidden="true"
              className={`absolute top-2 left-[5px] h-3 w-3 rounded-full ring-4 ring-bg md:left-[11.6rem] ${
                isCurrent ? 'bg-signal' : 'bg-api'
              }`}
            />
            {index < items.length - 1 && (
              <span aria-hidden="true" className="absolute top-6 bottom-0 left-[10px] w-px bg-line md:left-[12rem]" />
            )}

            <p className="text-sm font-medium text-muted md:pt-0.5 md:text-right md:pr-6">
              {item.start} – {item.end}
            </p>

            <div className="md:pl-10">
              <div className="flex items-center gap-3">
                <CompanyLogo company={item.company} logo={item.logo} index={index} size="sm" />
                <div>
                  <h3 className="text-xl font-bold">{item.company}</h3>
                  <p className="font-medium text-muted">{item.role}</p>
                </div>
              </div>

              {!compact && (
                <>
                  {item.summary && <p className="mt-3 max-w-2xl">{item.summary}</p>}
                  {item.highlights.length > 0 && (
                    <ul className="mt-3 max-w-2xl list-disc space-y-1.5 pl-5 marker:text-api">
                      {item.highlights.slice(0, 3).map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  )}
                  {extra.length > 0 && (
                    <details className="mt-2 max-w-2xl">
                      <summary className="cursor-pointer font-semibold text-api">Show {extra.length} more</summary>
                      <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-api">
                        {extra.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </details>
                  )}
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                    {item.tech.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <ApprovalNote items={item.pending} />
                </>
              )}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

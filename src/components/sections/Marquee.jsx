/**
 * Rows of tiles that scroll sideways on their own and pause on hover.
 * Each row is repeated until it is long enough to fill wide screens, then rendered twice
 * so the loop is seamless; the second copy is hidden from screen readers.
 * With reduced motion turned on, rows stop moving and can be scrolled sideways by hand.
 */
export default function Marquee({ rows, renderItem, label, minItems = 12, secondsPerItem = 3.2 }) {
  return (
    <div role="region" aria-label={label} className="flex flex-col">
      {rows.map((row, i) => {
        const repeats = Math.max(1, Math.ceil(minItems / row.length))
        const filled = Array.from({ length: repeats }, () => row).flat()
        return (
          <div key={i} className={`marquee ${i % 2 ? 'marquee-reverse' : ''}`}>
            <div className="marquee-track" style={{ '--duration': `${filled.length * secondsPerItem}s` }}>
              <ul className="flex gap-4" aria-label={rows.length > 1 ? `${label}, row ${i + 1}` : label}>
                {filled.map((item, j) => (
                  // Repeated items are only for visual length: hide them from assistive technology
                  <li key={j} aria-hidden={j >= row.length ? true : undefined}>
                    {renderItem(item, j < row.length)}
                  </li>
                ))}
              </ul>
              <ul className="marquee-copy flex gap-4" aria-hidden="true">
                {filled.map((item, j) => (
                  <li key={j}>{renderItem(item, false)}</li>
                ))}
              </ul>
            </div>
          </div>
        )
      })}
    </div>
  )
}

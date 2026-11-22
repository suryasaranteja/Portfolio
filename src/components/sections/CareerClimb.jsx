import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { experience } from '../../data/experience'
import Climber from '../ui/Climber'
import CompanyLogo from '../ui/CompanyLogo'

// Oldest role on the left, current role on the right
const roles = [...experience].reverse()
const count = roles.length
const barColors = ['#9DBCE4', '#7FA7D9', '#4F7CAC', '#2E5A88', '#1B3A5C']
// Bar heights in % of the chart, rising evenly from 26% to 76%
const heights = roles.map((_, i) => (count > 1 ? 26 + (50 * i) / (count - 1) : 76))

const WALK_SPEED = 0.16 // chart widths per second
const STEP_SECONDS = 0.5
const STEP_ARC = 9 // % of chart height
const EDGE = 0.035 // how far from a column boundary the figure stops before stepping
const START_DELAY = 350 // ms

const start = { x: 0.5 / count, y: heights[0] }
const finish = { x: (count - 0.5) / count, y: heights[count - 1] }

// Walk across each bar top, step up onto the next, then walk to the middle of the last bar
const route = (() => {
  const segments = []
  let { x, y } = start
  const walkTo = (x1) => {
    segments.push({ type: 'walk', x0: x, y0: y, x1, y1: y, duration: Math.abs(x1 - x) / WALK_SPEED })
    x = x1
  }
  for (let i = 0; i < count - 1; i++) {
    walkTo((i + 1) / count - EDGE)
    const x1 = (i + 1) / count + EDGE
    const y1 = heights[i + 1]
    segments.push({ type: 'step', x0: x, y0: y, x1, y1, duration: STEP_SECONDS })
    x = x1
    y = y1
  }
  walkTo(finish.x)
  return segments
})()

const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)

function place(el, x, y, pose) {
  if (!el) return
  el.style.left = `${x * 100}%`
  el.style.bottom = `calc(${y}% - 2px)`
  el.dataset.pose = pose
}

function yearsFor(item) {
  const from = item.start.slice(-4)
  const to = item.end === 'Present' ? 'now' : item.end.slice(-4)
  if (from === to) return from
  return to === 'now' ? `${from}–now` : `${from}–${to.slice(2)}`
}

export default function CareerClimb() {
  const chartRef = useRef(null)
  const climberRef = useRef(null)
  const frameRef = useRef(0)
  const timerRef = useRef(0)
  const [arrived, setArrived] = useState(false)
  const [reduced, setReduced] = useState(false)
  const [hovered, setHovered] = useState(null)

  const stop = () => {
    cancelAnimationFrame(frameRef.current)
    clearTimeout(timerRef.current)
  }

  const climb = useCallback(() => {
    stop()
    setArrived(false)
    place(climberRef.current, start.x, start.y, 'stand')

    timerRef.current = setTimeout(() => {
      let index = 0
      let segmentStart = null
      const tick = (now) => {
        if (segmentStart === null) segmentStart = now
        let segment = route[index]
        let t = (now - segmentStart) / 1000 / segment.duration
        while (t >= 1 && index < route.length - 1) {
          segmentStart += segment.duration * 1000
          index++
          segment = route[index]
          t = (now - segmentStart) / 1000 / segment.duration
        }
        if (t >= 1) {
          place(climberRef.current, finish.x, finish.y, 'wave')
          setArrived(true)
          return
        }
        if (segment.type === 'walk') {
          place(climberRef.current, segment.x0 + (segment.x1 - segment.x0) * t, segment.y0, 'walk')
        } else {
          const e = easeInOut(t)
          const x = segment.x0 + (segment.x1 - segment.x0) * e
          const y = segment.y0 + (segment.y1 - segment.y0) * e + Math.sin(Math.PI * t) * STEP_ARC
          place(climberRef.current, x, y, 'step')
        }
        frameRef.current = requestAnimationFrame(tick)
      }
      frameRef.current = requestAnimationFrame(tick)
    }, START_DELAY)
  }, [])

  // Position the figure before the first paint so it never flashes in the corner
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setReduced(true)
      setArrived(true)
      place(climberRef.current, finish.x, finish.y, 'wave')
    } else {
      place(climberRef.current, start.x, start.y, 'stand')
    }
  }, [])

  // Start the climb the first time the chart is mostly in view
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const chart = chartRef.current
    if (!chart || !('IntersectionObserver' in window)) {
      climb()
      return stop
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect()
          climb()
        }
      },
      { threshold: 0.6 },
    )
    observer.observe(chart)
    return () => {
      observer.disconnect()
      stop()
    }
  }, [climb])

  const columns = { gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }
  const lifted = arrived && hovered === count - 1

  return (
    <div>
      <div ref={chartRef} className="relative h-72 md:h-96">
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-line" />
        <ol aria-label="Career progression, oldest to newest" className="grid h-full items-end" style={columns}>
          {roles.map((item, i) => (
            <li key={`${item.company}-${item.start}`} className="flex h-full items-end px-1.5 md:px-3">
              <div
                className="climb-bar w-full"
                style={{ height: `${heights[i]}%`, background: barColors[i % barColors.length] }}
                tabIndex={0}
                aria-label={`${item.company}, ${item.role}, ${item.start} to ${item.end}`}
                title={`${item.company}, ${item.role}`}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                onFocus={(e) => e.currentTarget.matches(':focus-visible') && setHovered(i)}
                onBlur={() => setHovered(null)}
              >
                <CompanyLogo company={item.company} logo={item.logo} plate className="pop-icon shadow-sm" />
              </div>
            </li>
          ))}
        </ol>
        <div
          ref={climberRef}
          className="climber pointer-events-none absolute -ml-[26px] h-[77px] w-[53px]"
          style={{
            zIndex: 3,
            transform: lifted ? 'translateY(-8px)' : 'none',
            transition: 'transform 0.35s var(--ease-pop)',
          }}
        >
          <Climber />
        </div>
      </div>

      <div aria-hidden="true" className="mt-3 grid" style={columns}>
        {roles.map((item, i) => (
          <div key={`${item.company}-${item.start}`} className="px-1.5 text-center leading-tight md:px-3">
            <p className={`font-mono text-xs md:text-sm ${i === count - 1 ? 'font-semibold text-fg' : 'text-muted'}`}>
              {yearsFor(item)}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
        <p className="text-muted">From my first internship to my current role, one step at a time.</p>
        {arrived && !reduced && (
          <button type="button" onClick={climb} className="link font-semibold">
            Replay
          </button>
        )}
      </div>
    </div>
  )
}

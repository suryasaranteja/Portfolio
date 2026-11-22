import { skillIcons } from '../../data/skillIcons'

/** A skill with its logo. Skills without a logo (like Mockito) show their initials. */
export default function SkillTile({ name, focusable = true }) {
  const entry = skillIcons[name]
  const Icon = entry?.icon
  const initials = name
    .split(/[\s.-]+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <div className="pop-tile skill-tile" tabIndex={focusable ? 0 : -1} title={name}>
      {Icon ? (
        <Icon
          className={`pop-icon h-9 w-9 ${entry.color ? '' : 'text-fg'}`}
          style={entry.color ? { color: entry.color } : undefined}
          aria-hidden="true"
        />
      ) : (
        <span aria-hidden="true" className="pop-icon grid h-9 w-9 place-items-center rounded-lg bg-api font-mono text-sm font-bold text-white">
          {initials}
        </span>
      )}
      <span className="px-2 text-center text-[0.8rem] leading-tight font-medium text-fg">{name}</span>
    </div>
  )
}

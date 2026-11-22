import { profile } from '../../data/profile'

export default function Avatar({ size = 64 }) {
  const parts = profile.name.split(' ')
  const initials = `${parts[0][0]}${parts[parts.length - 1][0]}`

  if (profile.photo) {
    return (
      <img
        src={profile.photo}
        alt={`Portrait of ${profile.name}`}
        width={size}
        height={size}
        className="shrink-0 rounded-full object-cover ring-1 ring-line"
        style={{ width: size, height: size }}
      />
    )
  }
  return (
    <span
      aria-hidden="true"
      className="inline-grid shrink-0 place-items-center rounded-full bg-data font-bold text-white"
      style={{ width: size, height: size, fontSize: size * 0.34 }}
    >
      {initials}
    </span>
  )
}

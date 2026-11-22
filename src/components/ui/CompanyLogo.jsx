import { useState } from 'react'

const monogramColors = ['bg-data text-white', 'bg-api text-white', 'bg-cloud text-white', 'bg-interface text-ink']

function initialsFor(name) {
  const words = name.split(/\s+/).filter(Boolean)
  if (words.length > 1) return (words[0][0] + words[1][0]).toUpperCase()
  const capitals = name.match(/[A-Z]/g) ?? []
  if (capitals.length >= 2) return capitals.slice(0, 2).join('')
  return name.slice(0, 2)
}

/**
 * A company's logo from public/images/companies, or a monogram if no logo is set or the file is missing.
 * Logos are not bundled: add only files you have the right to use.
 * `plate`: show the monogram on a white plate (for use on colored backgrounds).
 */
export default function CompanyLogo({ company, logo, index = 0, size = 'md', plate = false, className = '' }) {
  const [failed, setFailed] = useState(false)
  const box = size === 'sm' ? 'h-10 w-10 rounded-lg text-sm' : 'h-12 w-12 rounded-xl text-base'
  if (logo && !failed) {
    return (
      <img
        src={logo}
        alt=""
        onError={() => setFailed(true)}
        className={`${box} bg-white object-contain p-1.5 ring-1 ring-line ${className}`}
      />
    )
  }
  const colors = plate ? 'bg-white text-ink' : monogramColors[index % monogramColors.length]
  return (
    <span
      aria-hidden="true"
      className={`grid ${box} shrink-0 place-items-center font-mono font-bold ${colors} ${className}`}
    >
      {initialsFor(company)}
    </span>
  )
}

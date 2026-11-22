import { useState } from 'react'

/**
 * A university photo from public/images/education. Renders nothing if the file is missing or fails
 * to load, so the card keeps its text-only layout. The parent card needs the `group` class for the
 * hover zoom; cards can detect the photo with `has-[.edu-photo]`.
 */
export default function EducationPhoto({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) return null
  return (
    <div className={`edu-photo relative overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-pop group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    </div>
  )
}

import { useEffect } from 'react'

const SITE = 'Surya Saran Teja'

/** Sets the document title and meta description for the current page. */
export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title === SITE ? `${SITE} | Software Developer` : `${title} | ${SITE}`
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    }
  }, [title, description])
}

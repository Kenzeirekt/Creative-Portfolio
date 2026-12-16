import { useEffect } from 'react'

/** Sets the document title and meta description for a page (text lives in content/copy.ts → meta). */
export function useTitle(m: { title: string; description: string }) {
  const t = m.title, d = m.description
  useEffect(() => {
    document.title = t
    document.querySelector('meta[name="description"]')?.setAttribute('content', d)
  }, [t, d])
}

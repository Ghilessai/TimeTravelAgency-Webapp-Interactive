'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * After a client-side navigation that includes a hash (e.g. /#about),
 * Next.js does not automatically scroll to the element because the page
 * renders with a scroll position already at the top. This component
 * watches for that case and triggers the scroll after hydration.
 */
export function HashScroll() {
  const pathname = usePathname()

  useEffect(() => {
    const hash = window.location.hash
    if (!hash) return

    // Small delay to let the page finish rendering
    const timer = setTimeout(() => {
      const id = hash.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }, 120)

    return () => clearTimeout(timer)
  }, [pathname])

  return null
}

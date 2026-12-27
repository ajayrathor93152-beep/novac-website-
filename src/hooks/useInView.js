import { useEffect, useRef, useState } from 'react'

/** Returns [ref, seen]. `seen` flips to true once and stays true. */
export function useInView(rootMargin = '100000px 0px -12% 0px') {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      // The huge top margin counts anything already scrolled past, e.g. after a jump link.
      if (entry.isIntersecting) {
        setSeen(true)
        observer.disconnect()
      }
    }, { rootMargin })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [rootMargin])
  return [ref, seen]
}

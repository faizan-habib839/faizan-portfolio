import { useEffect, useRef } from 'react'

export default function useReveal(options = { threshold: 0.12 }){
  const rootRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const elements = root.querySelectorAll('.reveal')
    if (!elements.length) return

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active')
          observer.unobserve(entry.target)
        }
      })
    }, options)

    elements.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [rootRef, options])

  return rootRef
}

import { useEffect } from 'react'

/** Marks .reveal elements as shown the first time they scroll into view. */
export function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal, .reveal-title')
    const show = (element) => element.setAttribute('data-shown', '')

    // Whatever is already on screen stays put instead of flashing out and in.
    for (const element of elements) {
      const { top, bottom } = element.getBoundingClientRect()
      if (top < innerHeight && bottom > 0) show(element)
    }
    document.documentElement.setAttribute('data-motion', '')

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue
          show(target)
          observer.unobserve(target)
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])
}

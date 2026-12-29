import { useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'

const PAGE_COLOR = { light: '#fbfcff', dark: '#070b16' }
const listeners = new Set()

const getTheme = () => document.documentElement.dataset.theme

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]').content = PAGE_COLOR[theme]
  try {
    localStorage.setItem('theme', theme)
  } catch {
    // Storage can be blocked; the choice then lasts for this visit.
  }
  listeners.forEach((listener) => listener())
}

export const useTheme = () => useSyncExternalStore(subscribe, getTheme, () => 'light')

/** Switches theme, opening the new one as a circle from the given element. */
export function toggleTheme(origin) {
  const next = getTheme() === 'dark' ? 'light' : 'dark'
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || reduced) {
    applyTheme(next)
    return
  }

  const box = origin.getBoundingClientRect()
  const x = box.left + box.width / 2
  const y = box.top + box.height / 2
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))

  document
    .startViewTransition(() => flushSync(() => applyTheme(next)))
    .ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        {
          duration: 650,
          easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
          pseudoElement: '::view-transition-new(root)',
        },
      )
    })
    .catch(() => {}) // The browser skipped the animation; the theme still changed.
}

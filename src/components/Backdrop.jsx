'use client'

import { useEffect } from 'react'

// Position in the window, size, scroll distance and outline or filled style of each layer.
const plates = [
  { left: '-19%', top: '56%', width: 360, travel: '-38vh', tone: 'blue' },
  { left: '80%', top: '78%', width: 400, travel: '-70vh', tone: 'violet' },
  { left: '34%', top: '104%', width: 260, travel: '-105vh', tone: 'blue', filled: true },
  { left: '88%', top: '14%', width: 220, travel: '-24vh', tone: 'blue', filled: true },
]

/** Moves the soft light on a glass panel to the pointer. */
function useGlassLight() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return
    const onMove = (event) => {
      const panel = event.target.closest?.('.glass')
      if (!panel) return
      const box = panel.getBoundingClientRect()
      panel.style.setProperty('--x', `${event.clientX - box.left}px`)
      panel.style.setProperty('--y', `${event.clientY - box.top}px`)
    }
    document.addEventListener('pointermove', onMove, { passive: true })
    return () => document.removeEventListener('pointermove', onMove)
  }, [])
}

/** Decorative page background: drifting color and app layers that move with the scroll. */
export default function Backdrop() {
  useGlassLight()

  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden print:hidden">
      <div className="blob blob-a" />
      <div className="blob blob-b" />
      <div className="blob blob-c" />
      {plates.map(({ left, top, width, travel, tone, filled }) => (
        <svg
          key={left}
          viewBox="0 0 300 180"
          className={`back-plate back-plate-${tone} ${filled ? '' : 'max-md:hidden'}`}
          style={{ left, top, width, '--travel': travel }}
        >
          <path
            d="M132 9q18-10 36 0l116 67q18 11 0 22L168 165q-18 10-36 0L16 98q-18-11 0-22z"
            fill={filled ? 'currentColor' : 'none'}
            fillOpacity="0.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      ))}
    </div>
  )
}

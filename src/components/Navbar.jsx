'use client'

import { Menu, X } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { personalInfo } from '../data/personalInfo.js'
import ThemeToggle from './ThemeToggle.jsx'

const links = [
  { id: 'about', label: 'About' },
  { id: 'process', label: 'Process' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

/** Returns the id of the section crossing the upper part of the screen. */
function useActiveSection() {
  const [active, setActive] = useState(null)
  const pathname = usePathname()

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-30% 0px -69% 0px' },
    )
    document.querySelectorAll('main > section[id]').forEach((el) => observer.observe(el))
    return () => {
      observer.disconnect()
      setActive(null)
    }
  }, [pathname])

  return active
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)
  const active = useActiveSection()

  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia('(width >= 64rem)')
    const close = () => setOpen(false)
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      close()
      toggleRef.current?.focus()
    }
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', close)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', close)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-base-900/65 backdrop-blur-xl backdrop-saturate-150">
      <div className="shell flex h-16 items-center justify-between">
        <a
          href="/#top"
          onClick={() => setOpen(false)}
          className="flex min-h-11 items-center text-lg font-bold tracking-[-0.03em]"
        >
          {personalInfo.name}
        </a>

        <nav aria-label="Primary" className="ml-auto hidden lg:block">
          <ul className="flex gap-1">
            {links.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`/#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  className="flex min-h-11 items-center px-3.5 text-[0.9375rem] font-medium text-muted transition-colors hover:text-ink aria-[current]:font-semibold aria-[current]:text-blue"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 lg:ml-3">
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
            className="-mr-2.5 grid size-11 place-items-center lg:hidden"
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="progress absolute inset-x-0 -bottom-px h-0.5 origin-left bg-linear-to-r from-action to-violet motion-reduce:hidden"
      />

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-base-900 lg:hidden"
      >
        <ul className="shell pt-4">
          {links.map(({ id, label }) => (
            <li key={id} className="border-b border-line">
              <a
                href={`/#${id}`}
                onClick={() => setOpen(false)}
                className="block py-4 text-2xl font-semibold tracking-[-0.03em]"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

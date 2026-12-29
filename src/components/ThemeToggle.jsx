'use client'

import { Moon, Sun } from 'lucide-react'
import { toggleTheme, useTheme } from '../theme.js'

export default function ThemeToggle() {
  const isDark = useTheme() === 'dark'
  const Icon = isDark ? Sun : Moon

  return (
    <button
      type="button"
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={(event) => toggleTheme(event.currentTarget)}
      className="group grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-base-700 hover:text-ink"
    >
      <Icon
        size={20}
        aria-hidden="true"
        className="transition-transform duration-500 ease-out-soft group-hover:rotate-45"
      />
    </button>
  )
}

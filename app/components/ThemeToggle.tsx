'use client'

import { useTheme } from './ThemeProvider'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      className="px-3 py-1 rounded-lg text-sm border
      bg-white dark:bg-slate-800
      border-slate-200 dark:border-slate-700
      hover:bg-slate-100 dark:hover:bg-slate-700 transition"
    >
      {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
    </button>
  )
}

import './globals.css'
import Link from 'next/link'
import { ThemeProvider } from './components/ThemeProvider'
import ThemeToggle from './components/ThemeToggle'
import UserMenu from './components/UserMenu'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 transition-colors">
        <ThemeProvider>
          <div className="flex h-full">
            {/* Sidebar */}
            <aside className="hidden md:flex w-64 flex-col bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700">
              {/* ❌ NO UserMenu here */}
              <div className="p-6">
                <span className="text-xl font-bold text-indigo-600">
                  Academic IQ
                </span>
              </div>

              <nav className="flex flex-col gap-1 px-4 text-sm">
                <NavLink href="/">Dashboard</NavLink>
                <NavLink href="/subjects">Subjects</NavLink>
                <NavLink href="/weak-topics">Weak Topics</NavLink>
                <NavLink href="/risk">Risk</NavLink>
                <NavLink href="/recommendations">Study Plan</NavLink>
                <NavLink href="/risk-history">History</NavLink>
              </nav>
            </aside>

            {/* Main content */}
            <main className="flex-1 overflow-y-auto">
              {/* Top bar (desktop) */}
              <header className="hidden md:flex justify-end items-center gap-4 px-6 py-4
                bg-slate-50 dark:bg-slate-900 border-b
                border-slate-200 dark:border-slate-700">
                <ThemeToggle />
                <UserMenu />   {/* ✅ PROFILE NOW ON TOP-RIGHT */}
              </header>

              {/* Top bar (mobile) */}
              <header className="md:hidden flex justify-between items-center px-4 py-3
                bg-white dark:bg-slate-800 border-b
                border-slate-200 dark:border-slate-700">
                <h1 className="font-bold text-indigo-600">
                  Academic IQ
                </h1>
                <div className="flex items-center gap-2">
                  <ThemeToggle />
                  <UserMenu />
                </div>
              </header>

              <div className="p-6 max-w-6xl mx-auto">
                {children}
              </div>
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}

function NavLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      className="
        px-3 py-2 rounded-lg transition
        text-slate-700 dark:text-slate-200
        hover:bg-indigo-50 dark:hover:bg-slate-700
        hover:text-indigo-600 dark:hover:text-indigo-400
      "
    >
      {children}
    </Link>
  )
}

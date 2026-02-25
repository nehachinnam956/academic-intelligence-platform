'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useRouter } from 'next/navigation'

export default function UserMenu() {
  const router = useRouter()
  const [email, setEmail] = useState<string | null>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession()

      setEmail(session?.user?.email ?? null)
    }

    getUser()
  }, [])

  const logout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  if (!email) return null

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 text-sm px-3 py-1.5 rounded-lg
        hover:bg-slate-100 dark:hover:bg-slate-700 transition"
      >
        <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-semibold">
          {email[0].toUpperCase()}
        </div>
        <span className="hidden sm:block">{email}</span>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-slate-800 border
        border-slate-200 dark:border-slate-700 rounded-lg shadow-md">
          <button
            onClick={() => router.push('/profile')}
            className="block w-full text-left px-4 py-2 text-sm
            hover:bg-slate-100 dark:hover:bg-slate-700"
          >
            Profile
          </button>

          <button
            onClick={logout}
            className="block w-full text-left px-4 py-2 text-sm text-rose-600
            hover:bg-slate-100 dark:hover:bg-slate-700"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  )
}

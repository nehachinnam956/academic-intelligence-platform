'use client'

import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import Card from '../components/Card'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const login = async () => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) setError(error.message)
    else router.push('/')
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <Card>
        <h1 className="text-2xl font-semibold mb-1">
          Welcome back
        </h1>
        <p className="text-slate-500 mb-6">
          Sign in to continue
        </p>

        <input
          placeholder="Email"
          className="w-full mb-3 px-3 py-2 rounded border bg-white dark:bg-slate-800"
          onChange={e => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 px-3 py-2 rounded border bg-white dark:bg-slate-800"
          onChange={e => setPassword(e.target.value)}
        />

        {error && (
          <p className="text-rose-500 text-sm mb-3">
            {error}
          </p>
        )}

        <button
          onClick={login}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Login
        </button>
      </Card>
    </div>
  )
}

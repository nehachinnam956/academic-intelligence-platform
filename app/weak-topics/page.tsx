'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

type WeakTopic = {
  id: string
  score: number
  revised: boolean
  attempt_count: number
  topics: {
    topic_name: string
    weightage: number
  }[]   // ✅ IMPORTANT: array, not object
}

export default function WeakTopicsPage() {
  const [topics, setTopics] = useState<WeakTopic[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadWeakTopics()
  }, [])

  const loadWeakTopics = async () => {
    setLoading(true)

    const { data, error } = await supabase
      .from('topic_performance')
      .select(`
        id,
        score,
        revised,
        attempt_count,
        topics (
          topic_name,
          weightage
        )
      `)
      .lt('score', 50)

    if (error) {
      console.error(error)
      setTopics([])
    } else {
      setTopics(data ?? []) // ✅ no type casting needed
    }

    setLoading(false)
  }

  if (loading) {
    return <p className="text-slate-400">Loading weak topics…</p>
  }

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Weak Topics</h1>

      {topics.length === 0 && (
        <p className="text-slate-400">
          No weak topics found 🎉
        </p>
      )}

      {topics.map(item => {
        const topic = item.topics[0] // Supabase returns array

        return (
          <div
            key={item.id}
            className="rounded-xl border border-slate-200 dark:border-slate-700
                       bg-white dark:bg-slate-900 p-4 shadow-sm"
          >
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-lg font-semibold">
                  {topic?.topic_name}
                </h2>
                <p className="text-sm text-slate-500">
                  Weightage: {topic?.weightage}
                </p>
              </div>

              <span className="text-red-500 font-bold">
                Score: {item.score}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
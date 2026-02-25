'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { motion } from 'framer-motion'

type WeakTopic = {
  id: string
  score: number
  revised: boolean
  attempt_count: number
  topics: {
    topic_name: string
    weightage: number
  }
}

export default function WeakTopicsPage() {
  const [topics, setTopics] = useState<WeakTopic[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadWeakTopics()
  }, [])

  const loadWeakTopics = async () => {
    setLoading(true)

    const { data } = await supabase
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

    setTopics((data as WeakTopic[]) || [])
    setLoading(false)
  }

  const updateScore = async (id: string, score: number) => {
    await supabase
      .from('topic_performance')
      .update({ score })
      .eq('id', id)
    loadWeakTopics()
  }

  const toggleRevised = async (id: string, revised: boolean) => {
    await supabase
      .from('topic_performance')
      .update({ revised })
      .eq('id', id)
    loadWeakTopics()
  }

  const incrementAttempts = async (id: string, count: number) => {
    await supabase
      .from('topic_performance')
      .update({ attempt_count: count + 1 })
      .eq('id', id)
    loadWeakTopics()
  }

  if (loading) {
    return (
      <p className="text-slate-600 dark:text-slate-400">
        Loading weak topics…
      </p>
    )
  }

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
        Weak Topics
      </h1>

      <p className="text-slate-600 dark:text-slate-400">
        Update scores and revisions to track improvement.
      </p>

      {topics.map(topic => (
        <motion.div
          key={topic.id}
          layout
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="
            rounded-xl p-5
            bg-slate-100 dark:bg-slate-800
            border border-slate-200 dark:border-slate-700
            text-slate-900 dark:text-slate-100
            shadow-sm
            transition-colors
          "
        >
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              {topic.topics.topic_name}
            </h2>

            <span className="text-sm text-slate-500 dark:text-slate-400">
              Weightage: {topic.topics.weightage}
            </span>
          </div>

          {/* Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            {/* Score */}
            <div>
              <label className="block mb-1 text-slate-500 dark:text-slate-400">
                Score
              </label>
              <input
                type="number"
                min={0}
                max={100}
                value={topic.score}
                onChange={e =>
                  updateScore(topic.id, Number(e.target.value))
                }
                className="
                  w-full px-3 py-2 rounded-lg text-center
                  bg-slate-50 dark:bg-slate-900
                  border border-slate-300 dark:border-slate-600
                  text-slate-900 dark:text-slate-100
                  focus:outline-none focus:ring-2 focus:ring-indigo-500
                "
              />
            </div>

            {/* Attempts */}
            <div>
              <label className="block mb-1 text-slate-500 dark:text-slate-400">
                Practice Attempts
              </label>
              <div className="flex items-center gap-3">
                <span className="text-slate-800 dark:text-slate-200">
                  {topic.attempt_count}
                </span>
                <button
                  onClick={() =>
                    incrementAttempts(topic.id, topic.attempt_count)
                  }
                  className="
                    px-2 py-1 rounded
                    bg-slate-200 dark:bg-slate-700
                    hover:bg-slate-300 dark:hover:bg-slate-600
                    transition
                  "
                >
                  +1
                </button>
              </div>
            </div>

            {/* Revised */}
            <div className="flex items-center gap-2 mt-6 sm:mt-0">
              <input
                type="checkbox"
                checked={topic.revised}
                onChange={e =>
                  toggleRevised(topic.id, e.target.checked)
                }
                className="w-5 h-5 accent-green-600"
              />
              <span className="text-slate-800 dark:text-slate-200">
                Revised
              </span>
            </div>
          </div>

          {/* Priority */}
          <div className="mt-4 text-sm text-slate-600 dark:text-slate-400">
            Priority Score:{' '}
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              {topic.topics.weightage * (100 - topic.score)}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

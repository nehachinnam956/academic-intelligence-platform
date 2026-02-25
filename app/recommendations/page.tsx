'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import Card from '../components/Card'
import { motion } from 'framer-motion'

export default function StudyPlan() {
  const [items, setItems] = useState<any[]>([])

  useEffect(() => {
    load()
  }, [])

  const load = async () => {
    const { data } = await supabase
      .from('topic_performance')
      .select(`
        id,
        revised,
        topics ( topic_name )
      `)
      .lt('score', 50)

    setItems(data || [])
  }

  const toggle = async (id: string, revised: boolean) => {
    await supabase
      .from('topic_performance')
      .update({ revised })
      .eq('id', id)

    load()
  }

  return (
    <div>
      <h1 className="text-3xl font-semibold mb-1">
        Smart Study Plan
      </h1>
      <p className="text-slate-500 mb-8">
        Actionable plan based on your weakest areas.
      </p>

      <Card>
        <div className="space-y-3">
          {items.map(item => (
            <motion.div
              key={item.id}
              layout
              className="flex justify-between items-center bg-slate-50 dark:bg-slate-700 rounded-lg px-4 py-3"
            >
              <span
                className={
                  item.revised
                    ? 'line-through text-slate-400'
                    : ''
                }
              >
                {item.topics.topic_name}
              </span>

              <input
                type="checkbox"
                checked={item.revised}
                onChange={e =>
                  toggle(item.id, e.target.checked)
                }
                className="accent-indigo-600"
              />
            </motion.div>
          ))}
        </div>
      </Card>
    </div>
  )
}

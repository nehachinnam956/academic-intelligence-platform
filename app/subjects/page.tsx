'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import Card from '../components/Card'
import { motion, AnimatePresence } from 'framer-motion'

type Topic = {
  topic_id: string
  topic_name: string
  weightage: number
}

type Subject = {
  subject_id: string
  subject_name: string
  topics: Topic[]
}

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [openId, setOpenId] = useState<string | null>(null)

  useEffect(() => {
    load()
  }, [])

  const load = async () => {
    const { data } = await supabase
      .from('subjects')
      .select(`
        subject_id,
        subject_name,
        topics (
          topic_id,
          topic_name,
          weightage
        )
      `)

    setSubjects(data || [])
  }

  const updateWeightage = async (
    topic_id: string,
    weightage: number
  ) => {
    await supabase
      .from('topics')
      .update({ weightage })
      .eq('topic_id', topic_id)

    load()
  }

  return (
    <div>
      <h1 className="text-3xl font-semibold mb-1">
        Subjects & Topics
      </h1>
      <p className="text-slate-500 mb-8">
        Manage syllabus structure and importance.
      </p>

      <div className="space-y-4">
        {subjects.map(subject => (
          <Card key={subject.subject_id}>
            <button
              onClick={() =>
                setOpenId(
                  openId === subject.subject_id
                    ? null
                    : subject.subject_id
                )
              }
              className="w-full flex justify-between items-center"
            >
              <span className="text-lg font-semibold">
                {subject.subject_name}
              </span>
              <span className="text-sm text-indigo-600">
                {openId === subject.subject_id
                  ? 'Hide'
                  : 'View'}
              </span>
            </button>

            <AnimatePresence>
              {openId === subject.subject_id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 space-y-3"
                >
                  {subject.topics.map(topic => (
                    <div
                      key={topic.topic_id}
                      className="flex justify-between items-center bg-slate-50 dark:bg-slate-700 rounded-lg px-4 py-3"
                    >
                      <span>{topic.topic_name}</span>
                      <input
                        type="number"
                        value={topic.weightage}
                        className="w-20 px-2 py-1 rounded border bg-white dark:bg-slate-800"
                        onChange={e =>
                          updateWeightage(
                            topic.topic_id,
                            Number(e.target.value)
                          )
                        }
                      />
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        ))}
      </div>
    </div>
  )
}

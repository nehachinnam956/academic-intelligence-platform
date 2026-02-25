'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { PieChart, Pie, Cell } from 'recharts'
import { supabase } from './lib/supabaseClient'
import Card from './components/Card'
import StatCard from './components/StatCard'

const cards = [
  {
    title: 'Subjects',
    desc: 'Explore syllabus and topics',
    href: '/subjects',
    color: 'from-indigo-500 to-purple-500',
  },
  {
    title: 'Weak Topics',
    desc: 'Identify improvement areas',
    href: '/weak-topics',
    color: 'from-rose-500 to-pink-500',
  },
  {
    title: 'Risk Analysis',
    desc: 'Academic risk prediction',
    href: '/risk',
    color: 'from-amber-500 to-orange-500',
  },
  {
    title: 'Study Plan',
    desc: 'Personalized study roadmap',
    href: '/recommendations',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'History',
    desc: 'Past risk trends',
    href: '/risk-history',
    color: 'from-violet-500 to-fuchsia-500',
  },
]

export default function Dashboard() {
  const [progress, setProgress] = useState(0)
  const [weakCount, setWeakCount] = useState(0)

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = async () => {
    const { data } = await supabase
      .from('topic_performance')
      .select('score, revised')

    if (!data || data.length === 0) return

    const weak = data.filter(d => d.score < 50)
    const completed = data.filter(d => d.revised)

    setWeakCount(weak.length)
    setProgress(
      Math.round((completed.length / data.length) * 100)
    )
  }

  const chartData = [
    { name: 'Completed', value: progress },
    { name: 'Remaining', value: 100 - progress },
  ]

  return (
    <div>
      {/* Header */}
      <h1 className="text-3xl font-semibold mb-1">
        Academic Intelligence Dashboard
      </h1>
      <p className="text-slate-500 mb-8">
        Track progress, risks, and study priorities.
      </p>

      {/* KPI Stats */}
      <div className="grid sm:grid-cols-3 gap-6 mb-10">
        <StatCard
          title="Weak Topics"
          value={weakCount}
          accent="text-rose-500"
        />
        <StatCard
          title="Study Completion"
          value={`${progress}%`}
          accent="text-emerald-500"
        />
        <StatCard
          title="Risk Status"
          value={weakCount > 5 ? 'High' : 'Low'}
          accent={
            weakCount > 5
              ? 'text-rose-500'
              : 'text-emerald-500'
          }
        />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Progress Ring */}
        <Card title="Study Progress">
          <div className="flex flex-col items-center">
            <PieChart width={200} height={200}>
              <Pie
                data={chartData}
                innerRadius={70}
                outerRadius={90}
                dataKey="value"
              >
                <Cell fill="#6366f1" />
                <Cell fill="#e5e7eb" />
              </Pie>
            </PieChart>
            <p className="mt-3 text-xl font-bold">
              {progress}% completed
            </p>
          </div>
        </Card>

        {/* Navigation Cards */}
        <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
          {cards.map(card => (
            <Link key={card.title} href={card.href}>
              <div
                className={`h-full rounded-2xl p-6 text-white bg-gradient-to-r ${card.color}
                shadow-md hover:shadow-xl hover:scale-[1.02] transition cursor-pointer`}
              >
                <h3 className="text-xl font-semibold mb-1">
                  {card.title}
                </h3>
                <p className="text-sm opacity-90">
                  {card.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

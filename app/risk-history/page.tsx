'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import Card from '../components/Card'

export default function RiskHistory() {
  const [history, setHistory] = useState<any[]>([])

  useEffect(() => {
    load()
  }, [])

  const load = async () => {
    const { data } = await supabase
      .from('risk_predictions')
      .select('*')
      .order('created_at', { ascending: false })

    setHistory(data || [])
  }

  return (
    <div>
      <h1 className="text-3xl font-semibold mb-1">
        Risk Prediction History
      </h1>
      <p className="text-slate-500 mb-8">
        Track how your academic risk has evolved.
      </p>

      <Card>
        <div className="space-y-4">
          {history.map(h => (
            <div
              key={h.prediction_id}
              className="flex justify-between items-center bg-slate-50 dark:bg-slate-700 rounded-lg px-4 py-3"
            >
              <div>
                <p className="font-semibold">
                  {h.risk_level} Risk
                </p>
                <p className="text-sm text-slate-500">
                  Pass Probability:{' '}
                  {Math.round(h.pass_probability * 100)}%
                </p>
              </div>

              <span className="text-xs text-slate-400">
                {new Date(h.created_at).toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

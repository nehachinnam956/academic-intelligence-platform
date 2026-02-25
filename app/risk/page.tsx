'use client'

import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function RiskPage() {
  const [attendance, setAttendance] = useState(71)
  const [risk, setRisk] = useState<'Low' | 'Medium' | 'High'>('High')
  const [saving, setSaving] = useState(false)

  const calculateRisk = (att: number) => {
    if (att < 75) return 'High'
    if (att < 85) return 'Medium'
    return 'Low'
  }

  const recalculateAndSave = async () => {
    const newRisk = calculateRisk(attendance)
    setRisk(newRisk)
    setSaving(true)

    await supabase.from('risk_predictions').insert({
      risk_level: newRisk,
      pass_probability:
        newRisk === 'High' ? 0.3 : newRisk === 'Medium' ? 0.6 : 0.9,
    })

    setSaving(false)
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Academic Risk Assessment
      </h1>

      <div className="bg-white p-6 rounded-xl shadow-sm space-y-5">
        <div>
          <label className="block mb-2">
            Attendance: {attendance}%
          </label>
          <input
            type="range"
            min="60"
            max="100"
            value={attendance}
            onChange={e => setAttendance(Number(e.target.value))}
            className="w-full"
          />
        </div>

        <div className="text-lg">
          Current Risk:{' '}
          <span
            className={
              risk === 'High'
                ? 'text-red-500'
                : risk === 'Medium'
                ? 'text-orange-500'
                : 'text-green-600'
            }
          >
            {risk}
          </span>
        </div>

        <button
          onClick={recalculateAndSave}
          disabled={saving}
          className="px-5 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
        >
          {saving ? 'Saving...' : 'Recalculate & Save Risk'}
        </button>
      </div>
    </div>
  )
}

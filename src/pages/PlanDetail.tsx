import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { api } from '../api/client'
import ExerciseLogger from '../components/ExerciseLogger'

export default function PlanDetail() {
  const { planId } = useParams()
  const userId = Number(localStorage.getItem('userId') || 123)
  const [plan, setPlan] = useState<any | null>(null)

  useEffect(() => {
    if (!planId) return
    api.getPlan(userId, planId).then(setPlan).catch(() => {})
  }, [planId, userId])

  if (!plan) return <p>Loading plan...</p>
  return (
    <div className="page-section">
      <div className="page-hero">
        <h2>Plan: {plan.splitName || plan.id}</h2>
        <div className="page-actions"><p className="text-muted">{plan.workoutType} · {plan.daysPerWeek} days/week</p></div>
      </div>
      <div>
        {plan.planForWeek?.days?.map((d: any) => (
          <div key={d.dayNumber} className="plan-day card soft elev-1">
            <h4>Day {d.dayNumber} — {d.dayOfWeek}</h4>
            <ul>
              {d.exercises.map((ex: any) => (
                <li key={ex.id} style={{ marginBottom: 8 }}>
                  <strong>{ex.name}</strong> — {ex.sets} sets · {ex.reps} reps
                  <div style={{ marginTop: 8 }}>
                    <ExerciseLogger planId={plan.id} exercise={ex} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

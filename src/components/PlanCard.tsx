import React from 'react'
import { Link as RouterLink } from 'react-router-dom'

export default function PlanCard({ plan }: { plan: any }) {
  const isLocal = String(plan.id || '').startsWith('localplan_')
  return (
    <article className="card">
      <h4>{plan.splitName || plan.splitType || 'Plan'} {isLocal && <span className="badge local" style={{ marginLeft: 8 }}>Local</span>}</h4>
      <p style={{ marginTop: 8, color: 'var(--muted)' }}>{plan.workoutType} · {plan.daysPerWeek} days/week</p>
      <p style={{ marginTop: 6, color: 'var(--muted)' }}>Start: {plan.startDate || '—'}</p>
      <div style={{ marginTop: 12 }}>
        <RouterLink to={`/plans/${plan.id}`} className="link-cta">Open <span className="arrow" aria-hidden></span></RouterLink>
      </div>
    </article>
  )
}

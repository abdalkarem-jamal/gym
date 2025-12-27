import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api/client'
import PlanCard from '../components/PlanCard'

export default function Plans() {
  const [plans, setPlans] = useState<any[]>([])
  const userId = Number(localStorage.getItem('userId') || 123)

  useEffect(() => {
    api.listPlans(userId).then((res) => setPlans(res?.plans || [])).catch(() => {})
  }, [userId])

  return (
    <div className="page-section">
      <div className="page-hero">
        <h2>Your Plans</h2>
        <div className="page-actions"><Link to="/plans/new" className="link-cta">+ Create New Plan <span className="arrow"/></Link></div>
      </div>
      <div className="cards">
        {plans.length === 0 && <p>No plans yet (or API unreachable).</p>}
        {plans.map((p, i) => (
          <PlanCard key={p.id} plan={p} />
        ))}
      </div>
    </div>
  )
}

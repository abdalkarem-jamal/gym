import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api/client'

export default function CreatePlan() {
  const [workoutType, setWorkoutType] = useState<'gym' | 'calisthenics'>('gym')
  const [daysPerWeek, setDaysPerWeek] = useState(4)
  const [split, setSplit] = useState('full-body')
  const [weeks, setWeeks] = useState(6)
  const [startDate, setStartDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [error, setError] = useState<string | null>(null)
  const nav = useNavigate()
  const userId = Number(localStorage.getItem('userId') || 123)
  const [hasActive, setHasActive] = useState(false)

  useEffect(() => {
    api.listPlans(userId, '?status=active').then((res) => {
      setHasActive((res?.plans || []).length > 0)
    }).catch(() => {})
  }, [userId])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    if (hasActive) {
      setError('You have an active plan. Finish or abandon it before creating a new one.')
      return
    }
    try {
      const payload = { split, workoutType, daysPerWeek, weeks, startDate }
      const res = await api.createPlan(userId, payload)
      nav(`/plans/${res.id}`)
    } catch (err: any) {
      setError(err?.message || 'Failed to create plan')
    }
  }

  return (
    <div className="page-section">
      <div className="page-hero">
        <h2>Create New Plan</h2>
        <div className="page-actions">
          <p className="text-muted">Weeks: {weeks} · {daysPerWeek} days/week</p>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="card">
        <div>
          <label>Workout Type</label>
          <select value={workoutType} onChange={(e) => setWorkoutType(e.target.value as any)}>
            <option value="gym">Gym</option>
            <option value="calisthenics">Calisthenics</option>
          </select>
        </div>
        <div>
          <label>Days per week</label>
          <input type="number" min={1} max={7} value={daysPerWeek} onChange={(e) => setDaysPerWeek(Number(e.target.value))} />
        </div>
        <div>
          <label>Split</label>
          <input value={split} onChange={(e) => setSplit(e.target.value)} />
        </div>
        <div>
          <label>Weeks</label>
          <input type="number" min={1} max={24} value={weeks} onChange={(e) => setWeeks(Number(e.target.value))} />
        </div>
        <div>
          <label>Start Date</label>
          <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
        </div>
        {error && <div style={{ color: 'red' }}>{error}</div>}
        <button type="submit">Create Plan</button>
      </form>
    </div>
  )
}

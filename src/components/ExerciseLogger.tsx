import React, { useState } from 'react'
import { api } from '../api/client'

type SetEntry = { setNumber: number; weight: number; reps: number }

export default function ExerciseLogger({ planId, exercise }: { planId: string; exercise: any }) {
  const userId = Number(localStorage.getItem('userId') || 123)
  const [sets, setSets] = useState<SetEntry[]>(() => {
    const initial = [] as SetEntry[]
    for (let i = 1; i <= (exercise.sets || 3); i++) initial.push({ setNumber: i, weight: 0, reps: 0 })
    return initial
  })
  const [status, setStatus] = useState<string | null>(null)

  function updateSet(idx: number, key: 'weight' | 'reps', value: number) {
    setSets((s) => s.map((r, i) => (i === idx ? { ...r, [key]: value } : r)))
  }

  async function submit() {
    setStatus('saving')
    try {
      const payload = { sets }
      await api.logExercise(userId, planId, exercise.exerciseId || exercise.id, payload)
      setStatus('saved')
    } catch (e: any) {
      setStatus('error')
    }
  }

  return (
    <div className="card">
      <h4>Log: {exercise.name}</h4>
      {sets.map((s, i) => (
        <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 6 }}>
          <div style={{ width: 40 }}>Set {s.setNumber}</div>
          <input type="number" placeholder="kg" value={s.weight} onChange={(e) => updateSet(i, 'weight', Number(e.target.value))} />
          <input type="number" placeholder="reps" value={s.reps} onChange={(e) => updateSet(i, 'reps', Number(e.target.value))} />
        </div>
      ))}
      <div>
        <button onClick={submit}>Save Log</button>
        {status === 'saving' && <span> Saving...</span>}
        {status === 'saved' && <span> Saved</span>}
        {status === 'error' && <span style={{ color: 'red' }}> Error</span>}
      </div>
    </div>
  )
}

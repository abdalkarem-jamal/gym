import React, { useEffect, useState } from 'react'
import { api } from '../api/client'
import ProgressChart from '../components/ProgressChart'

export default function Progress() {
  const userId = Number(localStorage.getItem('userId') || 123)
  const [exercises, setExercises] = useState<any[]>([])
  const [selected, setSelected] = useState<string | null>(null)
  const [progress, setProgress] = useState<any | null>(null)
  const [history, setHistory] = useState<any[]>([])

  useEffect(() => {
    api.listExercises('?limit=50').then((res) => setExercises(res?.exercises || [])).catch(() => {})
  }, [])

  useEffect(() => {
    if (!selected) return
    api.getExerciseProgress(userId, selected).then(setProgress).catch(() => setProgress(null))
    api.getExerciseHistory(userId, selected).then((res) => setHistory(res?.history || [])).catch(() => setHistory([]))
  }, [selected, userId])

  const chartValues = (progress?.progression || []).map((p: any) => p.maxWeight || 0)
  const chartLabels = (progress?.progression || []).map((p: any) => new Date(p.date).toLocaleDateString())

  return (
    <div className="page-section">
      <div className="page-hero">
        <h2>Progress & Analytics</h2>
        <div className="page-actions"><p className="text-muted">Track PRs & session trends</p></div>
      </div>
      <div>
        <label>Select Exercise</label>
        <select value={selected ?? ''} onChange={(e) => setSelected(e.target.value || null)}>
          <option value="">-- choose --</option>
          {exercises.map((ex) => <option key={ex.id} value={ex.id}>{ex.name}</option>)}
        </select>
      </div>

      {progress && (
        <div className="card elev-1" style={{ marginTop: 12 }}>
          <h3>{progress.exerciseName}</h3>
          <p>Sessions: {progress.totalSessions}</p>
          <p>PR Max Weight: {progress.personalRecords?.maxWeight ?? '-'}</p>
          <div style={{ marginTop: 12 }}>
            <ProgressChart values={chartValues} labels={chartLabels} />
          </div>
        </div>
      )}

      <h3 style={{ marginTop: 18 }}>Recent History</h3>
      {history.length === 0 && <p>No history.</p>}
      <ul>
        {history.map((h) => (
          <li key={h.date}>{new Date(h.date).toLocaleString()} — max {h.maxWeight ?? '-'}kg · sets {h.sets?.length ?? 0}</li>
        ))}
      </ul>
    </div>
  )
}

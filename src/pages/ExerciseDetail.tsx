import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { api } from '../api/client'

export default function ExerciseDetail() {
  const { id } = useParams()
  const userId = Number(localStorage.getItem('userId') || 123)
  const [detail, setDetail] = useState<any | null>(null)
  const [history, setHistory] = useState<any[]>([])
  const [progress, setProgress] = useState<any | null>(null)

  useEffect(() => {
    if (!id) return
    api.getExercise(id).then(setDetail).catch(() => {})
    api.getExerciseHistory(userId, id).then((res) => setHistory(res?.history || [])).catch(() => {})
    api.getExerciseProgress(userId, id).then(setProgress).catch(() => {})
  }, [id, userId])

  if (!detail) return <p>Loading exercise...</p>
  return (
    <div className="page-section">
      <div className="page-hero">
        <h2>{detail.name}</h2>
        <div className="page-actions"><p className="text-muted">{detail.difficulty || ''}</p></div>
      </div>
      <div style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
        <div style={{ flex: '0 0 320px' }}>
          <img src={detail.imageUrl} alt={detail.name} style={{ width: '100%', borderRadius: 8 }} />
        </div>
        <div style={{ flex: 1 }}>
          <p>{detail.description}</p>
          <h3>Instructions</h3>
          <ol>{(detail.instructions || []).map((s: string, i: number) => <li key={i}>{s}</li>)}</ol>

          <h3>Your History</h3>
          {history.length === 0 && <p>No history.</p>}
          <ul>
            {history.map((h) => (
              <li key={h.date}>{new Date(h.date).toLocaleString()} — max {h.maxWeight || '-'}kg</li>
            ))}
          </ul>

          <h3>Progress</h3>
          {progress ? (
            <div>
              <p>First: {progress.firstRecorded} · Last: {progress.lastRecorded}</p>
              <p>PRs: maxWeight {progress.personalRecords?.maxWeight ?? '-'}</p>
            </div>
          ) : (
            <p>No progress data.</p>
          )}
        </div>
      </div>
    </div>
  )
}

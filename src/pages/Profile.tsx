import React, { useEffect, useState } from 'react'
import { api } from '../api/client'

export default function Profile() {
  const [user, setUser] = useState<any>(null)
  const userId = Number(localStorage.getItem('userId') || 123)
  const [history, setHistory] = useState<any[]>([])
  const [height, setHeight] = useState<number | ''>('')
  const [weight, setWeight] = useState<number | ''>('')
  const [bodyFat, setBodyFat] = useState<number | ''>('')
  const [editing, setEditing] = useState(false)

  useEffect(() => {
    api.getUser(userId).then(setUser).catch(() => {})
    const key = `biometrics_history_${userId}`
    const stored = localStorage.getItem(key)
    if (stored) setHistory(JSON.parse(stored))
  }, [userId])

  function addSnapshot() {
    const snapshot = {
      date: new Date().toISOString(),
      height: height || user?.height || null,
      weight: weight || user?.weight || null,
      bodyFat: bodyFat || user?.bodyFat || null,
    }
    const key = `biometrics_history_${userId}`
    const updated = [snapshot, ...history]
    localStorage.setItem(key, JSON.stringify(updated))
    setHistory(updated)
    // send update to server
    api.updateUser(userId, { id: userId, height: snapshot.height, weight: snapshot.weight, bodyFat: snapshot.bodyFat }).then(() => {})
  }

  function startEdit() {
    setEditing(true)
    setHeight(user?.height ?? '')
    setWeight(user?.weight ?? '')
    setBodyFat(user?.bodyFat ?? '')
  }

  async function saveProfile() {
    const payload: any = { id: userId }
    if (height !== '') payload.height = height
    if (weight !== '') payload.weight = weight
    if (bodyFat !== '') payload.bodyFat = bodyFat
    try {
      const res = await api.updateUser(userId, payload)
      setUser(res)
      setEditing(false)
    } catch (e) {
      // ignore errors for now
    }
  }

  return (
    <div className="page-section">
      <div className="page-hero">
        <h2>Profile</h2>
        <div className="page-actions"><button className="link-ghost" onClick={() => {}}>Export</button></div>
      </div>
      {user ? (
        <div>
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Height:</strong> {user.height ?? '—'}</p>
          <p><strong>Weight:</strong> {user.weight ?? '—'}</p>
          <p><strong>Workout Type:</strong> {user.workoutType ?? '—'}</p>
          <p><strong>Days/Week:</strong> {user.daysPerWeek ?? '—'}</p>
          <hr />
          <h3>Record Biometrics Snapshot</h3>
          <div>
            <label>Height (cm)</label>
            <input type="number" value={height as any} onChange={(e) => setHeight(e.target.value === '' ? '' : Number(e.target.value))} />
          </div>
          <div>
            <label>Weight (kg)</label>
            <input type="number" value={weight as any} onChange={(e) => setWeight(e.target.value === '' ? '' : Number(e.target.value))} />
          </div>
          <div>
            <label>Body Fat %</label>
            <input type="number" value={bodyFat as any} onChange={(e) => setBodyFat(e.target.value === '' ? '' : Number(e.target.value))} />
          </div>
          <button onClick={addSnapshot}>Save Snapshot</button>
          {!editing ? <button onClick={startEdit} style={{ marginLeft: 8 }}>Edit Profile</button> : <>
            <button onClick={saveProfile} style={{ marginLeft: 8 }}>Save Profile</button>
            <button onClick={() => setEditing(false)} style={{ marginLeft: 8 }}>Cancel</button>
          </>}

          <h4>Biometrics History</h4>
          {history.length === 0 && <p>No snapshots yet.</p>}
          <ul>
            {history.map((s, i) => (
              <li key={i}>{new Date(s.date).toLocaleString()} — {s.weight ?? '-'}kg · {s.height ?? '-'}cm · {s.bodyFat ?? '-'}%</li>
            ))}
          </ul>
        </div>
      ) : (
        <p>Loading profile (requires API available)...</p>
      )}
    </div>
  )
}

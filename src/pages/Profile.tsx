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
        <div className="page-actions"><button className="btn-ghost" onClick={() => {}}>Export</button></div>
      </div>
      {user ? (
        <div className="profile-card">
          <div className="profile-main">
            <div className="profile-meta">
              <div className="avatar" aria-hidden>
                {user.username?.charAt(0).toUpperCase()}
              </div>
              <div>
                <h3 style={{ margin: 0 }}>{user.username}</h3>
                <p className="text-muted" style={{ marginTop: 6 }}>{user.email}</p>
                <div className="profile-actions">
                  <button className="btn btn-primary" onClick={() => {}}>Start Plan</button>
                  <button className="btn btn-ghost" onClick={startEdit}>Edit</button>
                </div>
              </div>
            </div>

            <div className="profile-details">
              <div className="detail-row"><strong>Height:</strong> <span>{user.height ?? '—'}</span></div>
              <div className="detail-row"><strong>Weight:</strong> <span>{user.weight ?? '—'}</span></div>
              <div className="detail-row"><strong>Workout Type:</strong> <span>{user.workoutType ?? '—'}</span></div>
              <div className="detail-row"><strong>Days/Week:</strong> <span>{user.daysPerWeek ?? '—'}</span></div>
            </div>
          </div>

          <hr />

          <h4 style={{ marginTop: 12 }}>Record Biometrics Snapshot</h4>
          <div className="form-grid">
            <div>
              <label>Height (cm)</label>
              <input className="form-input" type="number" value={height as any} onChange={(e) => setHeight(e.target.value === '' ? '' : Number(e.target.value))} />
            </div>
            <div>
              <label>Weight (kg)</label>
              <input className="form-input" type="number" value={weight as any} onChange={(e) => setWeight(e.target.value === '' ? '' : Number(e.target.value))} />
            </div>
            <div>
              <label>Body Fat %</label>
              <input className="form-input" type="number" value={bodyFat as any} onChange={(e) => setBodyFat(e.target.value === '' ? '' : Number(e.target.value))} />
            </div>
          </div>

          <div style={{ marginTop: 14 }}>
            <button className="btn btn-primary" onClick={addSnapshot}>Save Snapshot</button>
            {!editing ? (
              <button className="btn btn-ghost" onClick={startEdit} style={{ marginLeft: 10 }}>Edit Profile</button>
            ) : (
              <>
                <button className="btn btn-primary" onClick={saveProfile} style={{ marginLeft: 10 }}>Save Profile</button>
                <button className="btn btn-ghost" onClick={() => setEditing(false)} style={{ marginLeft: 10 }}>Cancel</button>
              </>
            )}
          </div>

          <h4 style={{ marginTop: 18 }}>Biometrics History</h4>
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

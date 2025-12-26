import React, { useEffect, useState } from 'react'
import { api } from '../api/client'
import ExerciseCard from '../components/ExerciseCard'

export default function Exercises() {
  const [exercises, setExercises] = useState<any[]>([])

  useEffect(() => {
    api.listExercises('?limit=20').then((res) => setExercises(res?.exercises || [])).catch(() => {})
  }, [])

  return (
    <div className="page-section">
      <div className="page-hero">
        <h2>Exercise Catalog</h2>
        <div className="page-actions"><p className="text-muted">{exercises.length} exercises</p></div>
      </div>
      <div className="cards">
        {exercises.length === 0 && <p>No exercises or API unreachable.</p>}
        {exercises.map((ex) => (
          <ExerciseCard key={ex.id} exercise={ex} />
        ))}
      </div>
    </div>
  )
}

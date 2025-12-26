import React from 'react'
import { Link } from 'react-router-dom'

export default function ExerciseCard({ exercise }: { exercise: any }) {
  return (
    <div className="card">
      <img src={exercise.imageUrl} alt={exercise.name} className="thumb" />
      <h4><Link to={`/exercises/${exercise.id}`}>{exercise.name}</Link></h4>
      <p>{(exercise.targetMuscles || []).join(', ')}</p>
      <p>Type: {exercise.type}</p>
    </div>
  )
}

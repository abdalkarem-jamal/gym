import React from 'react'
import { Link } from 'react-router-dom'

function makeInlineSvg(title: string, subtitle = '', color = '#1E63FF') {
  const svg = `
    <svg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'>
      <rect width='100%' height='100%' fill='${color}11' />
      <rect x='40' y='40' rx='18' ry='18' width='1120' height='720' fill='%23000' opacity='0.06'/>
      <text x='60' y='120' font-family='Inter, Arial, sans-serif' font-size='36' fill='${color}' font-weight='700'>${title}</text>
      ${subtitle ? `<text x='60' y='170' font-family='Inter, Arial, sans-serif' font-size='20' fill='%23666'>${subtitle}</text>` : ''}
    </svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

const TYPE_COLOR: Record<string, string> = {
  'Bodyweight': '#06b6d4',
  'Isometric': '#7c3aed',
  'Assisted/Weighted': '#f59e0b',
}

export default function ExerciseCard({ exercise }: { exercise: any }) {
  const color = TYPE_COLOR[exercise.type] || '#1E63FF'
  const fallback = exercise.fallbackImage || makeInlineSvg(exercise.name, exercise.targetMuscles?.join(', '), color)
  const imgSrc = exercise.imageUrl || fallback

  // if (typeof console !== 'undefined') console.debug('Exercise image src:', imgSrc.slice(0, 80))

  return (
    <article className="card">
      <div className="exercise-thumb-wrap">
        <img
          src={imgSrc}
          alt={exercise.name}
          className="exercise-thumb"
          loading="lazy"
          onError={(e) => {
            if (e.currentTarget.src !== fallback) e.currentTarget.src = fallback
          }}
        />
        {exercise.type && <span className="type-badge">{exercise.type}</span>}
      </div>
      <h4 style={{ marginTop: 12 }}><Link to={`/exercises/${exercise.id}`}>{exercise.name}</Link></h4>
      <p className="text-muted" style={{ marginTop: 6 }}>{(exercise.targetMuscles || []).join(', ')}</p>
      <p style={{ marginTop: 8 }}>{exercise.description}</p>
      {/* <div style={{ marginTop: 8, fontSize: 12, color: '#6b7280' }}>Image src: {exercise.imageUrl || 'inline fallback'}</div> */}
    </article>
  )
}

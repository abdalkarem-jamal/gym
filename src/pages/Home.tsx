import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="page-section">
      <div className="page-hero">
        <h1>Gym & Calisthenics Training App</h1>
        <div className="page-actions">
          <Link to="/plans" className="link-ghost">Plans</Link>
          <Link to="/exercises" className="link-ghost">Exercises</Link>
        </div>
      </div>
      <p>Generate 6-week training plans, log workouts, and track progress.</p>
      <ul>
        <li><Link to="/profile">Profile</Link></li>
        <li><Link to="/plans">Plans</Link></li>
        <li><Link to="/exercises">Exercises</Link></li>
      </ul>
    </div>
  )
}

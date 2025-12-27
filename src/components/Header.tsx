import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Header() {
  const { user, logout } = useAuth()

  return (
    <header className="header">
      <div className="container site-header header-inner">
        <div className="brand">
          <div className="logo" aria-hidden />
          <Link to="/">GymApp</Link>
        </div>
        <nav>
          <Link to="/plans" className="header-link">Plans</Link>
          <Link to="/exercises" className="header-link">Exercises</Link>
          <Link to="/progress" className="header-link">Progress</Link>
          <Link to="/profile" className="header-link">Profile</Link>
          {!user ? (
            <>
              <Link to="/login" className="btn btn-ghost" style={{ marginLeft: 12 }}>Login</Link>
              <Link to="/signup" className="btn btn-primary" style={{ marginLeft: 12 }}>Sign Up</Link>
            </>
          ) : (
            <button onClick={() => logout()} className="btn btn-ghost" style={{ marginLeft: 12 }}>Logout</button>
          )}
        </nav>
      </div>
    </header>
  )
}

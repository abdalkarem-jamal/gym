import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const nav = useNavigate()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    try {
      await login({ email, password })
      nav('/plans')
    } catch (err: any) {
      setError(err?.message || 'Login failed')
    }
  }

  return (
    <div className="page-section">
      <div className="page-hero">
        <h2>Login</h2>
      </div>
      <form onSubmit={handleSubmit} aria-labelledby="login-heading">
        <div>
          <label htmlFor="login-email">Email</label>
          <input id="login-email" aria-required="true" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label htmlFor="login-password">Password</label>
          <input id="login-password" type="password" aria-required="true" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <div role="status" aria-live="polite">{error && <div style={{ color: 'red' }}>{error}</div>}</div>
        <button type="submit">Login</button>
      </form>
    </div>
  )
}

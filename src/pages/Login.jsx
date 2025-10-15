import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  function validate() {
    const e = {}
    if (!email) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Enter a valid email'
    if (!password) e.password = 'Password is required'
    return e
  }

  async function handleSubmit(ev) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) {
      setLoading(true)
      try {
        const resp = await fetch('http://localhost:4000/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        })
        const data = await resp.json()
        if (!resp.ok) {
          setErrors({ form: data.message || 'Login failed' })
          setLoading(false)
          return
        }

        // store token and user (demo)
        localStorage.setItem('token', data.token)
        localStorage.setItem('user', JSON.stringify(data.user))
        navigate('/home')
      } catch (err) {
        setErrors({ form: 'Network error. Please try again.' })
      } finally {
        setLoading(false)
      }
    }
  }

  return (
    <div className="page center themed-bg">
      <form className="card" onSubmit={handleSubmit} noValidate>
        <div className="badge">Testing Theme</div>
        <h2>Welcome back</h2>
        <p className="muted">Sign in to continue to your dashboard</p>

        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!errors.email}
          />
        </label>
        {errors.email && <div className="error">{errors.email}</div>}

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={!!errors.password}
          />
        </label>
        {errors.password && <div className="error">{errors.password}</div>}

        {errors.form && <div className="error form-error">{errors.form}</div>}

        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Signing in...' : 'Log in'}
        </button>
      </form>
    </div>
  )
}

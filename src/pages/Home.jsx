import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()
  function handleLogout() {
    localStorage.removeItem('auth')
    navigate('/')
  }
  return (
    <div className="page center">
      <div className="card">
        <h2>Home</h2>
        <p>Welcome — you are logged in (dummy auth).</p>
        <button className="btn" onClick={handleLogout}>
          Log out
        </button>
      </div>
    </div>
  )
}

import { useState } from 'react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

function Login({ onLoginSuccess }) {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  })
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loadingAction, setLoadingAction] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }))
  }

  const handleSubmit = async (event, endpoint) => {
    event.preventDefault()
    setMessage('')
    setError('')

    const username = formData.username.trim()
    const password = formData.password

    if (!username || !password) {
      setError('Username and password are required')
      return
    }

    setLoadingAction(endpoint)

    try {
      const response = await fetch(`${API_URL}/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username,
          password,
        }),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(data.detail || 'Request failed')
      }

      setMessage(data.message || 'Login successful')
      setFormData({
        username: '',
        password: '',
      })
      onLoginSuccess()
    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoadingAction('')
    }
  }

  return (
    <main className="login-page">
      <section className="login-panel" aria-labelledby="login-title">
        <div>
          <p className="eyebrow">To-do List</p>
          <h1 id="login-title">Sign in</h1>
        </div>

        <form
          className="login-form"
          onSubmit={(event) => handleSubmit(event, 'login')}
        >
          <label>
            Username
            <input
              name="username"
              type="text"
              value={formData.username}
              onChange={handleChange}
              autoComplete="username"
              required
            />
          </label>

          <label>
            Password
            <input
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              autoComplete="current-password"
              required
            />
          </label>

          <div className="login-actions">
            <button type="submit" disabled={Boolean(loadingAction)}>
              {loadingAction === 'login' ? 'Signing in...' : 'Login'}
            </button>
            <button
              className="secondary-button"
              type="button"
              disabled={Boolean(loadingAction)}
              onClick={(event) => handleSubmit(event, 'newuser')}
            >
              {loadingAction === 'newuser' ? 'Creating...' : 'New user'}
            </button>
          </div>
        </form>

        {message && <p className="status success">{message}</p>}
        {error && <p className="status error">{error}</p>}
      </section>
    </main>
  )
}

export default Login

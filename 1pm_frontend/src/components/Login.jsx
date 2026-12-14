import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Login() {
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, password }),
      })
      const result = await response.json()

      if (response.ok && result.login === true && result.token) {
        localStorage.setItem('token', result.token)
        navigate('/home', { replace: true })
      } else if (result.login === false) {
        setError('Incorrect phone number or password.')
      } else {
        setError('Login failed. Check your details or try again later.')
      }
    } catch {
      setError('Unable to reach the server or read its response. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Log in</h2>
      <p>Welcome back! Use your registered phone number.</p>
      <label>
        Phone number
        <input
          type="tel"
          name="phone"
          autoComplete="username"
          placeholder="Enter your phone number"
          value={phone}
          onChange={event => setPhone(event.target.value)}
          required
        />
      </label>
      <label>
        Password
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          onChange={event => setPassword(event.target.value)}
          required
        />
      </label>
      <button disabled={loading}>
        {loading ? 'Please wait…' : 'Log in'}
      </button>
      {error && <p role="alert">{error}</p>}
      <p className="switch">
        New here? <Link to="/register">Create an account</Link>
      </p>
    </form>
  )
}

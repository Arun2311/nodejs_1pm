import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Register() {
  const [name, setName] = useState('')
  const [mail, setMail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSuccess(false)
    setLoading(true)

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, mail, phone, password }),
      })
      const result = await response.json()

      if (response.ok && result.data?._id) {
        setSuccess(true)
        setPassword('')
      } else {
        setError('Registration failed. Check your details and try again.')
      }
    } catch {
      setError('Unable to reach the server or read its response. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create account</h2>
      <p>Enter your details to get started.</p>
      <label>
        Full name
        <input
          type="text"
          name="name"
          autoComplete="name"
          placeholder="Alex Morgan"
          value={name}
          onChange={event => setName(event.target.value)}
          required
        />
      </label>
      <label>
        Email
        <input
          type="email"
          name="mail"
          autoComplete="email"
          placeholder="alex@example.com"
          value={mail}
          onChange={event => setMail(event.target.value)}
          required
        />
      </label>
      <label>
        Phone number
        <input
          type="tel"
          name="phone"
          autoComplete="tel"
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
          autoComplete="new-password"
          placeholder="Create a password"
          value={password}
          onChange={event => setPassword(event.target.value)}
          required
        />
      </label>
      <button disabled={loading}>
        {loading ? 'Please wait…' : 'Register'}
      </button>
      {error && <p role="alert">{error}</p>}
      {success && <p role="status">Account created. You can now log in.</p>}
      <p className="switch">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </form>
  )
}

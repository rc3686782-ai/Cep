import { useState } from 'react'

export default function Register() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    sessionId: '1',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }))

  if (submitted) {
    return (
      <div className="container page">
        <div className="card" style={{ maxWidth: 480, margin: '2rem auto', textAlign: 'center' }}>
          <h2 className="section-title">Registration confirmed</h2>
          <p className="section-subtitle">Participant ID: <strong>CEP2-2025-{String(Math.floor(Math.random() * 9999)).padStart(4, '0')}</strong></p>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
            A confirmation email with session details and joining instructions has been sent to {form.email}.
          </p>
          <button type="button" className="btn btn-primary" onClick={() => setSubmitted(false)}>Register again</button>
        </div>
      </div>
    )
  }

  return (
    <div className="container page">
      <h1 className="section-title">Register for a session</h1>
      <p className="section-subtitle">Validation and database integration (demo: confirmation only).</p>
      <form onSubmit={handleSubmit} className="card register-form">
        <label>
          Full name *
          <input
            type="text"
            required
            value={form.name}
            onChange={e => update('name', e.target.value)}
            placeholder="Your name"
          />
        </label>
        <label>
          Email *
          <input
            type="email"
            required
            value={form.email}
            onChange={e => update('email', e.target.value)}
            placeholder="you@example.com"
          />
        </label>
        <label>
          Phone
          <input
            type="tel"
            value={form.phone}
            onChange={e => update('phone', e.target.value)}
            placeholder="+1 234 567 8900"
          />
        </label>
        <label>
          Session
          <select value={form.sessionId} onChange={e => update('sessionId', e.target.value)}>
            <option value="1">Intro to React (Feb 10, 2:00 PM)</option>
            <option value="2">API Design Best Practices (Feb 11, 10:00 AM)</option>
            <option value="3">DevOps & CI/CD (Feb 12, 3:30 PM)</option>
          </select>
        </label>
        <button type="submit" className="btn btn-primary">Submit registration</button>
      </form>
      <style>{`
        .page { padding: 2rem 1.5rem; }
        .register-form { max-width: 480px; }
        .register-form label {
          display: block;
          margin-bottom: 1rem;
          font-size: 0.9rem;
          font-weight: 500;
        }
        .register-form input,
        .register-form select {
          display: block;
          width: 100%;
          margin-top: 0.35rem;
          padding: 0.75rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border);
          background: var(--bg);
          color: var(--text);
        }
        .register-form button { margin-top: 0.5rem; }
      `}</style>
    </div>
  )
}

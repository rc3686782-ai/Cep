import { useState } from 'react'

export default function Feedback() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ sessionId: '1', rating: 5, comment: '' })

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  if (sent) {
    return (
      <div className="container page">
        <div className="card" style={{ maxWidth: 420, margin: '2rem auto', textAlign: 'center' }}>
          <h2 className="section-title">Thank you</h2>
          <p className="section-subtitle">Your feedback has been recorded. Analytics and AI summary are available to organizers.</p>
          <button type="button" className="btn btn-primary" onClick={() => setSent(false)}>Submit another</button>
        </div>
      </div>
    )
  }

  return (
    <div className="container page">
      <h1 className="section-title">Feedback</h1>
      <p className="section-subtitle">Sent automatically after session completion; you can also submit here.</p>

      <div className="dashboard-grid" style={{ marginBottom: '2rem' }}>
        <div className="card">
          <h3>Analytics (organizer)</h3>
          <p className="muted">Dashboard shows ratings, satisfaction levels, and improvement areas.</p>
          <div className="mock-chart">
            <div className="bar" style={{ height: '80%' }} /><div className="bar" style={{ height: '60%' }} /><div className="bar" style={{ height: '90%' }} /><div className="bar" style={{ height: '70%' }} />
          </div>
        </div>
        <div className="card">
          <h3>AI summary</h3>
          <p className="muted">AI analyzes feedback and highlights strengths and improvement suggestions.</p>
          <p className="muted small">Report generated after sufficient responses.</p>
        </div>
      </div>

      <form onSubmit={submit} className="card feedback-form">
        <h3>Submit feedback</h3>
        <label>
          Session
          <select value={form.sessionId} onChange={e => setForm(f => ({ ...f, sessionId: e.target.value }))}>
            <option value="1">Intro to React</option>
            <option value="2">API Design Best Practices</option>
            <option value="3">DevOps & CI/CD</option>
          </select>
        </label>
        <label>
          Rating (1–5)
          <div className="rating-stars">
            {[1, 2, 3, 4, 5].map(n => (
              <button key={n} type="button" className={`star ${form.rating >= n ? 'on' : ''}`} onClick={() => setForm(f => ({ ...f, rating: n }))}>★</button>
            ))}
          </div>
        </label>
        <label>
          Comment
          <textarea value={form.comment} onChange={e => setForm(f => ({ ...f, comment: e.target.value }))} placeholder="Optional" rows={3} />
        </label>
        <button type="submit" className="btn btn-primary">Submit feedback</button>
      </form>

      <style>{`
        .page { padding: 2rem 1.5rem; }
        .dashboard-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.5rem; }
        .card h3 { margin-bottom: 0.5rem; }
        .muted { color: var(--text-muted); font-size: 0.9rem; }
        .small { font-size: 0.85rem; }
        .mock-chart { display: flex; align-items: flex-end; gap: 8px; height: 80px; margin-top: 0.5rem; }
        .mock-chart .bar { width: 24px; background: var(--primary); border-radius: 4px 4px 0 0; }
        .feedback-form { max-width: 480px; }
        .feedback-form label { display: block; margin-bottom: 1rem; font-weight: 500; }
        .feedback-form select, .feedback-form textarea {
          display: block; width: 100%; margin-top: 0.35rem;
          padding: 0.75rem; border-radius: var(--radius-sm); border: 1px solid var(--border);
          background: var(--bg); color: var(--text);
        }
        .rating-stars { display: flex; gap: 0.25rem; margin-top: 0.35rem; }
        .rating-stars .star { background: none; border: none; font-size: 1.5rem; color: var(--text-muted); }
        .rating-stars .star.on { color: var(--warning); }
      `}</style>
    </div>
  )
}

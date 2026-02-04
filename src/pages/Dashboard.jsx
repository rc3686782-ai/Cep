import { Link } from 'react-router-dom'

const MY_SESSIONS = [
  { id: 1, title: 'Intro to React', date: 'Feb 10, 2025', time: '2:00 PM', status: 'upcoming', certified: false },
  { id: 2, title: 'API Design', date: 'Feb 8, 2025', time: '10:00 AM', status: 'completed', certified: true },
]

export default function Dashboard() {
  return (
    <div className="container page">
      <h1 className="section-title">My Dashboard</h1>
      <p className="section-subtitle">Your sessions, reminders, and certificates in one place.</p>

      <div className="dashboard-grid">
        <div className="card">
          <h3>Upcoming sessions</h3>
          <p className="muted">Reminders (email/WhatsApp) 24h and 1h before. Add to Google Calendar after registration.</p>
          <ul className="session-list">
            {MY_SESSIONS.filter(s => s.status === 'upcoming').map(s => (
              <li key={s.id}>
                <strong>{s.title}</strong> — {s.date} at {s.time}
              </li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h3>Certificates</h3>
          <p className="muted">Eligible participants receive certificates by email after session completion.</p>
          <ul className="session-list">
            {MY_SESSIONS.filter(s => s.certified).map(s => (
              <li key={s.id}>
                <strong>{s.title}</strong> — <span className="cert-badge">Certificate sent</span>
              </li>
            ))}
            {MY_SESSIONS.filter(s => s.certified).length === 0 && <li className="muted">No certificates yet.</li>}
          </ul>
        </div>
      </div>

      <div className="card quick-links">
        <h3>Quick actions</h3>
        <div className="quick-grid">
          <Link to="/schedule" className="btn btn-ghost">View schedule</Link>
          <Link to="/attendance" className="btn btn-ghost">Mark attendance</Link>
          <Link to="/certificates" className="btn btn-ghost">My Certificates</Link>
          <Link to="/feedback" className="btn btn-ghost">Give feedback</Link>
          <Link to="/quiz" className="btn btn-ghost">Take quiz</Link>
          <Link to="/content" className="btn btn-ghost">Session content</Link>
        </div>
      </div>

      <style>{`
        .page { padding: 2rem 1.5rem; }
        .dashboard-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.5rem; margin-bottom: 2rem; }
        .card h3 { margin-bottom: 0.35rem; }
        .card .muted { color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1rem; }
        .session-list { list-style: none; }
        .session-list li { padding: 0.5rem 0; border-bottom: 1px solid var(--border); }
        .session-list li:last-child { border-bottom: none; }
        .cert-badge { color: var(--success); font-size: 0.85rem; }
        .quick-links { margin-top: 1rem; }
        .quick-grid { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 0.75rem; }
      `}</style>
    </div>
  )
}

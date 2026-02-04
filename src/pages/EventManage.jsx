import { useState } from 'react'

const MOCK_SPEAKERS = [
  { id: 1, name: 'Jane Doe', sessions: ['Intro to React'], available: 'Feb 10–12' },
  { id: 2, name: 'John Smith', sessions: ['API Design'], available: 'Feb 11–13' },
  { id: 3, name: 'Alex Lee', sessions: ['DevOps & CI/CD'], available: 'Feb 12–14' },
]

const MOCK_RESOURCES = [
  { name: 'Room A', type: 'Venue', assigned: 'Intro to React, DevOps' },
  { name: 'Room B', type: 'Venue', assigned: 'API Design' },
  { name: 'Projector 1', type: 'Equipment', assigned: 'Room A' },
]

export default function EventManage() {
  const [tab, setTab] = useState('timetable')

  return (
    <div className="container page">
      <h1 className="section-title">Event management (admin)</h1>
      <p className="section-subtitle">Timetable generation, speaker management, and resource allocation.</p>

      <div className="admin-tabs">
        <button type="button" className={tab === 'timetable' ? 'active' : ''} onClick={() => setTab('timetable')}>Timetable</button>
        <button type="button" className={tab === 'speakers' ? 'active' : ''} onClick={() => setTab('speakers')}>Speakers</button>
        <button type="button" className={tab === 'resources' ? 'active' : ''} onClick={() => setTab('resources')}>Resources</button>
      </div>

      {tab === 'timetable' && (
        <div className="card">
          <h3>Optimized session timetable</h3>
          <p className="muted">Generated from speaker availability and resources. Drag to reschedule (demo).</p>
          <div className="table-wrap">
            <table className="admin-table">
              <thead>
                <tr><th>Session</th><th>Speaker</th><th>Date & time</th><th>Room</th></tr>
              </thead>
              <tbody>
                <tr><td>Intro to React</td><td>Jane Doe</td><td>Feb 10, 14:00</td><td>Room A</td></tr>
                <tr><td>API Design Best Practices</td><td>John Smith</td><td>Feb 11, 10:00</td><td>Room B</td></tr>
                <tr><td>DevOps & CI/CD</td><td>Alex Lee</td><td>Feb 12, 15:30</td><td>Room A</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'speakers' && (
        <div className="card">
          <h3>Speaker management</h3>
          <p className="muted">Profiles, session assignments, and availability.</p>
          <div className="speaker-list">
            {MOCK_SPEAKERS.map(s => (
              <div key={s.id} className="speaker-row">
                <div>
                  <strong>{s.name}</strong>
                  <span className="muted"> — {s.sessions.join(', ')}</span>
                </div>
                <span className="avail">Available: {s.available}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'resources' && (
        <div className="card">
          <h3>Resource allocation</h3>
          <p className="muted">Rooms, equipment, and technical resources.</p>
          <div className="resource-list">
            {MOCK_RESOURCES.map((r, i) => (
              <div key={i} className="resource-row">
                <strong>{r.name}</strong>
                <span className="type">{r.type}</span>
                <span className="muted">→ {r.assigned}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <style>{`
        .page { padding: 2rem 1.5rem; }
        .admin-tabs { display: flex; gap: 0.5rem; margin-bottom: 1.5rem; }
        .admin-tabs button {
          padding: 0.6rem 1.2rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border);
          background: var(--bg-card);
          color: var(--text-muted);
        }
        .admin-tabs button.active { background: var(--primary-dim); color: white; border-color: var(--primary-dim); }
        .card h3 { margin-bottom: 0.35rem; }
        .muted { color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1rem; }
        .table-wrap { overflow-x: auto; }
        .admin-table { width: 100%; border-collapse: collapse; }
        .admin-table th, .admin-table td { padding: 0.75rem; text-align: left; border-bottom: 1px solid var(--border); }
        .admin-table th { color: var(--text-muted); font-weight: 500; font-size: 0.9rem; }
        .speaker-list, .resource-list { display: flex; flex-direction: column; gap: 0.75rem; }
        .speaker-row, .resource-row { display: flex; align-items: center; gap: 1rem; flex-wrap: wrap; padding: 0.5rem 0; border-bottom: 1px solid var(--border); }
        .avail { font-size: 0.85rem; color: var(--success); }
        .type { font-size: 0.85rem; color: var(--primary); }
      `}</style>
    </div>
  )
}

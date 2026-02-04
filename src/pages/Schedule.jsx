import { useState } from 'react'

const MOCK_SESSIONS = [
  { id: 1, title: 'Intro to React', speaker: 'Jane Doe', date: '2025-02-10', time: '14:00', venue: 'Room A', link: 'https://meet.example.com/react' },
  { id: 2, title: 'API Design Best Practices', speaker: 'John Smith', date: '2025-02-11', time: '10:00', venue: 'Room B', link: 'https://meet.example.com/api' },
  { id: 3, title: 'DevOps & CI/CD', speaker: 'Alex Lee', date: '2025-02-12', time: '15:30', venue: 'Room A', link: 'https://meet.example.com/devops' },
]

export default function Schedule() {
  const [filter, setFilter] = useState('')

  const filtered = MOCK_SESSIONS.filter(
    s => !filter || s.title.toLowerCase().includes(filter.toLowerCase()) || s.speaker.toLowerCase().includes(filter.toLowerCase())
  )

  return (
    <div className="container page">
      <h1 className="section-title">Session Schedule</h1>
      <p className="section-subtitle">Real-time session details: date, time, speaker, venue, and link.</p>
      <div className="toolbar">
        <input
          type="search"
          placeholder="Search by title or speaker..."
          value={filter}
          onChange={e => setFilter(e.target.value)}
          className="search-input"
        />
      </div>
      <div className="schedule-list">
        {filtered.map(s => (
          <div key={s.id} className="card schedule-card">
            <div className="schedule-main">
              <h3>{s.title}</h3>
              <p className="speaker">Speaker: {s.speaker}</p>
              <p className="meta">{s.date} · {s.time}</p>
              <p className="venue">Venue: {s.venue}</p>
              <a href={s.link} target="_blank" rel="noopener noreferrer" className="link">Join link →</a>
            </div>
          </div>
        ))}
      </div>
      <style>{`
        .page { padding: 2rem 1.5rem; }
        .toolbar { margin-bottom: 1.5rem; }
        .search-input {
          width: 100%;
          max-width: 400px;
          padding: 0.75rem 1rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border);
          background: var(--bg-card);
          color: var(--text);
        }
        .schedule-list { display: flex; flex-direction: column; gap: 1rem; }
        .schedule-card { display: flex; flex-wrap: wrap; gap: 1rem; }
        .schedule-main h3 { margin-bottom: 0.35rem; }
        .schedule-main .speaker, .schedule-main .meta { color: var(--text-muted); font-size: 0.9rem; }
        .schedule-main .venue { margin-top: 0.5rem; font-size: 0.9rem; }
        .schedule-main .link { margin-top: 0.5rem; display: inline-block; }
      `}</style>
    </div>
  )
}

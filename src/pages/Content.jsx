import { useState } from 'react'

const MOCK_CONTENT = [
  { id: 1, title: 'Intro to React', type: 'Recording', date: 'Feb 8, 2025', link: '#', released: true },
  { id: 2, title: 'Intro to React', type: 'Slides (PPT)', date: 'Feb 8, 2025', link: '#', released: true },
  { id: 3, title: 'API Design', type: 'Notes', date: 'Feb 9, 2025', link: '#', released: true },
  { id: 4, title: 'DevOps & CI/CD', type: 'Recording', date: 'Scheduled Feb 12', link: null, released: false },
]

export default function Content() {
  const [filter, setFilter] = useState('all')

  const list = filter === 'released' ? MOCK_CONTENT.filter(c => c.released) : MOCK_CONTENT

  return (
    <div className="container page">
      <h1 className="section-title">Session content</h1>
      <p className="section-subtitle">PPTs, notes, and recordings shared after session completion; cloud storage and secure links.</p>

      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <h3>Auto content sharing</h3>
        <p className="muted">Content is released based on session completion or predefined dates. Uploaded to cloud storage with secure access links.</p>
        <div className="filter-tabs">
          <button type="button" className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>All</button>
          <button type="button" className={filter === 'released' ? 'active' : ''} onClick={() => setFilter('released')}>Released only</button>
        </div>
      </div>

      <div className="content-list">
        {list.map(c => (
          <div key={c.id} className="card content-item">
            <div className="content-info">
              <h4>{c.title}</h4>
              <span className="content-type">{c.type}</span>
              <span className="content-date">{c.date}</span>
            </div>
            {c.released && c.link ? (
              <a href={c.link} className="btn btn-primary">Download / View</a>
            ) : (
              <span className="locked">Available after session</span>
            )}
          </div>
        ))}
      </div>

      <style>{`
        .page { padding: 2rem 1.5rem; }
        .card h3 { margin-bottom: 0.35rem; }
        .muted { color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1rem; }
        .filter-tabs { display: flex; gap: 0.5rem; }
        .filter-tabs button {
          padding: 0.5rem 1rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border);
          background: var(--bg);
          color: var(--text-muted);
          font-size: 0.9rem;
        }
        .filter-tabs button.active { background: var(--primary-dim); color: white; border-color: var(--primary-dim); }
        .content-list { display: flex; flex-direction: column; gap: 0.75rem; }
        .content-item { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem; }
        .content-info h4 { margin-bottom: 0.25rem; }
        .content-type { font-size: 0.85rem; color: var(--primary); margin-right: 0.75rem; }
        .content-date { font-size: 0.85rem; color: var(--text-muted); }
        .locked { color: var(--text-muted); font-size: 0.9rem; }
      `}</style>
    </div>
  )
}

import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/schedule', label: 'Schedule' },
  { to: '/register', label: 'Register' },
  { to: '/attendance', label: 'Attendance' },
  { to: '/dashboard', label: 'My Dashboard' },
  { to: '/certificates', label: 'Certificates' },
  { to: '/feedback', label: 'Feedback' },
  { to: '/quiz', label: 'Quiz' },
  { to: '/content', label: 'Content' },
  { to: '/faq', label: 'FAQ' },
  { to: '/admin', label: 'Event Admin' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="nav-logo">
          <span className="nav-logo-icon">◉</span>
          SessionFlow
        </Link>
        <button
          type="button"
          className="nav-toggle"
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          <span className={open ? 'open' : ''} />
          <span className={open ? 'open' : ''} />
          <span className={open ? 'open' : ''} />
        </button>
        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
      <style>{`
        .nav {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(15, 11, 30, 0.95);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border);
        }
        .nav-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 3.5rem;
        }
        .nav-logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 700;
          font-size: 1.25rem;
          color: var(--text);
        }
        .nav-logo:hover { color: var(--primary); }
        .nav-logo-icon { color: var(--primary); }
        .nav-toggle {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          padding: 8px;
        }
        .nav-toggle span {
          display: block;
          width: 22px;
          height: 2px;
          background: var(--text);
          transition: transform 0.2s;
        }
        .nav-toggle span.open:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
        .nav-toggle span.open:nth-child(2) { opacity: 0; }
        .nav-toggle span.open:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }
        .nav-link {
          padding: 0.5rem 0.75rem;
          border-radius: var(--radius-sm);
          color: var(--text-muted);
          font-size: 0.9rem;
          font-weight: 500;
        }
        .nav-link:hover { color: var(--text); background: rgba(255,255,255,0.05); }
        .nav-link.active { color: var(--primary); background: rgba(139, 92, 246, 0.2); }
        @media (max-width: 900px) {
          .nav-toggle { display: flex; }
          .nav-links {
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            flex-direction: column;
            background: var(--bg-card);
            border-bottom: 1px solid var(--border);
            padding: 1rem;
            gap: 0.25rem;
            display: none;
          }
          .nav-links.open { display: flex; }
        }
      `}</style>
    </header>
  )
}

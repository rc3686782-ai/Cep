import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">SessionFlow</div>
        <div className="footer-links">
          <Link to="/schedule">Schedule</Link>
          <Link to="/register">Register</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/admin">Admin</Link>
        </div>
        <p className="footer-copy">Session Automation Platform · CEP2</p>
      </div>
      <style>{`
        .footer {
          margin-top: 4rem;
          padding: 2rem 0;
          border-top: 1px solid var(--border);
          background: var(--bg-card);
        }
        .footer-inner {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }
        .footer-brand { font-weight: 600; color: var(--primary); }
        .footer-links { display: flex; gap: 1.5rem; }
        .footer-links a { color: var(--text-muted); font-size: 0.9rem; }
        .footer-links a:hover { color: var(--primary); }
        .footer-copy { color: var(--text-muted); font-size: 0.85rem; margin: 0; }
      `}</style>
    </footer>
  )
}

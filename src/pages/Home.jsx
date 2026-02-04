import { Link } from 'react-router-dom'

const features = [
  { title: 'Schedule', desc: 'Real-time session schedule, speakers & venue', to: '/schedule', icon: '📅' },
  { title: 'Register', desc: 'One-click registration with confirmation', to: '/register', icon: '📝' },
  { title: 'Attendance', desc: 'QR, OTP & RFID check-in options', to: '/attendance', icon: '✓' },
  { title: 'My Dashboard', desc: 'Certificates, reminders & your sessions', to: '/dashboard', icon: '📊' },
  { title: 'Certificates', desc: 'View & download your certificates', to: '/certificates', icon: '🏆' },
  { title: 'Feedback', desc: 'Post-session feedback & analytics', to: '/feedback', icon: '💬' },
  { title: 'Quiz', desc: 'Auto quizzes & instant results', to: '/quiz', icon: '📋' },
  { title: 'Content', desc: 'PPTs, notes & recordings', to: '/content', icon: '📁' },
  { title: 'FAQ', desc: 'Answers & chatbot support', to: '/faq', icon: '❓' },
]

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-bg" />
        <div className="container hero-inner">
          <h1 className="hero-title">Session Automation Platform</h1>
          <p className="hero-subtitle">
            Register, attend, get certificates, and engage—all in one place. Powered by AI prompts for reminders, quizzes, and support.
          </p>
          <div className="hero-actions">
            <Link to="/register" className="btn btn-primary">Get Started</Link>
            <Link to="/schedule" className="btn btn-ghost">View Schedule</Link>
          </div>
        </div>
      </section>
      <section className="features">
        <div className="container">
          <h2 className="section-title">What you can do</h2>
          <p className="section-subtitle">Everything for sessions, from registration to certificates and feedback.</p>
          <div className="features-grid">
            {features.map(({ title, desc, to, icon }) => (
              <Link key={to} to={to} className="feature-card card">
                <span className="feature-icon">{icon}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="cta">
        <div className="container">
          <h2 className="section-title">Need help?</h2>
          <p className="section-subtitle">Use the chat bubble or visit FAQ for schedule, registration, and certificates.</p>
          <Link to="/faq" className="btn btn-primary">Go to FAQ</Link>
        </div>
      </section>
      <style>{`
        .hero {
          position: relative;
          padding: 4rem 0;
          overflow: hidden;
        }
        .hero-bg {
          position: absolute;
          inset: 0;
          background: var(--gradient-hero);
          opacity: 0.15;
        }
        .hero-inner { position: relative; text-align: center; }
        .hero-title {
          font-size: clamp(2rem, 5vw, 3rem);
          font-weight: 700;
          margin-bottom: 1rem;
          background: linear-gradient(180deg, #fff 0%, #94a3b8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hero-subtitle {
          max-width: 560px;
          margin: 0 auto 2rem;
          color: var(--text-muted);
          font-size: 1.1rem;
        }
        .hero-actions { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
        .features { padding: 4rem 0; }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 1.5rem;
        }
        .feature-card {
          display: block;
          color: inherit;
          transition: border-color 0.2s, transform 0.2s;
        }
        .feature-card:hover {
          border-color: var(--primary);
          transform: translateY(-2px);
        }
        .feature-icon { font-size: 2rem; display: block; margin-bottom: 0.75rem; }
        .feature-card h3 { font-size: 1.15rem; margin-bottom: 0.35rem; }
        .feature-card p { color: var(--text-muted); font-size: 0.9rem; }
        .cta {
          padding: 3rem 0;
          text-align: center;
          border-top: 1px solid var(--border);
        }
      `}</style>
    </div>
  )
}

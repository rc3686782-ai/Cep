import { useState } from 'react'

const FAQ_ITEMS = [
  { q: 'How do I register for a session?', a: 'Go to Register, fill the form with your name, email, and choose a session. You’ll get a confirmation email with your participant ID and joining instructions.' },
  { q: 'How is attendance taken?', a: 'You can mark attendance via QR code at the venue, OTP sent to your email/phone, RFID badge, or face recognition where available. Duplicate check-ins are prevented.' },
  { q: 'When do I get my certificate?', a: 'Certificates are emailed to eligible participants within 48 hours after session completion. Each certificate has a unique ID and QR code for verification.' },
  { q: 'What are the session timings?', a: 'Check the Schedule page for date, time, speaker, venue, and join link. Reminders are sent 24 hours and 1 hour before the session via email and WhatsApp.' },
  { q: 'I have technical issues joining. What do I do?', a: 'Ensure you use the link from your confirmation email or the Schedule page. Try a different browser or device. Contact support with your participant ID if the issue persists.' },
  { q: 'Where can I find session materials?', a: 'After the session, PPTs, notes, and recordings are shared on the Content page. You’ll get secure access links; some materials may be released on a schedule.' },
  { q: 'How do quizzes work?', a: 'Quizzes are generated from session content and sent after the session. You can take them from My Dashboard or the Quiz page. Results and ranking are shown instantly.' },
  { q: 'How do I give feedback?', a: 'A feedback form is sent automatically after the session. You can also submit feedback from the Feedback page. Organizers see analytics and an AI-generated summary.' },
]

export default function FAQ() {
  const [openId, setOpenId] = useState(null)

  return (
    <div className="container page">
      <h1 className="section-title">FAQ</h1>
      <p className="section-subtitle">Automated FAQ for registration, attendance, certificates, session timing, and technical issues.</p>

      <div className="faq-list">
        {FAQ_ITEMS.map((item, id) => (
          <div key={id} className={`card faq-item ${openId === id ? 'open' : ''}`}>
            <button type="button" className="faq-q" onClick={() => setOpenId(openId === id ? null : id)}>
              {item.q}
              <span className="faq-icon">{openId === id ? '−' : '+'}</span>
            </button>
            {openId === id && <p className="faq-a">{item.a}</p>}
          </div>
        ))}
      </div>

      <p className="muted" style={{ marginTop: '1.5rem' }}>Need more help? Use the chat assistant (bottom-right) for schedule, registration, attendance, certificates, quizzes, and feedback.</p>

      <style>{`
        .page { padding: 2rem 1.5rem; }
        .faq-list { display: flex; flex-direction: column; gap: 0.5rem; }
        .faq-item { padding: 0; overflow: hidden; }
        .faq-q {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          padding: 1rem 1.5rem;
          background: none;
          border: none;
          color: var(--text);
          font-size: 1rem;
          font-weight: 500;
          text-align: left;
          cursor: pointer;
        }
        .faq-q:hover { background: rgba(255,255,255,0.03); }
        .faq-icon { font-size: 1.25rem; color: var(--primary); flex-shrink: 0; }
        .faq-a { padding: 0 1.5rem 1rem; color: var(--text-muted); font-size: 0.95rem; line-height: 1.6; border-top: 1px solid var(--border); margin: 0 1.5rem; padding-top: 1rem; }
        .muted { color: var(--text-muted); font-size: 0.9rem; }
      `}</style>
    </div>
  )
}

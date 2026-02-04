import { useState, useRef, useEffect } from 'react'

const SAMPLE_ANSWERS = {
  schedule: 'Session "Intro to React" is on Feb 10, 2:00 PM. Speaker: Jane Doe. Venue: Room A / link: meet.example.com/react.',
  registration: 'Your registration is confirmed. Participant ID: CEP2-2024-0042. Check your email for joining instructions.',
  attendance: 'You can mark attendance via QR code at the venue, or use OTP sent to your registered phone/email.',
  certificate: 'Certificates are emailed to eligible participants within 48 hours after session completion.',
  quiz: 'Quizzes are sent after the session. You can attempt them from My Dashboard or the Quiz page.',
  feedback: 'Feedback forms are sent right after the session. You can also submit from the Feedback page.',
  default: 'I can help with session schedule, registration status, attendance, certificates, quizzes, and feedback. What would you like to know?',
}

function getReply(msg) {
  const m = msg.toLowerCase()
  if (m.includes('schedule') || m.includes('time') || m.includes('when')) return SAMPLE_ANSWERS.schedule
  if (m.includes('regist') || m.includes('confirm')) return SAMPLE_ANSWERS.registration
  if (m.includes('attend') || m.includes('check-in')) return SAMPLE_ANSWERS.attendance
  if (m.includes('certificate')) return SAMPLE_ANSWERS.certificate
  if (m.includes('quiz')) return SAMPLE_ANSWERS.quiz
  if (m.includes('feedback')) return SAMPLE_ANSWERS.feedback
  return SAMPLE_ANSWERS.default
}

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hi! I\'m your session assistant. Ask about schedule, registration, attendance, certificates, quizzes, or feedback.' }
  ])
  const [input, setInput] = useState('')
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = () => {
    const text = input.trim()
    if (!text) return
    setInput('')
    setMessages(m => [...m, { role: 'user', text }])
    setTimeout(() => {
      setMessages(m => [...m, { role: 'assistant', text: getReply(text) }])
    }, 600)
  }

  return (
    <>
      <button
        type="button"
        className="chatbot-fab"
        onClick={() => setOpen(!open)}
        aria-label="Open chat"
      >
        {open ? '✕' : '💬'}
      </button>
      {open && (
        <div className="chatbot-panel">
          <div className="chatbot-header">
            <span>Session Assistant</span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close">✕</button>
          </div>
          <div className="chatbot-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`chatbot-msg ${msg.role}`}>
                {msg.text}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
          <div className="chatbot-input-wrap">
            <input
              type="text"
              placeholder="Ask about schedule, registration..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
            />
            <button type="button" className="btn btn-primary" onClick={send}>Send</button>
          </div>
        </div>
      )}
      <style>{`
        .chatbot-fab {
          position: fixed;
          bottom: 1.5rem;
          right: 1.5rem;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: var(--gradient-hero);
          color: white;
          border: none;
          font-size: 1.25rem;
          box-shadow: 0 4px 20px rgba(139, 92, 246, 0.5);
          z-index: 99;
        }
        .chatbot-fab:hover { transform: scale(1.05); }
        .chatbot-panel {
          position: fixed;
          bottom: 5rem;
          right: 1.5rem;
          width: 380px;
          max-width: calc(100vw - 3rem);
          height: 480px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          box-shadow: var(--shadow);
          display: flex;
          flex-direction: column;
          z-index: 98;
        }
        .chatbot-header {
          padding: 1rem;
          border-bottom: 1px solid var(--border);
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-weight: 600;
        }
        .chatbot-header button {
          background: none;
          border: none;
          color: var(--text-muted);
          font-size: 1.25rem;
        }
        .chatbot-messages {
          flex: 1;
          overflow-y: auto;
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .chatbot-msg {
          max-width: 85%;
          padding: 0.75rem 1rem;
          border-radius: var(--radius-sm);
          font-size: 0.9rem;
        }
        .chatbot-msg.user {
          align-self: flex-end;
          background: var(--primary-dim);
          color: white;
        }
        .chatbot-msg.assistant {
          align-self: flex-start;
          background: var(--bg-elevated);
          border: 1px solid var(--border);
        }
        .chatbot-input-wrap {
          padding: 1rem;
          border-top: 1px solid var(--border);
          display: flex;
          gap: 0.5rem;
        }
        .chatbot-input-wrap input {
          flex: 1;
          padding: 0.75rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border);
          background: var(--bg);
          color: var(--text);
        }
      `}</style>
    </>
  )
}

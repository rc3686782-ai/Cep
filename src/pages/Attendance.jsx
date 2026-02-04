import { useState } from 'react'

const METHODS = [
  { id: 'qr', title: 'QR Code', desc: 'Scan QR at venue — validates participant ID, session ID, timestamp; no duplicate check-ins.' },
  { id: 'otp', title: 'OTP', desc: 'Receive OTP, enter here — auto generation, verification, and attendance logging.' },
  { id: 'rfid', title: 'RFID', desc: 'RFID-based check-in — logs entry time, participant ID, session ID.' },
  { id: 'face', title: 'Face recognition', desc: 'AI-based verification — accuracy, privacy-compliant, real-time.' },
]

export default function Attendance() {
  const [method, setMethod] = useState('otp')
  const [otp, setOtp] = useState('')
  const [result, setResult] = useState(null)

  const verifyOtp = (e) => {
    e.preventDefault()
    setResult(otp.length >= 4 ? { ok: true, msg: 'Attendance recorded successfully.' } : { ok: false, msg: 'Invalid OTP.' })
  }

  return (
    <div className="container page">
      <h1 className="section-title">Attendance</h1>
      <p className="section-subtitle">QR, OTP, RFID, or face recognition — choose your check-in method.</p>

      <div className="att-methods">
        {METHODS.map(m => (
          <button
            key={m.id}
            type="button"
            className={`card att-method ${method === m.id ? 'active' : ''}`}
            onClick={() => setMethod(m.id)}
          >
            <strong>{m.title}</strong>
            <span>{m.desc}</span>
          </button>
        ))}
      </div>

      {method === 'otp' && (
        <div className="card att-otp-box">
          <h3>OTP verification</h3>
          <p className="muted">Enter the OTP sent to your registered email/phone.</p>
          <form onSubmit={verifyOtp}>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              maxLength={6}
              className="otp-input"
            />
            <button type="submit" className="btn btn-primary">Confirm attendance</button>
          </form>
          {result && (
            <p className={result.ok ? 'result ok' : 'result err'}>{result.msg}</p>
          )}
        </div>
      )}

      {method === 'qr' && (
        <div className="card att-otp-box">
          <h3>QR code check-in</h3>
          <p className="muted">Scan the QR code at the session venue or use the in-venue scanner with your participant ID.</p>
          <div className="qr-placeholder">[ QR scanner / display ]</div>
        </div>
      )}

      {method === 'rfid' && (
        <div className="card att-otp-box">
          <h3>RFID check-in</h3>
          <p className="muted">Tap your RFID badge at the venue reader. Entry time and session will be logged automatically.</p>
        </div>
      )}

      {method === 'face' && (
        <div className="card att-otp-box">
          <h3>Face recognition</h3>
          <p className="muted">Look at the camera at the venue for real-time verification. Privacy-compliant; data is processed securely.</p>
        </div>
      )}

      <style>{`
        .page { padding: 2rem 1.5rem; }
        .att-methods { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 1rem; margin-bottom: 2rem; }
        .att-method {
          text-align: left;
          border: 2px solid var(--border);
          cursor: pointer;
          transition: border-color 0.2s, background 0.2s;
        }
        .att-method:hover, .att-method.active { border-color: var(--primary); background: rgba(139, 92, 246, 0.15); }
        .att-method strong { display: block; margin-bottom: 0.35rem; }
        .att-method span { font-size: 0.85rem; color: var(--text-muted); }
        .att-otp-box { max-width: 420px; }
        .att-otp-box h3 { margin-bottom: 0.35rem; }
        .att-otp-box .muted { color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1rem; }
        .otp-input {
          width: 100%;
          padding: 0.75rem;
          font-size: 1.25rem;
          letter-spacing: 0.5em;
          text-align: center;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border);
          background: var(--bg);
          color: var(--text);
          margin-bottom: 1rem;
        }
        .result { margin-top: 1rem; }
        .result.ok { color: var(--success); }
        .result.err { color: var(--error); }
        .qr-placeholder {
          padding: 2rem;
          background: var(--bg);
          border: 2px dashed var(--border);
          border-radius: var(--radius-sm);
          text-align: center;
          color: var(--text-muted);
        }
      `}</style>
    </div>
  )
}

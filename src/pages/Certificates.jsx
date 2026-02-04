import { useState } from 'react'

const MOCK_CERTIFICATES = [
  {
    id: 'CEP2-2025-CERT-001',
    sessionTitle: 'API Design Best Practices',
    participantName: 'John Doe',
    date: 'Feb 8, 2025',
    certificateId: 'CERT-API-2025-001',
    verified: true,
    downloadUrl: '#',
  },
  {
    id: 'CEP2-2025-CERT-002',
    sessionTitle: 'Intro to React',
    participantName: 'John Doe',
    date: 'Feb 10, 2025',
    certificateId: 'CERT-REACT-2025-002',
    verified: true,
    downloadUrl: '#',
  },
]

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState(null)

  return (
    <div className="container page">
      <h1 className="section-title">My Certificates</h1>
      <p className="section-subtitle">Personalized certificates with QR verification. Automatically emailed after session completion.</p>

      {MOCK_CERTIFICATES.length === 0 ? (
        <div className="card empty-state">
          <p className="muted">No certificates yet. Complete sessions and meet eligibility requirements to receive certificates.</p>
        </div>
      ) : (
        <div className="certificates-list">
          {MOCK_CERTIFICATES.map(cert => (
            <div key={cert.id} className="card certificate-bar">
              <div className="cert-main">
                <div className="cert-icon">🏆</div>
                <div className="cert-info">
                  <h3>{cert.sessionTitle}</h3>
                  <p className="cert-meta">
                    <span>Certificate ID: <strong>{cert.certificateId}</strong></span>
                    <span>Issued: {cert.date}</span>
                  </p>
                  <p className="cert-participant">Issued to: {cert.participantName}</p>
                </div>
                <div className="cert-actions">
                  {cert.verified && (
                    <span className="verified-badge">✓ Verified</span>
                  )}
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setSelectedCert(cert)}
                  >
                    View Certificate
                  </button>
                  <a href={cert.downloadUrl} className="btn btn-ghost" download>
                    Download PDF
                  </a>
                </div>
              </div>
              {selectedCert?.id === cert.id && (
                <div className="cert-preview">
                  <div className="cert-preview-content">
                    <h4>Certificate Preview</h4>
                    <div className="cert-preview-card">
                      <div className="cert-header">
                        <h2>Certificate of Completion</h2>
                        <p className="cert-subtitle">This certifies that</p>
                      </div>
                      <div className="cert-name">{cert.participantName}</div>
                      <div className="cert-details">
                        <p>has successfully completed</p>
                        <p className="cert-session">{cert.sessionTitle}</p>
                        <p>on {cert.date}</p>
                      </div>
                      <div className="cert-footer">
                        <div className="cert-qr">[QR Code]</div>
                        <div className="cert-id">ID: {cert.certificateId}</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={() => setSelectedCert(null)}
                    >
                      Close Preview
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="card info-box">
        <h3>About Certificates</h3>
        <ul className="info-list">
          <li>Certificates are automatically generated with your name, session title, date, and unique certificate ID.</li>
          <li>Each certificate includes a QR code for authenticity verification.</li>
          <li>Certificates are emailed to eligible participants within 48 hours after session completion.</li>
          <li>You can download certificates as PDFs or view them online.</li>
        </ul>
      </div>

      <style>{`
        .page { padding: 2rem 1.5rem; }
        .empty-state { text-align: center; padding: 3rem; }
        .certificates-list { display: flex; flex-direction: column; gap: 1rem; margin-bottom: 2rem; }
        .certificate-bar {
          padding: 0;
          overflow: hidden;
        }
        .cert-main {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding: 1.5rem;
          flex-wrap: wrap;
        }
        .cert-icon { font-size: 2.5rem; }
        .cert-info { flex: 1; min-width: 200px; }
        .cert-info h3 { margin-bottom: 0.5rem; }
        .cert-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          color: var(--text-muted);
          font-size: 0.9rem;
          margin-bottom: 0.35rem;
        }
        .cert-meta strong { color: var(--primary); }
        .cert-participant { color: var(--text-muted); font-size: 0.9rem; }
        .cert-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }
        .verified-badge {
          padding: 0.4rem 0.75rem;
          background: rgba(52, 211, 153, 0.15);
          color: var(--success);
          border-radius: var(--radius-sm);
          font-size: 0.85rem;
          font-weight: 500;
        }
        .cert-preview {
          border-top: 1px solid var(--border);
          padding: 1.5rem;
          background: var(--bg-elevated);
        }
        .cert-preview-content { max-width: 600px; margin: 0 auto; }
        .cert-preview-content h4 { margin-bottom: 1rem; }
        .cert-preview-card {
          background: linear-gradient(135deg, var(--bg-elevated) 0%, var(--bg-card) 100%);
          border: 2px solid var(--primary);
          border-radius: var(--radius);
          padding: 2rem;
          margin-bottom: 1rem;
          text-align: center;
        }
        .cert-header h2 {
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
          color: var(--primary);
        }
        .cert-subtitle { color: var(--text-muted); margin-bottom: 1rem; }
        .cert-name {
          font-size: 1.75rem;
          font-weight: 600;
          margin: 1rem 0;
          color: var(--text);
        }
        .cert-details {
          margin: 1.5rem 0;
          color: var(--text-muted);
        }
        .cert-session {
          font-size: 1.1rem;
          font-weight: 500;
          color: var(--text);
          margin: 0.5rem 0;
        }
        .cert-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 2rem;
          padding-top: 1rem;
          border-top: 1px solid var(--border);
        }
        .cert-qr {
          padding: 1rem;
          background: white;
          border-radius: var(--radius-sm);
          color: var(--bg);
          font-size: 0.85rem;
        }
        .cert-id {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-family: var(--font-mono);
        }
        .info-box { margin-top: 2rem; }
        .info-box h3 { margin-bottom: 0.75rem; }
        .info-list {
          list-style: none;
          padding-left: 0;
        }
        .info-list li {
          padding: 0.5rem 0;
          padding-left: 1.5rem;
          position: relative;
          color: var(--text-muted);
        }
        .info-list li::before {
          content: '•';
          position: absolute;
          left: 0;
          color: var(--primary);
        }
        @media (max-width: 768px) {
          .cert-main { flex-direction: column; align-items: flex-start; }
          .cert-actions { width: 100%; }
          .cert-actions .btn { flex: 1; }
        }
      `}</style>
    </div>
  )
}

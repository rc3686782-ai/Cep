import { useState } from 'react'

const SAMPLE_QUIZ = [
  { q: 'What is React?', options: ['A library for UI', 'A framework for backend', 'A database'], correct: 0 },
  { q: 'Which hook is for state?', options: ['useEffect', 'useState', 'useContext'], correct: 1 },
]

export default function Quiz() {
  const [step, setStep] = useState('list') // list | quiz | result
  const [answers, setAnswers] = useState([])
  const [current, setCurrent] = useState(0)

  const submitAnswer = (choice) => {
    const next = [...answers, choice]
    setAnswers(next)
    if (current + 1 >= SAMPLE_QUIZ.length) {
      const score = next.filter((a, i) => a === SAMPLE_QUIZ[i].correct).length
      setStep('result')
      setAnswers(score)
    } else setCurrent(c => c + 1)
  }

  if (step === 'result') {
    const score = answers
    const total = SAMPLE_QUIZ.length
    return (
      <div className="container page">
        <div className="card" style={{ maxWidth: 420, margin: '2rem auto', textAlign: 'center' }}>
          <h2 className="section-title">Quiz result</h2>
          <p className="section-subtitle">Score: <strong>{score}/{total}</strong> — {score === total ? 'Perfect!' : 'Review the session content.'}</p>
          <p className="muted">Instant evaluation and ranking are available. Performance analytics and reports can be generated for organizers.</p>
          <button type="button" className="btn btn-primary" onClick={() => { setStep('list'); setAnswers([]); setCurrent(0); }}>Try again</button>
        </div>
      </div>
    )
  }

  if (step === 'quiz') {
    const item = SAMPLE_QUIZ[current]
    return (
      <div className="container page">
        <div className="card quiz-card">
          <p className="quiz-progress">Question {current + 1} of {SAMPLE_QUIZ.length}</p>
          <h3>{item.q}</h3>
          <div className="quiz-options">
            {item.options.map((opt, i) => (
              <button key={i} type="button" className="btn btn-ghost option-btn" onClick={() => submitAnswer(i)}>{opt}</button>
            ))}
          </div>
        </div>
        <style>{`
          .quiz-card { max-width: 560px; margin: 0 auto; }
          .quiz-progress { color: var(--text-muted); font-size: 0.9rem; margin-bottom: 0.5rem; }
          .quiz-options { display: flex; flex-direction: column; gap: 0.5rem; margin-top: 1rem; }
          .option-btn { justify-content: flex-start; text-align: left; }
        `}</style>
      </div>
    )
  }

  return (
    <div className="container page">
      <h1 className="section-title">Quiz & Assessment</h1>
      <p className="section-subtitle">Auto-generated from session content; instant results and performance analytics.</p>
      <div className="card" style={{ maxWidth: 480 }}>
        <h3>Sample quiz: Intro to React</h3>
        <p className="muted">Quizzes are automatically generated from session content and sent to participants. Results include ranking and downloadable reports.</p>
        <button type="button" className="btn btn-primary" onClick={() => setStep('quiz')}>Start quiz</button>
      </div>
      <style>{`.page { padding: 2rem 1.5rem; } .muted { color: var(--text-muted); font-size: 0.9rem; margin: 0.5rem 0 1rem; }`}</style>
    </div>
  )
}

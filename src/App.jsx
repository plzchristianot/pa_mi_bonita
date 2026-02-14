import { useState } from 'react'
import './App.css'

function Rose({ delay, duration, size }) {
  return (
    <div
      className="rose"
      style={{
        left: `${Math.random() * 100}%`,
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
        fontSize: `${size}rem`,
      }}
    >
      🌹
    </div>
  )
}

function App() {
  const [step, setStep] = useState(0)
  const [noSize, setNoSize] = useState(1)
  const [showFinal, setShowFinal] = useState(false)

  const roses = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    delay: Math.random() * 20 - 20, // Negative delay to start mid-animation
    duration: 10 + Math.random() * 10, // Varied speeds
    size: 0.8 + Math.random() * 1.5, // Varied sizes
  }))

  const handleYes = () => {
    setShowFinal(true)
  }

  const handleNo = () => {
    setStep(step + 1)
    setNoSize(noSize + 0.4)
  }

  if (showFinal) {
    return (
      <div className="container">
        <div className="roses-container">
          {roses.map((rose) => (
            <Rose key={rose.id} delay={rose.delay} duration={rose.duration} size={rose.size} />
          ))}
        </div>
        <div className="content">
          <h1 className="title">¡Sabía que dirías que sí! ❤️</h1>
          <div className="mensaje-box">
            <p className="mensaje-texto">
              Mi amor, eres lo más hermoso que me ha pasado en la vida. Estoy completamente enamorado de ti y siempre estaré agradecido por ser tú, mi bonita.
              Gracias por ser mi Valentine. Te amo más de lo que las palabras pueden expresar y no sabes los planes que tengo para ti. 💕
            </p>
          </div>
          <p className="subtitulo">❤️ Te amo ❤️</p>
        </div>
      </div>
    )
  }

  const questions = [
    "¿Quieres ser mi Valentine?",
    "¿Estás segura?",
    "¿Muy segura?",
    "¿De verdad?",
    "Piénsalo bien...",
    "¿Sabes que no puedes decir que no? 😏",
    "Ja, no puedes escapar 💕",
  ]

  return (
    <div className="container">
      <div className="roses-container">
        {roses.map((rose) => (
          <Rose key={rose.id} delay={rose.delay} duration={rose.duration} size={rose.size} />
        ))}
      </div>

      <div className="content">
        <h1 className="title">
          {step === 0 ? "Para Ti Mi Amor" : "💕"}
        </h1>

        <p className="question">{questions[Math.min(step, questions.length - 1)]}</p>

        <div className="buttons-container">
          <button
            className="button yes-button"
            style={{
              fontSize: `${1 + noSize * 0.3}rem`,
              padding: `${15 + noSize * 10}px ${30 + noSize * 20}px`
            }}
            onClick={handleYes}
          >
            {step === 0 ? "Me encantaría" : "Sí quiero!"}
          </button>

          <button
            className="button no-button"
            onClick={handleNo}
          >
            {step === 0 ? "Claro que no" : "No quiero..."}
          </button>
        </div>
      </div>
    </div>
  )
}

export default App

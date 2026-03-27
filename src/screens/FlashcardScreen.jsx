import { useState, useCallback, useEffect } from 'react'
import { Pause, Play } from '@phosphor-icons/react'

const SECS_PER_CARD = 30

export default function FlashcardScreen({ cards, sessionType, onRate, onComplete, onPause }) {
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [paused, setPaused] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(cards.length * SECS_PER_CARD)

  const currentCard = cards[index]
  const progress = index / cards.length

  // Countdown timer
  useEffect(() => {
    if (paused || revealed) return
    const t = setInterval(() => {
      setSecondsLeft(s => Math.max(0, s - 1))
    }, 1000)
    return () => clearInterval(t)
  }, [paused, revealed])

  const formatTime = (s) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    if (m > 0) return `~${m} min left`
    return `${sec}s left`
  }

  const handleReveal = useCallback(() => {
    if (!revealed) setRevealed(true)
  }, [revealed])

  const handleRate = useCallback((rating) => {
    onRate(currentCard.id, rating)
    if (index + 1 >= cards.length) {
      onComplete({
        sessionType,
        totalCards: cards.length,
        ratings: { rating },
        cardsRated: cards.map(c => ({ id: c.id, category: c.category })),
      })
    } else {
      setIndex(i => i + 1)
      setRevealed(false)
    }
  }, [currentCard, index, cards, onRate, onComplete, sessionType])

  const handlePauseToggle = () => {
    setPaused(p => !p)
  }

  if (!currentCard) return null

  return (
    <div className="flashcard-screen">
      {/* Progress bar */}
      <div className="flashcard-progress-bar">
        <div
          className="flashcard-progress-fill"
          style={{ width: `${(index / cards.length) * 100}%` }}
        />
      </div>

      {/* Meta row */}
      <div className="flashcard-meta">
        <span>Card {index + 1} of {cards.length}</span>
        <span>{formatTime(secondsLeft)}</span>
      </div>

      {/* Card */}
      <div className="flashcard-area" onClick={handleReveal}>
        <div className="flashcard">
          <button className="flashcard-pause-btn" onClick={e => { e.stopPropagation(); handlePauseToggle() }}>
            {paused ? <Play size={14} weight="light" /> : <Pause size={14} weight="light" />}
            {paused ? 'Resume' : 'Pause'}
          </button>

          <div>
            <div className="flashcard-category">{currentCard.category}</div>
            <div className="flashcard-question">{currentCard.question}</div>
          </div>

          {revealed ? (
            <div className="flashcard-answer">
              {currentCard.answer.split('\n').map((line, i) => (
                <p key={i} style={{ marginBottom: 4 }}>{line}</p>
              ))}
            </div>
          ) : (
            <div className="flashcard-tap-hint">Tap to reveal answer</div>
          )}
        </div>
      </div>

      {/* Confidence buttons */}
      {revealed && (
        <div className="confidence-row">
          <button
            className="confidence-btn got-it"
            onClick={() => handleRate('got_it')}
          >
            Got it
          </button>
          <button
            className="confidence-btn wasnt-sure"
            onClick={() => handleRate('wasnt_sure')}
          >
            Wasn't sure
          </button>
          <button
            className="confidence-btn didnt-know"
            onClick={() => handleRate('didnt_know')}
          >
            Didn't know
          </button>
        </div>
      )}
    </div>
  )
}

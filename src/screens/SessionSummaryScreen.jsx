import { ArrowRight } from '@phosphor-icons/react'

export default function SessionSummaryScreen({ sessionData, weakAreas, nextReview, onHome, onFullReview, sessionType }) {
  const { totalCards } = sessionData

  return (
    <div className="summary-screen">
      <div>
        <p style={{ fontSize: 12, color: 'var(--warm)', letterSpacing: 0.3, marginBottom: 8 }}>
          {sessionType === 'quick' ? 'Quick Review' : 'Full Review'} complete
        </p>
        <div className="summary-score">{totalCards}</div>
        <div className="summary-label">cards reviewed</div>
      </div>

      <div className="summary-stats">
        <div className="summary-stat">
          <div className="summary-stat-number">{totalCards}</div>
          <div className="summary-stat-label">Reviewed</div>
        </div>
        <div className="summary-stat">
          <div className="summary-stat-number">{weakAreas.length}</div>
          <div className="summary-stat-label">Weak areas</div>
        </div>
        <div className="summary-stat">
          <div className="summary-stat-number" style={{ fontSize: 14 }}>{nextReview}</div>
          <div className="summary-stat-label">Next review</div>
        </div>
      </div>

      {weakAreas.length > 0 && (
        <div className="summary-weak-areas">
          <div className="summary-weak-title">Areas to watch</div>
          {weakAreas.slice(0, 4).map(area => (
            <div key={area.id} className="summary-weak-item">
              <span style={{ color: 'var(--burgundy)', fontSize: 10 }}>●</span>
              <span>{area.category} — {area.question.slice(0, 55)}{area.question.length > 55 ? '…' : ''}</span>
            </div>
          ))}
        </div>
      )}

      <div className="summary-next">
        Next cards due {nextReview}.
      </div>

      <div className="summary-actions">
        {sessionType === 'quick' && (
          <button className="btn-outlined" onClick={onFullReview}>
            Continue with Full Review <ArrowRight size={14} weight="light" style={{ verticalAlign: 'middle', marginLeft: 4 }} />
          </button>
        )}
        <button
          className={`btn-outlined${sessionType !== 'quick' ? '' : ' secondary'}`}
          onClick={onHome}
        >
          Back to Home
        </button>
      </div>
    </div>
  )
}

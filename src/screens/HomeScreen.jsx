import { BookOpen, Package, Lightning, Clock } from '@phosphor-icons/react'
import Header from '../components/Header'

const QUICK_REVIEW_COUNT = 8
const FULL_REVIEW_COUNT = 18

export default function HomeScreen({ srData, onStartSession, onNav }) {
  const { dueCount, getNextReviewDate } = srData
  const hasDue = dueCount > 0

  const quickCount = Math.min(dueCount, QUICK_REVIEW_COUNT)
  const fullCount = Math.min(dueCount, FULL_REVIEW_COUNT)

  const quickTime = Math.ceil(quickCount * 0.4)
  const fullTime = Math.ceil(fullCount * 0.6)

  return (
    <>
      <Header />
      <div className="screen">
        <div className="home-greeting">
          <h1>Good to see you.</h1>
          <p>
            {hasDue
              ? `${dueCount} card${dueCount === 1 ? '' : 's'} due for review.`
              : 'Your knowledge is up to date.'}
          </p>
        </div>

        <div className="review-cards">
          {hasDue ? (
            <>
              {/* Primary CTA — Quick Review */}
              <div
                className="review-card-primary"
                onClick={() => onStartSession('quick', quickCount)}
                role="button"
                tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && onStartSession('quick', quickCount)}
              >
                <div className="review-card-badge">Quick Review</div>
                <div className="review-card-title">Review {quickCount} cards</div>
                <div className="review-card-meta">~{quickTime} min · Recommended</div>
              </div>

              {/* Secondary CTA — Full Review */}
              {fullCount > quickCount && (
                <div
                  className="review-card-secondary"
                  onClick={() => onStartSession('full', fullCount)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={e => e.key === 'Enter' && onStartSession('full', fullCount)}
                >
                  <div className="review-card-title" style={{ fontSize: 16, color: 'var(--warm)' }}>
                    Full Review — {fullCount} cards
                  </div>
                  <div className="review-card-meta">~{fullTime} min · When you have more time</div>
                </div>
              )}
            </>
          ) : (
            <div className="all-caught-up">
              <h2>You are all caught up.</h2>
              <p>Next review {getNextReviewDate()}.</p>
            </div>
          )}
        </div>

        <div className="divider" />

        <div className="quick-access" style={{ padding: '16px' }}>
          <div className="quick-access-title">Quick access</div>
          <div className="quick-access-row">
            <div
              className="quick-access-tile"
              onClick={() => onNav('sop')}
              role="button"
              tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && onNav('sop')}
            >
              <BookOpen size={20} weight="light" color="var(--warm)" />
              <span className="quick-access-label">SOP</span>
              <span className="quick-access-sub">28 topics</span>
            </div>
            <div
              className="quick-access-tile"
              onClick={() => onNav('catalogue')}
              role="button"
              tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && onNav('catalogue')}
            >
              <Package size={20} weight="light" color="var(--warm)" />
              <span className="quick-access-label">Catalogue</span>
              <span className="quick-access-sub">Products</span>
            </div>
          </div>
        </div>

        <div className="divider" />

        {/* Tip strip */}
        <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'flex-start', gap: 10 }}>
          <Lightning size={16} weight="light" color="var(--burgundy)" style={{ marginTop: 2, flexShrink: 0 }} />
          <p style={{ fontSize: 13, color: 'var(--grey)', lineHeight: 1.6 }}>
            Rate yourself honestly. Cards you struggle with will come back sooner.
          </p>
        </div>
      </div>
    </>
  )
}

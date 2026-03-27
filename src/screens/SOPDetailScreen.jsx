import { useState } from 'react'
import { Plus, Minus, ArrowSquareOut } from '@phosphor-icons/react'
import Header from '../components/Header'
import { getSopById } from '../data/sop'

function SopTable({ data }) {
  if (!data) return null
  return (
    <table className="sop-table">
      <thead>
        <tr>
          {data.headers.map(h => <th key={h}>{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {data.rows.map((row, i) => (
          <tr key={i}>
            {row.map((cell, j) => (
              <td key={j}>
                {cell.split('\n').map((line, k) => (
                  <span key={k}>{line}{k < cell.split('\n').length - 1 && <br />}</span>
                ))}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function SopSection({ section }) {
  if (!section) return null
  return (
    <div>
      {section.heading && (
        <h3>{section.heading}</h3>
      )}
      {section.note && (
        <div className="callout"><strong>Note:</strong> {section.note}</div>
      )}
      {section.tableData && <SopTable data={section.tableData} />}
      {section.steps && (
        <ol>
          {section.steps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      )}
    </div>
  )
}

function FullContent({ topic }) {
  const { content } = topic
  if (!content) return null

  if (content.type === 'table') {
    return (
      <div className="sop-full-content">
        {content.note && (
          <div className="callout"><strong>Note:</strong> {content.note}</div>
        )}
        {content.tableData && <SopTable data={content.tableData} />}
        {content.sections?.map((section, i) => (
          <div key={i}>
            {section.heading && <h3>{section.heading}</h3>}
            {section.note && <div className="callout">{section.note}</div>}
            {section.tableData && <SopTable data={section.tableData} />}
          </div>
        ))}
        {content.callouts?.map((c, i) => (
          <div key={i} className="callout">{c}</div>
        ))}
      </div>
    )
  }

  return (
    <div className="sop-full-content">
      {content.sections?.map((section, i) => (
        <SopSection key={i} section={section} />
      ))}
      {content.callouts?.map((c, i) => (
        <div key={i} className="callout">{c}</div>
      ))}
    </div>
  )
}

export default function SOPDetailScreen({ topicId, onBack, onNavigateToTopic }) {
  const [expanded, setExpanded] = useState(false)
  const topic = getSopById(topicId)

  if (!topic) return null

  return (
    <>
      <Header onBack={onBack} />
      <div className="screen-no-tabs">
        {/* Title area */}
        <div className="sop-detail-header">
          <div className="sop-detail-category">{topic.category}</div>
          <div className="sop-detail-title">{topic.title}</div>
        </div>

        {/* Condensed summary */}
        <div className="sop-summary-card">
          <div className="sop-summary-card-label">Key points</div>
          <ul>
            {topic.summary.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
          {topic.closingPoints && (
            <>
              <p style={{ marginTop: 12, fontSize: 13, color: 'var(--warm)' }}>Closing checklist:</p>
              <ul>
                {topic.closingPoints.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </>
          )}
        </div>

        {/* Expand full SOP */}
        <button
          className="sop-expand-toggle"
          onClick={() => setExpanded(e => !e)}
          aria-expanded={expanded}
        >
          <span className="sop-expand-label">Full SOP details</span>
          {expanded
            ? <Minus size={18} weight="light" color="var(--grey)" />
            : <Plus size={18} weight="light" color="var(--grey)" />
          }
        </button>

        {expanded && <FullContent topic={topic} />}

        <div style={{ height: 40 }} />
      </div>
    </>
  )
}

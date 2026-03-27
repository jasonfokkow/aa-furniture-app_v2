import { useState } from 'react'
import { MagnifyingGlass, X, CaretRight } from '@phosphor-icons/react'
import Header from '../components/Header'
import { sopTopics, SOP_CATEGORIES, getSopByCategory, searchSop } from '../data/sop'

export default function SOPListScreen({ onSelectTopic }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [searchOpen, setSearchOpen] = useState(false)

  const displayed = search.trim()
    ? searchSop(search)
    : getSopByCategory(category)

  const handleSearchToggle = () => {
    setSearchOpen(s => !s)
    if (searchOpen) setSearch('')
  }

  return (
    <>
      <Header
        showSearch
        searchOpen={searchOpen}
        onSearchToggle={handleSearchToggle}
      />

      {/* Search bar */}
      {searchOpen && (
        <div className="search-bar">
          <MagnifyingGlass size={16} weight="light" color="var(--grey)" />
          <input
            className="search-input"
            placeholder="Search topics…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            autoFocus
          />
          {search && (
            <button className="search-clear" onClick={() => setSearch('')}>
              <X size={16} weight="light" />
            </button>
          )}
        </div>
      )}

      {/* Category tabs — hide when searching */}
      {!search.trim() && (
        <div className="category-tabs" style={searchOpen ? { top: 'calc(var(--header-height) + 45px)' } : { top: 'var(--header-height)' }}>
          {SOP_CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`category-tab${category === cat ? ' active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="screen" style={{ paddingTop: 0 }}>
        {displayed.length === 0 ? (
          <div className="empty-state">
            <h3>No results</h3>
            <p>Try a different search term.</p>
          </div>
        ) : (
          <ul className="sop-list">
            {displayed.map(topic => (
              <li key={topic.id}>
                <div
                  className="sop-row"
                  onClick={() => onSelectTopic(topic.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={e => e.key === 'Enter' && onSelectTopic(topic.id)}
                >
                  <span className="sop-row-number">{topic.number}</span>
                  <div className="sop-row-content">
                    <div className="sop-row-title">{topic.title}</div>
                    <div className="sop-row-desc">{topic.description}</div>
                  </div>
                  <CaretRight size={16} weight="light" className="sop-row-arrow" />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}

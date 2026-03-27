import { ArrowLeft, MagnifyingGlass, X } from '@phosphor-icons/react'

export default function Header({ title, onBack, showSearch, onSearchToggle, searchOpen, right }) {
  return (
    <div className="header">
      {onBack ? (
        <button className="header-back" onClick={onBack}>
          <ArrowLeft size={18} weight="light" />
          {title || 'Back'}
        </button>
      ) : (
        <span className="header-logo">Aa</span>
      )}

      <div className="header-actions">
        {right}
        {showSearch && (
          <button className="icon-btn" onClick={onSearchToggle} aria-label={searchOpen ? 'Close search' : 'Search'}>
            {searchOpen ? <X size={20} weight="light" /> : <MagnifyingGlass size={20} weight="light" />}
          </button>
        )}
      </div>
    </div>
  )
}

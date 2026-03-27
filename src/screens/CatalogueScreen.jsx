import { useState } from 'react'
import { MagnifyingGlass, X, Tag, Package } from '@phosphor-icons/react'
import Header from '../components/Header'
import { products, getProductsByType, searchProducts } from '../data/products'

const FILTERS = ['All', 'Evergreen', 'Vintage']

export default function CatalogueScreen({ onSelectProduct }) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [searchOpen, setSearchOpen] = useState(false)

  const displayed = search.trim()
    ? searchProducts(search).filter(p => filter === 'All' || p.type === filter)
    : getProductsByType(filter)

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

      {searchOpen && (
        <div className="search-bar">
          <MagnifyingGlass size={16} weight="light" color="var(--grey)" />
          <input
            className="search-input"
            placeholder="Search products…"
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

      <div className="filter-tabs" style={searchOpen ? {} : { top: 'var(--header-height)' }}>
        {FILTERS.map(f => (
          <button
            key={f}
            className={`filter-tab${filter === f ? ' active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="screen" style={{ paddingTop: 0 }}>
        {displayed.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <Package size={40} weight="light" />
            </div>
            <h3>No products found</h3>
            <p>Try adjusting your search or filter.</p>
          </div>
        ) : (
          <div className="product-grid">
            {displayed.map(product => (
              <div
                key={product.id}
                className="product-cell"
                onClick={() => onSelectProduct(product.id)}
                role="button"
                tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && onSelectProduct(product.id)}
              >
                <div className="product-image">
                  <Package size={32} weight="light" color="var(--divider)" />
                </div>
                <div className="product-info">
                  <div className="product-badges">
                    <span className={`badge badge-${product.type.toLowerCase()}`}>
                      {product.type}
                    </span>
                    <span className={`badge badge-${product.stockStatus === 'In Stock' ? 'instock' : 'preorder'}`}>
                      {product.stockStatus}
                    </span>
                    {product.hasFlashcard && (
                      <span className="badge badge-flashcard">FC</span>
                    )}
                  </div>
                  <div className="product-name">{product.name}</div>
                  <div className="product-price">{product.price}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

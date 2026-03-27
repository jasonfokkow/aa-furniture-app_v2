import { Package, CaretRight } from '@phosphor-icons/react'
import Header from '../components/Header'
import { getProductById } from '../data/products'

export default function ProductDetailScreen({ productId, onBack, onNavigateToSop }) {
  const product = getProductById(productId)
  if (!product) return null

  return (
    <>
      <Header onBack={onBack} />
      <div className="screen-no-tabs">
        {/* Image placeholder */}
        <div className="product-detail-image">
          <Package size={48} weight="light" color="var(--divider)" />
        </div>

        <div className="product-detail-body">
          {/* Badges */}
          <div className="product-detail-badges">
            <span className={`badge badge-${product.type.toLowerCase()}`}>{product.type}</span>
            <span className={`badge badge-${product.stockStatus === 'In Stock' ? 'instock' : 'preorder'}`}>
              {product.stockStatus}
            </span>
            {product.hasFlashcard && (
              <span className="badge badge-flashcard">Flashcard covered</span>
            )}
          </div>

          <div className="product-detail-name">{product.name}</div>
          <div className="product-detail-price">{product.price}</div>

          <p style={{ fontSize: 14, lineHeight: 1.8, color: 'var(--black)', marginBottom: 20 }}>
            {product.description}
          </p>

          {/* Specs */}
          <div className="product-detail-specs">
            {product.material && (
              <div className="spec-row">
                <span className="spec-label">Material</span>
                <span className="spec-value">{product.material}</span>
              </div>
            )}
            {product.dimensions && (
              <div className="spec-row">
                <span className="spec-label">Dimensions</span>
                <span className="spec-value">{product.dimensions}</span>
              </div>
            )}
            {product.origin && (
              <div className="spec-row">
                <span className="spec-label">Origin</span>
                <span className="spec-value">{product.origin}</span>
              </div>
            )}
            {product.source && (
              <div className="spec-row">
                <span className="spec-label">Source</span>
                <span className="spec-value">{product.source}</span>
              </div>
            )}
            {product.variants && (
              <div className="spec-row">
                <span className="spec-label">Variants</span>
                <span className="spec-value">{product.variants.join(', ')}</span>
              </div>
            )}
          </div>

          {/* Selling points */}
          {product.sellingPoints && product.sellingPoints.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <p style={{ fontSize: 11, color: 'var(--burgundy)', letterSpacing: 0.3, marginBottom: 8 }}>
                Selling points
              </p>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {product.sellingPoints.map((point, i) => (
                  <li key={i} style={{ fontSize: 14, lineHeight: 1.7, padding: '3px 0 3px 14px', position: 'relative' }}>
                    <span style={{ position: 'absolute', left: 0, color: 'var(--warm)' }}>•</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Care instructions */}
          {product.care && (
            <div className="care-section">
              <div className="care-section-title">Care instructions</div>
              <p>{product.care}</p>
            </div>
          )}

          {/* Linked SOP */}
          {product.linkedSopId && (
            <div
              className="sop-link-row"
              onClick={() => onNavigateToSop(product.linkedSopId)}
              role="button"
              tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && onNavigateToSop(product.linkedSopId)}
            >
              <div>
                <div className="sop-link-label">Related SOP procedure</div>
                <div className="sop-link-title">{product.linkedSopTitle}</div>
              </div>
              <CaretRight size={18} weight="light" color="var(--grey)" />
            </div>
          )}
        </div>

        <div style={{ height: 40 }} />
      </div>
    </>
  )
}

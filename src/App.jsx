import { useState, useCallback } from 'react'
import TabBar from './components/TabBar'
import HomeScreen from './screens/HomeScreen'
import FlashcardScreen from './screens/FlashcardScreen'
import SessionSummaryScreen from './screens/SessionSummaryScreen'
import SOPListScreen from './screens/SOPListScreen'
import SOPDetailScreen from './screens/SOPDetailScreen'
import CatalogueScreen from './screens/CatalogueScreen'
import ProductDetailScreen from './screens/ProductDetailScreen'
import { useSpacedRepetition } from './hooks/useSpacedRepetition'

// Nav states
// { tab: 'home' | 'sop' | 'catalogue' }
// { tab: 'flashcard', sessionType, cards }
// { tab: 'summary', sessionData, sessionType }
// { tab: 'sop-detail', topicId, from }
// { tab: 'product-detail', productId }

export default function App() {
  const [nav, setNav] = useState({ tab: 'home' })
  const sr = useSpacedRepetition()

  const goTo = useCallback((tab) => {
    setNav({ tab })
  }, [])

  const startSession = useCallback((sessionType, count) => {
    const cards = sr.getSessionCards(count)
    if (cards.length === 0) return
    setNav({ tab: 'flashcard', sessionType, cards })
  }, [sr])

  const handleRate = useCallback((cardId, rating) => {
    sr.rateCard(cardId, rating)
  }, [sr])

  const handleSessionComplete = useCallback((sessionData) => {
    sr.saveSession(sessionData)
    setNav({ tab: 'summary', sessionData, sessionType: sessionData.sessionType || nav.sessionType })
  }, [sr, nav])

  const handleFullReview = useCallback(() => {
    startSession('full', 18)
  }, [startSession])

  const handleSelectTopic = useCallback((topicId) => {
    setNav(prev => ({ tab: 'sop-detail', topicId, from: prev.tab }))
  }, [])

  const handleSelectProduct = useCallback((productId) => {
    setNav({ tab: 'product-detail', productId })
  }, [])

  const handleSopFromProduct = useCallback((topicId) => {
    setNav(prev => ({ tab: 'sop-detail', topicId, from: 'product-detail', prevProduct: prev.productId }))
  }, [])

  const handleBack = useCallback(() => {
    if (nav.tab === 'sop-detail') {
      setNav({ tab: nav.from === 'product-detail' ? 'product-detail' : 'sop', productId: nav.prevProduct })
    } else if (nav.tab === 'product-detail') {
      setNav({ tab: 'catalogue' })
    } else {
      setNav({ tab: 'home' })
    }
  }, [nav])

  // Determine which tab is active in TabBar
  const activeTab = ['home', 'sop', 'catalogue'].includes(nav.tab) ? nav.tab : null
  const showTabBar = activeTab !== null

  // Flashcard and summary screens go full-screen
  if (nav.tab === 'flashcard') {
    return (
      <FlashcardScreen
        cards={nav.cards}
        sessionType={nav.sessionType}
        onRate={handleRate}
        onComplete={handleSessionComplete}
        onPause={() => goTo('home')}
      />
    )
  }

  if (nav.tab === 'summary') {
    return (
      <SessionSummaryScreen
        sessionData={nav.sessionData}
        sessionType={nav.sessionType}
        weakAreas={sr.getWeakAreas()}
        nextReview={sr.getNextReviewDate()}
        onHome={() => goTo('home')}
        onFullReview={handleFullReview}
      />
    )
  }

  return (
    <>
      {/* Main content area */}
      {nav.tab === 'home' && (
        <HomeScreen
          srData={sr}
          onStartSession={startSession}
          onNav={goTo}
        />
      )}

      {nav.tab === 'sop' && (
        <SOPListScreen onSelectTopic={handleSelectTopic} />
      )}

      {nav.tab === 'sop-detail' && (
        <SOPDetailScreen
          topicId={nav.topicId}
          onBack={handleBack}
          onNavigateToTopic={handleSelectTopic}
        />
      )}

      {nav.tab === 'catalogue' && (
        <CatalogueScreen onSelectProduct={handleSelectProduct} />
      )}

      {nav.tab === 'product-detail' && (
        <ProductDetailScreen
          productId={nav.productId}
          onBack={handleBack}
          onNavigateToSop={handleSopFromProduct}
        />
      )}

      {showTabBar && (
        <TabBar active={activeTab} onChange={goTo} />
      )}
    </>
  )
}

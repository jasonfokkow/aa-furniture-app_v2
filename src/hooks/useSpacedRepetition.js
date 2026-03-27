import { useState, useEffect, useCallback } from 'react'
import { flashcards, getAllFlashcardIds } from '../data/flashcards'

const STORAGE_KEY = 'aa_sr_state'
const NOW = () => Date.now()

// Confidence ratings map to intervals
// got_it → multiply interval by 2.5 (max 30 days)
// wasnt_sure → reset interval to 1 day
// didnt_know → reset interval to 0.5 day (review next session)

const DEFAULT_INTERVAL_DAYS = 1

function getInitialState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) return JSON.parse(stored)
  } catch (_) {}

  // Initialise all flashcards as due now
  const cards = {}
  getAllFlashcardIds().forEach(id => {
    cards[id] = {
      interval: DEFAULT_INTERVAL_DAYS,
      nextReview: NOW(),
      history: [], // 'got_it' | 'wasnt_sure' | 'didnt_know'
    }
  })
  return { cards, lastSession: null }
}

function getDueCards(state) {
  const now = NOW()
  return flashcards.filter(f => {
    const cardState = state.cards[f.id]
    return !cardState || cardState.nextReview <= now
  })
}

function updateCard(state, cardId, rating) {
  const card = state.cards[cardId] || { interval: DEFAULT_INTERVAL_DAYS, nextReview: NOW(), history: [] }
  let newInterval

  if (rating === 'got_it') {
    newInterval = Math.min(card.interval * 2.5, 30)
  } else if (rating === 'wasnt_sure') {
    newInterval = 1
  } else {
    // didnt_know
    newInterval = 0.5
  }

  const newNextReview = NOW() + newInterval * 24 * 60 * 60 * 1000

  return {
    ...state,
    cards: {
      ...state.cards,
      [cardId]: {
        interval: newInterval,
        nextReview: newNextReview,
        history: [...(card.history || []).slice(-9), rating],
      },
    },
  }
}

export function useSpacedRepetition() {
  const [state, setState] = useState(getInitialState)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch (_) {}
  }, [state])

  const dueCards = getDueCards(state)

  const getSessionCards = useCallback((count) => {
    const due = getDueCards(state)
    // Prioritise cards with most 'didnt_know' in history
    const sorted = [...due].sort((a, b) => {
      const aCard = state.cards[a.id]
      const bCard = state.cards[b.id]
      const aScore = (aCard?.history || []).filter(h => h === 'didnt_know').length
      const bScore = (bCard?.history || []).filter(h => h === 'didnt_know').length
      return bScore - aScore
    })
    // Shuffle top portion for variety
    const top = sorted.slice(0, Math.min(count * 2, sorted.length))
    const shuffled = top.sort(() => Math.random() - 0.5)
    return shuffled.slice(0, count)
  }, [state])

  const rateCard = useCallback((cardId, rating) => {
    setState(prev => updateCard(prev, cardId, rating))
  }, [])

  const saveSession = useCallback((sessionData) => {
    setState(prev => ({ ...prev, lastSession: { ...sessionData, timestamp: NOW() } }))
  }, [])

  const getCardStrength = useCallback((cardId) => {
    const card = state.cards[cardId]
    if (!card || card.history.length === 0) return 'new'
    const recent = card.history.slice(-3)
    const gotItCount = recent.filter(h => h === 'got_it').length
    if (gotItCount >= 2) return 'strong'
    if (gotItCount === 1) return 'medium'
    return 'weak'
  }, [state])

  const getWeakAreas = useCallback(() => {
    const weakCards = flashcards.filter(f => {
      const card = state.cards[f.id]
      if (!card || card.history.length === 0) return false
      const recent = card.history.slice(-3)
      return recent.filter(h => h === 'didnt_know' || h === 'wasnt_sure').length >= 2
    })
    return weakCards.map(f => ({ id: f.id, question: f.question, category: f.category }))
  }, [state])

  const getNextReviewDate = useCallback(() => {
    const nextTimes = flashcards.map(f => {
      const card = state.cards[f.id]
      return card ? card.nextReview : NOW()
    })
    const nextTime = Math.min(...nextTimes.filter(t => t > NOW()))
    if (!isFinite(nextTime)) return 'tomorrow'
    const diff = nextTime - NOW()
    const days = Math.ceil(diff / (24 * 60 * 60 * 1000))
    if (days <= 0) return 'now'
    if (days === 1) return 'tomorrow'
    return `in ${days} days`
  }, [state])

  return {
    dueCount: dueCards.length,
    dueCards,
    getSessionCards,
    rateCard,
    saveSession,
    getCardStrength,
    getWeakAreas,
    getNextReviewDate,
    lastSession: state.lastSession,
  }
}

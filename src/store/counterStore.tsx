'use client'

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface CounterState {
  count: number
  increment: () => void
  decrement: () => void
  reset: () => void
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

const CounterContext = createContext<CounterState | null>(null)

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------

export function CounterProvider({ children }: { children: React.ReactNode }) {
  const [count, setCount] = useState(0)

  const increment = useCallback(() => setCount((c) => c + 1), [])
  const decrement = useCallback(() => setCount((c) => c - 1), [])
  const reset = useCallback(() => setCount(0), [])

  const value = useMemo(
    () => ({ count, increment, decrement, reset }),
    [count, increment, decrement, reset]
  )

  return (
    <CounterContext.Provider value={value}>{children}</CounterContext.Provider>
  )
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

export function useCounter(): CounterState {
  const ctx = useContext(CounterContext)
  if (!ctx) {
    throw new Error('useCounter must be used within a <CounterProvider />')
  }
  return ctx
}

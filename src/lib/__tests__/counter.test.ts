import {
  increment,
  decrement,
  reset,
  INITIAL_STATE,
  type CounterState,
} from '@/lib/counter'

describe('counter logic', () => {
  describe('increment', () => {
    it('increases the count by 1 from the initial state', () => {
      const result = increment(INITIAL_STATE)
      expect(result.count).toBe(1)
    })

    it('increases the count by 1 from a positive value', () => {
      const state: CounterState = { count: 5 }
      const result = increment(state)
      expect(result.count).toBe(6)
    })

    it('increases the count by 1 from a negative value', () => {
      const state: CounterState = { count: -3 }
      const result = increment(state)
      expect(result.count).toBe(-2)
    })

    it('returns a new state object without mutating the original', () => {
      const state: CounterState = { count: 2 }
      const result = increment(state)
      expect(result).not.toBe(state)
      expect(state.count).toBe(2)
    })
  })

  describe('decrement', () => {
    it('decreases the count by 1 from the initial state', () => {
      const result = decrement(INITIAL_STATE)
      expect(result.count).toBe(-1)
    })

    it('decreases the count by 1 from a positive value', () => {
      const state: CounterState = { count: 5 }
      const result = decrement(state)
      expect(result.count).toBe(4)
    })

    it('decreases the count by 1 from a negative value', () => {
      const state: CounterState = { count: -3 }
      const result = decrement(state)
      expect(result.count).toBe(-4)
    })

    it('returns a new state object without mutating the original', () => {
      const state: CounterState = { count: 2 }
      const result = decrement(state)
      expect(result).not.toBe(state)
      expect(state.count).toBe(2)
    })
  })

  describe('reset', () => {
    it('resets the count to 0 from a positive value', () => {
      const state: CounterState = { count: 10 }
      const result = reset(state)
      expect(result.count).toBe(0)
    })

    it('resets the count to 0 from a negative value', () => {
      const state: CounterState = { count: -7 }
      const result = reset(state)
      expect(result.count).toBe(0)
    })

    it('keeps the count at 0 when already at initial state', () => {
      const result = reset(INITIAL_STATE)
      expect(result.count).toBe(0)
    })

    it('returns a new state object without mutating the original', () => {
      const state: CounterState = { count: 5 }
      const result = reset(state)
      expect(result).not.toBe(state)
      expect(state.count).toBe(5)
    })
  })

  describe('composed operations', () => {
    it('increment followed by decrement returns to the original count', () => {
      const state: CounterState = { count: 3 }
      const result = decrement(increment(state))
      expect(result.count).toBe(state.count)
    })

    it('multiple increments accumulate correctly', () => {
      const state = increment(increment(increment(INITIAL_STATE)))
      expect(state.count).toBe(3)
    })

    it('multiple decrements accumulate correctly', () => {
      const state = decrement(decrement(INITIAL_STATE))
      expect(state.count).toBe(-2)
    })

    it('reset always returns to 0 regardless of prior operations', () => {
      const state = increment(increment(increment(INITIAL_STATE)))
      const result = reset(state)
      expect(result.count).toBe(0)
    })
  })
})

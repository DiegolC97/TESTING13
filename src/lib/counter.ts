export interface CounterState {
  count: number
}

export const INITIAL_STATE: CounterState = { count: 0 }

export function increment(state: CounterState): CounterState {
  return { count: state.count + 1 }
}

export function decrement(state: CounterState): CounterState {
  return { count: state.count - 1 }
}

export function reset(_state: CounterState): CounterState {
  return { ...INITIAL_STATE }
}

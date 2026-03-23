'use client'

import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div className="flex flex-col items-center gap-6">
      <p className="text-6xl font-bold tabular-nums" data-testid="counter-value">
        {count}
      </p>

      <div className="flex items-center gap-3">
        <button
          onClick={() => setCount((c) => c - 1)}
          className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-gray-400 hover:bg-gray-100 dark:border-gray-700 dark:hover:border-gray-600 dark:hover:bg-gray-800/30"
        >
          Decrement
        </button>

        <button
          onClick={() => setCount(0)}
          className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-gray-400 hover:bg-gray-100 dark:border-gray-700 dark:hover:border-gray-600 dark:hover:bg-gray-800/30"
        >
          Reset
        </button>

        <button
          onClick={() => setCount((c) => c + 1)}
          className="rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          Increment
        </button>
      </div>
    </div>
  )
}

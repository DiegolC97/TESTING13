'use client'

import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  const increment = () => setCount((prev) => prev + 1)
  const decrement = () => setCount((prev) => prev - 1)
  const reset = () => setCount(0)

  const countColor =
    count > 0
      ? 'text-blue-600 dark:text-blue-400'
      : count < 0
        ? 'text-rose-600 dark:text-rose-400'
        : 'text-gray-800 dark:text-gray-100'

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-6 rounded-2xl border border-gray-200 bg-white p-8 shadow-lg dark:border-gray-700 dark:bg-gray-900">
      {/* Title */}
      <h2 className="text-lg font-semibold tracking-wide text-gray-500 uppercase dark:text-gray-400">
        Counter
      </h2>

      {/* Count display */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-gray-100 bg-gray-50 shadow-inner dark:border-gray-700 dark:bg-gray-800"
      >
        <span className={`text-5xl font-bold tabular-nums transition-colors duration-200 ${countColor}`}>
          {count}
        </span>
      </div>

      {/* Increment / Decrement buttons */}
      <div className="flex w-full items-center justify-center gap-4">
        <button
          onClick={decrement}
          aria-label="Decrement counter"
          className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-rose-200 bg-rose-50 text-2xl font-bold text-rose-600 transition-all duration-150 hover:scale-105 hover:border-rose-400 hover:bg-rose-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2 active:scale-95 dark:border-rose-800 dark:bg-rose-950 dark:text-rose-400 dark:hover:border-rose-600 dark:hover:bg-rose-900 dark:focus-visible:ring-offset-gray-900"
        >
          −
        </button>

        <button
          onClick={increment}
          aria-label="Increment counter"
          className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-blue-200 bg-blue-50 text-2xl font-bold text-blue-600 transition-all duration-150 hover:scale-105 hover:border-blue-400 hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 active:scale-95 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-400 dark:hover:border-blue-600 dark:hover:bg-blue-900 dark:focus-visible:ring-offset-gray-900"
        >
          +
        </button>
      </div>

      {/* Reset button */}
      <button
        onClick={reset}
        aria-label="Reset counter"
        className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 text-sm font-medium text-gray-500 transition-all duration-150 hover:border-gray-300 hover:bg-gray-100 hover:text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:border-gray-600 dark:hover:bg-gray-700 dark:hover:text-gray-200 dark:focus-visible:ring-offset-gray-900"
        disabled={count === 0}
      >
        Reset
      </button>
    </div>
  )
}

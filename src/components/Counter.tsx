'use client'

import { useCounter } from '@/store/counterStore'

export default function Counter() {
  const { count, increment, decrement, reset } = useCounter()

  const countColor =
    count > 0
      ? 'text-blue-600 dark:text-blue-400'
      : count < 0
        ? 'text-red-600 dark:text-red-400'
        : 'text-gray-800 dark:text-gray-200'

  return (
    <div className="flex flex-col items-center gap-6 rounded-2xl border border-gray-200 bg-white px-12 py-10 shadow-sm dark:border-gray-700 dark:bg-gray-900">
      <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300">
        Counter
      </h2>

      {/* Count display */}
      <span
        className={`font-mono text-7xl font-bold tabular-nums transition-colors duration-200 ${countColor}`}
        aria-live="polite"
        aria-label={`Current count: ${count}`}
      >
        {count}
      </span>

      {/* Controls */}
      <div className="flex items-center gap-3">
        <button
          onClick={decrement}
          aria-label="Decrement"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-300 bg-gray-50 text-xl font-semibold text-gray-700 transition-colors hover:border-red-400 hover:bg-red-50 hover:text-red-600 active:scale-95 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-red-500 dark:hover:bg-red-950 dark:hover:text-red-400"
        >
          −
        </button>

        <button
          onClick={reset}
          aria-label="Reset"
          className="rounded-full border border-gray-300 bg-gray-50 px-5 py-2 text-sm font-medium text-gray-500 transition-colors hover:border-gray-400 hover:bg-gray-100 hover:text-gray-700 active:scale-95 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-400 dark:hover:border-gray-500 dark:hover:bg-gray-700 dark:hover:text-gray-200"
        >
          Reset
        </button>

        <button
          onClick={increment}
          aria-label="Increment"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-300 bg-gray-50 text-xl font-semibold text-gray-700 transition-colors hover:border-blue-400 hover:bg-blue-50 hover:text-blue-600 active:scale-95 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-blue-500 dark:hover:bg-blue-950 dark:hover:text-blue-400"
        >
          +
        </button>
      </div>
    </div>
  )
}

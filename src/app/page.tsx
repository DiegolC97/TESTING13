import Counter from '@/components/Counter'
import { CounterProvider } from '@/store/counterStore'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm">
        <div className="flex flex-col items-center gap-8">
          <h1 className="text-center text-4xl font-bold">
            Welcome to{' '}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              TESTEST
            </span>
          </h1>

          <CounterProvider>
            <Counter />
          </CounterProvider>
        </div>
      </div>
    </main>
  )
}

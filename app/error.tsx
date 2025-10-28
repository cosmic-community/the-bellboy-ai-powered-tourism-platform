'use client'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="min-h-screen gradient-neon flex items-center justify-center">
      <div className="glass-card p-8 max-w-md text-center">
        <h2 className="text-2xl font-bold neon-text mb-4">Something went wrong!</h2>
        <p className="text-glow/70 mb-6">{error.message}</p>
        <button
          onClick={() => reset()}
          className="px-6 py-3 bg-primary hover:bg-primary/90 text-white font-semibold rounded-full neon-glow transition-all duration-300"
        >
          Try again
        </button>
      </div>
    </div>
  )
}
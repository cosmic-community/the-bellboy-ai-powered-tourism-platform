import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen gradient-neon flex items-center justify-center">
      <div className="glass-card p-8 max-w-md text-center">
        <h2 className="text-6xl font-bold neon-text mb-4">404</h2>
        <p className="text-xl text-glow/70 mb-6">Page not found</p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-primary hover:bg-primary/90 text-white font-semibold rounded-full neon-glow transition-all duration-300"
        >
          Return Home
        </Link>
      </div>
    </div>
  )
}
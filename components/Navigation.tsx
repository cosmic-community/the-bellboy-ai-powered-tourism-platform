import Link from 'next/link'

export default function Navigation() {
  return (
    <nav className="glass-card sticky top-0 z-40 backdrop-blur-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full gradient-neon flex items-center justify-center">
              <span className="text-xl">🛎️</span>
            </div>
            <span className="text-xl font-bold neon-text tracking-wider">THE BELLBOY</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-6">
            <Link href="/map" className="text-glow hover:text-primary transition-colors">
              Map
            </Link>
            <Link href="/pois" className="text-glow hover:text-primary transition-colors">
              POIs
            </Link>
            <Link href="/users" className="text-glow hover:text-primary transition-colors">
              Users
            </Link>
            <Link href="/itinerary" className="text-glow hover:text-primary transition-colors">
              Itinerary
            </Link>
          </div>
          
          <button className="md:hidden p-2 text-glow">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  )
}
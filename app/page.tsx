import Link from 'next/link'
import { getPOIs, getUserProfiles, getPAGEConfig } from '@/lib/cosmic'
import HeroSection from '@/components/HeroSection'
import POIGrid from '@/components/POIGrid'
import FeatureCards from '@/components/FeatureCards'

export const revalidate = 60

export default async function HomePage() {
  const [pois, users, pageConfig] = await Promise.all([
    getPOIs(),
    getUserProfiles(),
    getPAGEConfig()
  ])
  
  return (
    <main className="min-h-screen gradient-neon">
      <HeroSection pageConfig={pageConfig} />
      
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-center mb-4 neon-text">
          Explore Amazing Destinations
        </h2>
        <p className="text-center text-glow/80 mb-12 max-w-2xl mx-auto">
          Discover hotels, restaurants, attractions, events, and pop-up experiences powered by AI recommendations
        </p>
        
        <POIGrid pois={pois} />
        
        <div className="text-center mt-12">
          <Link
            href="/map"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary hover:bg-primary/90 text-white font-semibold rounded-full neon-glow transition-all duration-300"
          >
            <span>View Interactive Map</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
      
      <FeatureCards />
      
      <section className="container mx-auto px-4 py-16">
        <div className="glass-card p-8 text-center">
          <h3 className="text-3xl font-bold mb-4 neon-text">Ready to Start Your Journey?</h3>
          <p className="text-glow/80 mb-8 max-w-xl mx-auto">
            Create your personalized itinerary with PAGE AI assistant
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/users"
              className="px-8 py-4 bg-primary hover:bg-primary/90 text-white font-semibold rounded-full neon-glow transition-all duration-300"
            >
              Browse User Profiles
            </Link>
            <Link
              href="/itinerary"
              className="px-8 py-4 glass-card hover:neon-border text-glow font-semibold rounded-full transition-all duration-300"
            >
              View Itineraries
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
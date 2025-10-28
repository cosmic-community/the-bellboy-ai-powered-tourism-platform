import { getPOIs } from '@/lib/cosmic'
import Navigation from '@/components/Navigation'
import POICard from '@/components/POICard'
import CategoryFilter from '@/components/CategoryFilter'

export const revalidate = 60

export default async function POIsPage() {
  const pois = await getPOIs()
  
  return (
    <div className="min-h-screen gradient-neon">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold neon-text mb-2">Points of Interest</h1>
          <p className="text-glow/80">
            Browse all available locations and experiences
          </p>
        </div>
        
        <CategoryFilter />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {pois.map((poi: any) => (
            <POICard key={poi.id} poi={poi} />
          ))}
        </div>
      </main>
    </div>
  )
}
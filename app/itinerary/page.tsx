import { getItineraryItems } from '@/lib/cosmic'
import Navigation from '@/components/Navigation'
import ItineraryList from '@/components/ItineraryList'

export const revalidate = 60

export default async function ItineraryPage() {
  const items = await getItineraryItems()
  
  return (
    <div className="min-h-screen gradient-neon">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold neon-text mb-2">All Itineraries</h1>
          <p className="text-glow/80">
            View all scheduled activities and travel plans
          </p>
        </div>
        
        <ItineraryList items={items} />
      </main>
    </div>
  )
}
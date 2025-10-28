import { getPOIs } from '@/lib/cosmic'
import MapView from '@/components/MapView'
import Navigation from '@/components/Navigation'

export const revalidate = 60

export default async function MapPage() {
  const pois = await getPOIs()
  
  return (
    <div className="min-h-screen gradient-neon">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold neon-text mb-2">Interactive POI Map</h1>
          <p className="text-glow/80">
            Explore layered points of interest: Hotels, F&B, Attractions, Events, and Pop-ups
          </p>
        </div>
        
        <MapView pois={pois} />
      </main>
    </div>
  )
}
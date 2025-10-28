import POICard from './POICard'

export default function POIGrid({ pois }: { pois: any[] }) {
  if (!pois || pois.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-glow/60">No POIs available</p>
      </div>
    )
  }
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {pois.slice(0, 6).map((poi) => (
        <POICard key={poi.id} poi={poi} />
      ))}
    </div>
  )
}
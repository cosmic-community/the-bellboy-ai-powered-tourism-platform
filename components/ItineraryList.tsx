export default function ItineraryList({ items }: { items: any[] }) {
  if (!items || items.length === 0) {
    return (
      <div className="glass-card p-12 text-center">
        <p className="text-glow/60">No itinerary items available</p>
      </div>
    )
  }
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item) => {
        const user = item.metadata?.user_profile
        const poi = item.metadata?.poi
        const travelTime = item.metadata?.travel_time || 0
        const aiSuggested = item.metadata?.ai_suggested || false
        
        if (!user || !poi) return null
        
        return (
          <div key={item.id} className="glass-card p-6 hover:neon-border transition-all duration-300">
            {aiSuggested && (
              <div className="inline-flex items-center gap-2 glass-card px-3 py-1 rounded-full mb-3">
                <span className="w-2 h-2 bg-primary-aqua rounded-full animate-pulse"></span>
                <span className="text-xs text-glow">AI Suggested</span>
              </div>
            )}
            
            <h3 className="text-xl font-bold neon-text mb-2">{item.title}</h3>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2">
                <span className="text-primary text-sm">👤</span>
                <span className="text-glow text-sm">{user.title}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-primary text-sm">📍</span>
                <span className="text-glow text-sm">{poi.title}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-primary text-sm">📅</span>
                <span className="text-glow text-sm">{item.metadata?.scheduled_date || ''}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-primary text-sm">⏰</span>
                <span className="text-glow text-sm">
                  {item.metadata?.start_time || ''} - {item.metadata?.end_time || ''}
                </span>
              </div>
              {travelTime > 0 && (
                <div className="flex items-center gap-2">
                  <span className="text-primary text-sm">🚗</span>
                  <span className="text-glow text-sm">{travelTime} min travel time</span>
                </div>
              )}
            </div>
            
            {item.metadata?.notes && (
              <p className="text-sm text-glow/60 italic border-t border-primary/20 pt-3">
                💡 {item.metadata.notes}
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}
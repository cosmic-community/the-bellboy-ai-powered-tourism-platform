export default function ItineraryTimeline({ items }: { items: any[] }) {
  if (!items || items.length === 0) {
    return (
      <div className="glass-card p-12 text-center">
        <p className="text-glow/60">No itinerary items scheduled</p>
      </div>
    )
  }
  
  return (
    <div className="space-y-6">
      {items.map((item, index) => {
        const poi = item.metadata?.poi
        const travelTime = item.metadata?.travel_time || 0
        const travelMode = item.metadata?.travel_mode?.value || 'Walking'
        const aiSuggested = item.metadata?.ai_suggested || false
        const emotionalContext = item.metadata?.emotional_context?.value || ''
        
        if (!poi) return null
        
        return (
          <div key={item.id} className="relative">
            {index !== items.length - 1 && (
              <div className="absolute left-8 top-24 w-0.5 h-full bg-primary/30"></div>
            )}
            
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-16 text-center">
                <div className="w-16 h-16 rounded-full gradient-neon flex items-center justify-center text-2xl mb-2">
                  {index + 1}
                </div>
                <p className="text-xs text-glow/60">{item.metadata?.start_time || ''}</p>
              </div>
              
              <div className="flex-1 glass-card p-6">
                {aiSuggested && (
                  <div className="inline-flex items-center gap-2 glass-card px-3 py-1 rounded-full mb-3">
                    <span className="w-2 h-2 bg-primary-aqua rounded-full animate-pulse"></span>
                    <span className="text-xs text-glow">AI Suggested</span>
                  </div>
                )}
                
                <h3 className="text-xl font-bold neon-text mb-2">{item.title}</h3>
                <p className="text-glow/80 mb-4">{poi.title}</p>
                
                <div className="flex flex-wrap gap-4 mb-4 text-sm">
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-glow/70">
                      {item.metadata?.start_time || ''} - {item.metadata?.end_time || ''}
                    </span>
                  </div>
                  {travelTime > 0 && (
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                      <span className="text-glow/70">{travelTime} min by {travelMode}</span>
                    </div>
                  )}
                  {emotionalContext && (
                    <div className="flex items-center gap-2">
                      <span className="text-primary">😊</span>
                      <span className="text-glow/70">{emotionalContext}</span>
                    </div>
                  )}
                </div>
                
                {item.metadata?.notes && (
                  <p className="text-sm text-glow/60 italic">
                    💡 {item.metadata.notes}
                  </p>
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
import Link from 'next/link'

export default function UserProfileCard({ user }: { user: any }) {
  const travelPace = user.metadata?.travel_pace?.value || 'Not specified'
  const interests = user.metadata?.interests || []
  const emotionalState = user.metadata?.emotional_state?.value || 'Curious'
  
  return (
    <Link href={`/users/${user.slug}`}>
      <div className="glass-card p-6 hover:neon-border transition-all duration-300 group">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-16 h-16 rounded-full gradient-neon flex items-center justify-center text-2xl flex-shrink-0">
            👤
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold neon-text mb-1 truncate">{user.title}</h3>
            <p className="text-sm text-glow/60 truncate">{user.metadata?.email || ''}</p>
          </div>
        </div>
        
        <div className="space-y-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-primary text-sm font-semibold">Travel Pace:</span>
            <span className="text-glow text-sm">{travelPace}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-primary text-sm font-semibold">Mood:</span>
            <span className="text-glow text-sm">{emotionalState}</span>
          </div>
        </div>
        
        {interests.length > 0 && (
          <div>
            <p className="text-xs text-glow/60 mb-2">Interests:</p>
            <div className="flex flex-wrap gap-2">
              {interests.slice(0, 3).map((interest: string, index: number) => (
                <span key={index} className="text-xs glass-card px-2 py-1 rounded-full text-glow">
                  {interest}
                </span>
              ))}
              {interests.length > 3 && (
                <span className="text-xs glass-card px-2 py-1 rounded-full text-primary">
                  +{interests.length - 3}
                </span>
              )}
            </div>
          </div>
        )}
        
        <div className="mt-4 flex items-center justify-end">
          <span className="text-primary text-sm font-semibold group-hover:translate-x-1 transition-transform">
            View Profile →
          </span>
        </div>
      </div>
    </Link>
  )
}
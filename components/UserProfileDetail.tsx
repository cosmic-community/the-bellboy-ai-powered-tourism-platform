import Link from 'next/link'

export default function UserProfileDetail({ user }: { user: any }) {
  const travelPace = user.metadata?.travel_pace?.value || 'Not specified'
  const interests = user.metadata?.interests || []
  const dietaryRestrictions = user.metadata?.dietary_restrictions || []
  const emotionalState = user.metadata?.emotional_state?.value || 'Curious'
  const accessibilityNeeds = user.metadata?.accessibility_needs || []
  const culturalPreferences = user.metadata?.cultural_preferences || {}
  
  return (
    <div className="max-w-4xl mx-auto">
      <Link href="/users" className="inline-flex items-center gap-2 text-glow hover:text-primary mb-6 transition-colors">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Users
      </Link>
      
      <div className="glass-card p-8">
        <div className="flex items-start gap-6 mb-8">
          <div className="w-24 h-24 rounded-full gradient-neon flex items-center justify-center text-4xl flex-shrink-0">
            👤
          </div>
          <div className="flex-1">
            <h1 className="text-4xl font-bold neon-text mb-2">{user.title}</h1>
            <p className="text-glow/80">{user.metadata?.email || ''}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="glass-card p-6">
            <h3 className="text-lg font-bold neon-text mb-4">Travel Preferences</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-glow/60 mb-1">Travel Pace</p>
                <p className="text-glow font-semibold">{travelPace}</p>
              </div>
              <div>
                <p className="text-sm text-glow/60 mb-1">Current Mood</p>
                <p className="text-glow font-semibold">{emotionalState}</p>
              </div>
              <div>
                <p className="text-sm text-glow/60 mb-1">Preferred Language</p>
                <p className="text-glow font-semibold">{user.metadata?.preferred_language || 'English'}</p>
              </div>
            </div>
          </div>
          
          <div className="glass-card p-6">
            <h3 className="text-lg font-bold neon-text mb-4">Cultural Preferences</h3>
            <div className="space-y-3">
              {culturalPreferences.language && (
                <div>
                  <p className="text-sm text-glow/60 mb-1">Language</p>
                  <p className="text-glow font-semibold">{culturalPreferences.language}</p>
                </div>
              )}
              {culturalPreferences.currency && (
                <div>
                  <p className="text-sm text-glow/60 mb-1">Currency</p>
                  <p className="text-glow font-semibold">{culturalPreferences.currency}</p>
                </div>
              )}
              {culturalPreferences.time_format && (
                <div>
                  <p className="text-sm text-glow/60 mb-1">Time Format</p>
                  <p className="text-glow font-semibold">{culturalPreferences.time_format}</p>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {interests.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-bold neon-text mb-3">Interests</h3>
            <div className="flex flex-wrap gap-2">
              {interests.map((interest: string, index: number) => (
                <span key={index} className="glass-card px-4 py-2 rounded-full text-glow">
                  {interest}
                </span>
              ))}
            </div>
          </div>
        )}
        
        {dietaryRestrictions.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-bold neon-text mb-3">Dietary Restrictions</h3>
            <div className="flex flex-wrap gap-2">
              {dietaryRestrictions.map((restriction: string, index: number) => (
                <span key={index} className="glass-card px-4 py-2 rounded-full text-glow">
                  {restriction}
                </span>
              ))}
            </div>
          </div>
        )}
        
        {accessibilityNeeds.length > 0 && (
          <div>
            <h3 className="text-lg font-bold neon-text mb-3">Accessibility Needs</h3>
            <div className="flex flex-wrap gap-2">
              {accessibilityNeeds.map((need: string, index: number) => (
                <span key={index} className="glass-card px-4 py-2 rounded-full text-glow">
                  {need}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
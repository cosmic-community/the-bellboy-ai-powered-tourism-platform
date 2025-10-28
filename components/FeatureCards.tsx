export default function FeatureCards() {
  const features = [
    {
      icon: '🤖',
      title: 'PAGE AI Assistant',
      description: 'Personal AI Guide & Experience with emotional intelligence and context awareness',
    },
    {
      icon: '🗺️',
      title: 'Interactive POI Map',
      description: 'Layered markers for Hotels, F&B, Attractions, Events, and Pop-ups with real-time data',
    },
    {
      icon: '📅',
      title: 'Smart Itinerary',
      description: 'Visual timeline with AI-suggested activities and travel time calculations',
    },
    {
      icon: '👤',
      title: 'Personalized Profiles',
      description: 'Travel pace preferences, interests, dietary restrictions, and accessibility needs',
    },
    {
      icon: '🌐',
      title: 'Real-Time Intelligence',
      description: 'Live crowd data, weather integration, transport APIs, and booking awareness',
    },
    {
      icon: '📱',
      title: 'Cross-Device Sync',
      description: 'Seamless synchronization across mobile, tablet, and desktop devices',
    },
  ]
  
  return (
    <section className="container mx-auto px-4 py-16">
      <h2 className="text-4xl font-bold text-center mb-4 neon-text">
        Powered by Advanced AI Technology
      </h2>
      <p className="text-center text-glow/80 mb-12 max-w-2xl mx-auto">
        Experience the future of travel with intelligent recommendations and seamless multi-device experiences
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <div
            key={index}
            className="glass-card p-6 hover:neon-border transition-all duration-300"
          >
            <div className="text-5xl mb-4">{feature.icon}</div>
            <h3 className="text-xl font-bold neon-text mb-2">{feature.title}</h3>
            <p className="text-glow/70">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
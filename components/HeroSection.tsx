export default function HeroSection({ pageConfig }: { pageConfig: any }) {
  const pageName = pageConfig?.metadata?.assistant_name || 'PAGE'
  
  return (
    <section className="relative overflow-hidden py-24">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary-cyan to-primary-aqua animate-pulse"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
            <span className="text-sm text-glow">Powered by {pageName} AI</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 neon-text tracking-wider">
            THE BELLBOY
          </h1>
          
          <p className="text-xl md:text-2xl text-glow/90 mb-8 max-w-2xl mx-auto">
            Your Personal AI Guide & Experience for immersive travel journeys
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-primary hover:bg-primary/90 text-white font-semibold rounded-full neon-glow transition-all duration-300">
              Start Your Journey
            </button>
            <button className="px-8 py-4 glass-card hover:neon-border text-glow font-semibold rounded-full transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
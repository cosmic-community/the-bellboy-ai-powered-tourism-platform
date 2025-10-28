import Link from 'next/link'

export default function POICard({ poi }: { poi: any }) {
  const imageUrl = poi.metadata?.gallery?.[0]?.imgix_url || poi.thumbnail
  const category = poi.metadata?.category?.value || 'Uncategorized'
  const priceRange = poi.metadata?.price_range?.value || 'N/A'
  const popularityScore = poi.metadata?.popularity_score || 0
  
  return (
    <Link href={`/pois/${poi.slug}`}>
      <div className="glass-card overflow-hidden hover:neon-border transition-all duration-300 group">
        <div className="relative h-48 overflow-hidden">
          {imageUrl && (
            <img
              src={`${imageUrl}?w=800&h=400&fit=crop&auto=format,compress`}
              alt={poi.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          )}
          <div className="absolute top-4 right-4 glass-card px-3 py-1 rounded-full">
            <span className="text-xs font-semibold text-glow">{category}</span>
          </div>
        </div>
        
        <div className="p-6">
          <h3 className="text-xl font-bold neon-text mb-2 line-clamp-1">{poi.title}</h3>
          <p className="text-glow/70 text-sm mb-4 line-clamp-2">
            {poi.metadata?.description || ''}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-primary font-semibold">{priceRange}</span>
              <span className="text-glow/50">•</span>
              <div className="flex items-center gap-1">
                <svg className="w-4 h-4 text-primary-aqua" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-xs text-glow/70">{popularityScore}/100</span>
              </div>
            </div>
            
            <svg className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  )
}
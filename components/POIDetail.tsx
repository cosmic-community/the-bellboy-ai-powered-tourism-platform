import Link from 'next/link'

export default function POIDetail({ poi }: { poi: any }) {
  const gallery = poi.metadata?.gallery || []
  const category = poi.metadata?.category?.value || 'Uncategorized'
  const priceRange = poi.metadata?.price_range?.value || 'N/A'
  const waitTime = poi.metadata?.wait_time || 0
  const popularityScore = poi.metadata?.popularity_score || 0
  const accessibility = poi.metadata?.accessibility || []
  const contactInfo = poi.metadata?.contact_info || {}
  
  return (
    <div className="max-w-5xl mx-auto">
      <Link href="/pois" className="inline-flex items-center gap-2 text-glow hover:text-primary mb-6 transition-colors">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to POIs
      </Link>
      
      <div className="glass-card overflow-hidden">
        {gallery.length > 0 && (
          <div className="relative h-96">
            <img
              src={`${gallery[0].imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
              alt={poi.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-6 right-6 glass-card px-4 py-2 rounded-full">
              <span className="font-semibold text-glow">{category}</span>
            </div>
          </div>
        )}
        
        <div className="p-8">
          <h1 className="text-4xl font-bold neon-text mb-4">{poi.title}</h1>
          
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <div className="flex items-center gap-2">
              <span className="text-primary text-xl font-bold">{priceRange}</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-primary-aqua" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-glow">Popularity: {popularityScore}/100</span>
            </div>
            {waitTime > 0 && (
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-glow">Wait: ~{waitTime} min</span>
              </div>
            )}
          </div>
          
          <p className="text-glow/80 text-lg mb-8 leading-relaxed">
            {poi.metadata?.description || ''}
          </p>
          
          {accessibility.length > 0 && (
            <div className="mb-8">
              <h3 className="text-xl font-bold neon-text mb-3">Accessibility Features</h3>
              <div className="flex flex-wrap gap-2">
                {accessibility.map((feature: string, index: number) => (
                  <span key={index} className="glass-card px-4 py-2 rounded-full text-sm text-glow">
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          )}
          
          {contactInfo && Object.keys(contactInfo).length > 0 && (
            <div className="glass-card p-6">
              <h3 className="text-xl font-bold neon-text mb-4">Contact Information</h3>
              <div className="space-y-2">
                {contactInfo.phone && (
                  <p className="text-glow">
                    <span className="text-primary font-semibold">Phone:</span> {contactInfo.phone}
                  </p>
                )}
                {contactInfo.email && (
                  <p className="text-glow">
                    <span className="text-primary font-semibold">Email:</span> {contactInfo.email}
                  </p>
                )}
                {contactInfo.website && (
                  <p className="text-glow">
                    <span className="text-primary font-semibold">Website:</span>{' '}
                    <a href={contactInfo.website} target="_blank" rel="noopener noreferrer" className="text-primary-aqua hover:underline">
                      {contactInfo.website}
                    </a>
                  </p>
                )}
              </div>
            </div>
          )}
          
          {gallery.length > 1 && (
            <div className="mt-8">
              <h3 className="text-xl font-bold neon-text mb-4">Gallery</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {gallery.slice(1).map((image: any, index: number) => (
                  <div key={index} className="relative h-48 rounded-lg overflow-hidden">
                    <img
                      src={`${image.imgix_url}?w=600&h=400&fit=crop&auto=format,compress`}
                      alt={`${poi.title} - Image ${index + 2}`}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
'use client'

import { useEffect, useRef, useState } from 'react'
import mapboxgl from 'mapbox-gl'

export default function MapView({ pois }: { pois: any[] }) {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<mapboxgl.Map | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  
  useEffect(() => {
    if (!mapContainer.current || map.current) return
    
    const mapboxToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN
    if (!mapboxToken) {
      console.error('Mapbox token is missing')
      return
    }
    
    mapboxgl.accessToken = mapboxToken
    
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: [103.8521, 1.2965],
      zoom: 12,
    })
    
    map.current.on('load', () => {
      addPOIMarkers()
    })
    
    return () => {
      if (map.current) {
        map.current.remove()
      }
    }
  }, [])
  
  useEffect(() => {
    if (map.current) {
      addPOIMarkers()
    }
  }, [selectedCategory, pois])
  
  const addPOIMarkers = () => {
    if (!map.current) return
    
    const filteredPOIs = selectedCategory === 'all'
      ? pois
      : pois.filter((poi: any) => poi.metadata?.category?.key === selectedCategory)
    
    filteredPOIs.forEach((poi: any) => {
      const lat = parseFloat(poi.metadata?.latitude || '0')
      const lng = parseFloat(poi.metadata?.longitude || '0')
      
      if (lat === 0 || lng === 0) return
      
      const marker = new mapboxgl.Marker({
        color: '#00B8FF',
      })
        .setLngLat([lng, lat])
        .setPopup(
          new mapboxgl.Popup().setHTML(`
            <div style="color: #002B4F; padding: 8px;">
              <h3 style="font-weight: bold; margin-bottom: 4px;">${poi.title}</h3>
              <p style="font-size: 12px; opacity: 0.8;">${poi.metadata?.category?.value || ''}</p>
            </div>
          `)
        )
        .addTo(map.current!)
    })
  }
  
  const categories = [
    { key: 'all', label: 'All' },
    { key: 'hotel', label: 'Hotels' },
    { key: 'fb', label: 'F&B' },
    { key: 'attraction', label: 'Attractions' },
    { key: 'event', label: 'Events' },
    { key: 'popup', label: 'Pop-ups' },
  ]
  
  return (
    <div className="glass-card overflow-hidden">
      <div className="p-4 border-b border-primary/20">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.key}
              onClick={() => setSelectedCategory(category.key)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                selectedCategory === category.key
                  ? 'bg-primary text-white neon-glow'
                  : 'bg-white/5 text-glow hover:bg-white/10'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>
      <div ref={mapContainer} className="w-full h-[600px]" />
    </div>
  )
}
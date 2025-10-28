'use client'

import { useRouter, useSearchParams } from 'next/navigation'

const categories = [
  { key: 'all', label: 'All', icon: '🗺️' },
  { key: 'hotel', label: 'Hotels', icon: '🏨' },
  { key: 'fb', label: 'F&B', icon: '🍽️' },
  { key: 'attraction', label: 'Attractions', icon: '🎭' },
  { key: 'event', label: 'Events', icon: '🎪' },
  { key: 'popup', label: 'Pop-ups', icon: '✨' },
]

export default function CategoryFilter() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const currentCategory = searchParams.get('category') || 'all'
  
  const handleCategoryChange = (category: string) => {
    const params = new URLSearchParams(searchParams)
    if (category === 'all') {
      params.delete('category')
    } else {
      params.set('category', category)
    }
    router.push(`?${params.toString()}`)
  }
  
  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((category) => (
        <button
          key={category.key}
          onClick={() => handleCategoryChange(category.key)}
          className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold transition-all duration-300 ${
            currentCategory === category.key
              ? 'bg-primary text-white neon-glow'
              : 'glass-card text-glow hover:neon-border'
          }`}
        >
          <span>{category.icon}</span>
          <span>{category.label}</span>
        </button>
      ))}
    </div>
  )
}
// app/pois/[slug]/page.tsx
import { getPOI, getPOIs } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import Navigation from '@/components/Navigation'
import POIDetail from '@/components/POIDetail'

export const revalidate = 60

export async function generateStaticParams() {
  const pois = await getPOIs()
  
  return pois.map((poi: any) => ({
    slug: poi.slug,
  }))
}

export default async function POIPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const poi = await getPOI(slug)
  
  if (!poi) {
    notFound()
  }
  
  return (
    <div className="min-h-screen gradient-neon">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <POIDetail poi={poi} />
      </main>
    </div>
  )
}
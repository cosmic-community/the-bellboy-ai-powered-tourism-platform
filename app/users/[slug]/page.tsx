// app/users/[slug]/page.tsx
import { getUserProfile, getUserProfiles, getItineraryItems } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import Navigation from '@/components/Navigation'
import UserProfileDetail from '@/components/UserProfileDetail'
import ItineraryTimeline from '@/components/ItineraryTimeline'

export const revalidate = 60

export async function generateStaticParams() {
  const users = await getUserProfiles()
  
  return users.map((user: any) => ({
    slug: user.slug,
  }))
}

export default async function UserProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const user = await getUserProfile(slug)
  
  if (!user) {
    notFound()
  }
  
  const itineraryItems = await getItineraryItems(user.id)
  
  return (
    <div className="min-h-screen gradient-neon">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <UserProfileDetail user={user} />
        
        <div className="mt-12">
          <h2 className="text-3xl font-bold neon-text mb-6">Itinerary Timeline</h2>
          <ItineraryTimeline items={itineraryItems} />
        </div>
      </main>
    </div>
  )
}
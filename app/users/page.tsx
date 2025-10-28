import { getUserProfiles } from '@/lib/cosmic'
import Navigation from '@/components/Navigation'
import UserProfileCard from '@/components/UserProfileCard'

export const revalidate = 60

export default async function UsersPage() {
  const users = await getUserProfiles()
  
  return (
    <div className="min-h-screen gradient-neon">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold neon-text mb-2">User Profiles</h1>
          <p className="text-glow/80">
            Browse traveler profiles with personalized preferences and interests
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user: any) => (
            <UserProfileCard key={user.id} user={user} />
          ))}
        </div>
      </main>
    </div>
  )
}
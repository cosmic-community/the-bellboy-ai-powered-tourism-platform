import { createBucketClient } from '@cosmicjs/sdk'

if (!process.env.COSMIC_BUCKET_SLUG) {
  throw new Error('COSMIC_BUCKET_SLUG is not defined')
}

if (!process.env.COSMIC_READ_KEY) {
  throw new Error('COSMIC_READ_KEY is not defined')
}

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

// Simple error helper for Cosmic SDK
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

// Fetch all POIs with optional category filter
export async function getPOIs(category?: string) {
  try {
    const query: Record<string, any> = { type: 'pois' }
    
    if (category) {
      query['metadata.category'] = category
    }
    
    const response = await cosmic.objects
      .find(query)
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.objects
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch POIs')
  }
}

// Fetch single POI by slug
export async function getPOI(slug: string) {
  try {
    const response = await cosmic.objects
      .findOne({
        type: 'pois',
        slug
      })
      .depth(1)
    
    return response.object
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw error
  }
}

// Fetch all user profiles
export async function getUserProfiles() {
  try {
    const response = await cosmic.objects
      .find({ type: 'user-profiles' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.objects
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch user profiles')
  }
}

// Fetch single user profile by slug
export async function getUserProfile(slug: string) {
  try {
    const response = await cosmic.objects
      .findOne({
        type: 'user-profiles',
        slug
      })
      .depth(1)
    
    return response.object
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw error
  }
}

// Fetch itinerary items with optional user filter
export async function getItineraryItems(userId?: string) {
  try {
    const query: Record<string, any> = { type: 'itinerary-items' }
    
    if (userId) {
      query['metadata.user_profile'] = userId
    }
    
    const response = await cosmic.objects
      .find(query)
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(2)
    
    // Manual sorting by timeline_order
    const items = response.objects.sort((a: any, b: any) => {
      const orderA = a.metadata?.timeline_order || 0
      const orderB = b.metadata?.timeline_order || 0
      return orderA - orderB
    })
    
    return items
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch itinerary items')
  }
}

// Fetch PAGE configuration (singleton)
export async function getPAGEConfig() {
  try {
    const response = await cosmic.objects
      .findOne({
        type: 'page-configs',
        slug: 'page-ai-assistant'
      })
      .depth(1)
    
    return response.object
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch PAGE configuration')
  }
}

// Create new itinerary item
export async function createItineraryItem(data: {
  title: string
  userId: string
  poiId: string
  scheduledDate: string
  startTime: string
  endTime: string
  travelTime?: number
  travelMode?: string
  timelineOrder: number
  aiSuggested?: boolean
  notes?: string
  emotionalContext?: string
}) {
  try {
    const response = await cosmic.objects.insertOne({
      title: data.title,
      type: 'itinerary-items',
      metadata: {
        user_profile: data.userId,
        poi: data.poiId,
        scheduled_date: data.scheduledDate,
        start_time: data.startTime,
        end_time: data.endTime,
        travel_time: data.travelTime || 0,
        travel_mode: data.travelMode || 'walk',
        timeline_order: data.timelineOrder,
        ai_suggested: data.aiSuggested || false,
        notes: data.notes || '',
        emotional_context: data.emotionalContext || 'curious',
        sync_timestamp: new Date().toISOString()
      }
    })
    
    return response.object
  } catch (error) {
    throw new Error('Failed to create itinerary item')
  }
}
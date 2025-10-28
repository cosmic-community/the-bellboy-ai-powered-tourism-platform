// Cosmic object type definitions for The Bellboy platform

// Base Cosmic object interface
export interface CosmicObject {
  id: string
  slug: string
  title: string
  content?: string
  metadata: Record<string, any>
  type: string
  created_at: string
  modified_at: string
  status?: string
  thumbnail?: string
  published_at?: string
}

// Select-dropdown type for category
export type POICategory = 'hotel' | 'fb' | 'attraction' | 'event' | 'popup'

// Select-dropdown type for price range
export type PriceRange = 'budget' | 'moderate' | 'expensive' | 'luxury'

// Points of Interest
export interface POI extends CosmicObject {
  type: 'pois'
  metadata: {
    name: string
    category: {
      key: POICategory
      value: string
    }
    description: string
    latitude: string
    longitude: string
    operating_hours?: Record<string, string>
    gallery?: Array<{
      url: string
      imgix_url: string
    }>
    wait_time?: number
    popularity_score?: number
    price_range?: {
      key: PriceRange
      value: string
    }
    accessibility?: string[]
    contact_info?: {
      phone?: string
      email?: string
      website?: string
    }
    tags?: string
  }
}

// User Profile types
export type TravelPace = 'slow' | 'moderate' | 'fast'
export type EmotionalState = 'excited' | 'relaxed' | 'curious' | 'tired' | 'stressed'

export interface UserProfile extends CosmicObject {
  type: 'user-profiles'
  metadata: {
    full_name: string
    email: string
    travel_pace?: {
      key: TravelPace
      value: string
    }
    interests?: string[]
    dietary_restrictions?: string[]
    cultural_preferences?: {
      language?: string
      currency?: string
      time_format?: string
    }
    emotional_state?: {
      key: EmotionalState
      value: string
    }
    accessibility_needs?: string[]
    preferred_language?: string
    device_sync_token?: string
    last_active?: string
  }
}

// Itinerary Item types
export type TravelMode = 'walk' | 'drive' | 'transit' | 'bike'
export type ItineraryEmotionalContext = 'excited' | 'relaxed' | 'curious' | 'adventurous'

export interface ItineraryItem extends CosmicObject {
  type: 'itinerary-items'
  metadata: {
    user_profile: UserProfile
    poi: POI
    scheduled_date: string
    start_time: string
    end_time: string
    travel_time?: number
    travel_mode?: {
      key: TravelMode
      value: string
    }
    timeline_order: number
    ai_suggested?: boolean
    notes?: string
    emotional_context?: {
      key: ItineraryEmotionalContext
      value: string
    }
    sync_timestamp?: string
  }
}

// PAGE Configuration types
export type PrivacyLevel = 'strict' | 'balanced' | 'personalized'
export type ResponseTone = 'professional' | 'friendly' | 'enthusiastic' | 'supportive'

export interface PAGEConfig extends CosmicObject {
  type: 'page-configs'
  metadata: {
    assistant_name: string
    personality_traits: {
      warmth: number
      professionalism: number
      humor: number
      empathy: number
      proactiveness: number
    }
    emotional_intelligence: {
      tone_modulation: boolean
      sentiment_detection: boolean
      stress_awareness: boolean
      enthusiasm_scaling: Record<string, number>
      formality_adjustment: boolean
    }
    context_rules: {
      location_priority: string
      time_sensitivity: boolean
      weather_integration: boolean
      booking_awareness: boolean
      crowd_data_threshold: number
      travel_time_calculation: boolean
      cultural_adaptation: boolean
    }
    multimodal_capabilities: string[]
    privacy_level: {
      key: PrivacyLevel
      value: string
    }
    learning_behavior?: {
      feedback_collection: boolean
      preference_learning: boolean
      conversation_memory: number
      adaptation_rate: string
      recommendation_tuning: boolean
    }
    response_tone: {
      key: ResponseTone
      value: string
    }
    realtime_integrations: string[]
    active: boolean
  }
}

// API response types
export interface CosmicResponse<T> {
  objects: T[]
  total: number
  limit?: number
  skip?: number
}

// Type guards
export function isPOI(obj: CosmicObject): obj is POI {
  return obj.type === 'pois'
}

export function isUserProfile(obj: CosmicObject): obj is UserProfile {
  return obj.type === 'user-profiles'
}

export function isItineraryItem(obj: CosmicObject): obj is ItineraryItem {
  return obj.type === 'itinerary-items'
}

export function isPAGEConfig(obj: CosmicObject): obj is PAGEConfig {
  return obj.type === 'page-configs'
}

// Utility type for creating new objects
export type CreateItineraryItemData = Omit<ItineraryItem, 'id' | 'slug' | 'created_at' | 'modified_at'>
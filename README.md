# 🌟 The Bellboy - AI-Powered Tourism Platform

![The Bellboy Platform](https://imgix.cosmicjs.com/8174a8b0-b3c9-11f0-96ec-67710e5c8440-photo-1520250497591-112f2f40a3f4-1761633845207.jpg?w=1200&h=300&fit=crop&auto=format,compress)

The Bellboy is a cutting-edge, AI-powered tourism ecosystem that combines intelligent itinerary management with real-time location services and personalized recommendations. Built with a futuristic neon aesthetic and powered by PAGE (Personal AI Guide & Experience), this platform serves as your personal digital concierge for immersive travel experiences.

## ✨ Features

🤖 **PAGE AI Assistant**
- Emotional intelligence-driven responses
- Context-aware recommendations based on location, weather, and time
- Multi-modal interactions (text, voice, camera, location)
- Real-time data integration (weather, transport, crowd data)

🗺️ **Interactive POI Map**
- Layered markers for Hotels, F&B, Attractions, Events, and Pop-ups
- Real-time wait times and popularity scores
- Category filtering with futuristic toggles
- Detailed POI information with galleries

📅 **Smart Itinerary Management**
- Visual timeline with travel time calculations
- AI-suggested activities based on preferences
- Cross-device synchronization
- Emotional context tracking

👤 **Personalized Profiles**
- Travel pace preferences
- Interest categories and dietary restrictions
- Accessibility needs support
- Cultural preferences

📱 **Responsive Design System**
- Mobile: Bottom tab navigation with touch-optimized FABs
- Tablet: Multi-column layouts with collapsible sidebar
- Desktop: Persistent sidebar with static header

🎨 **Futuristic Neon Theme**
- Electric blue gradients and glowing accents
- Glassmorphism effects throughout
- Smooth animations and transitions

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=690064ec271316ad9f4b69a7&clone_repository=69006812271316ad9f4b69ef)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> Generate an system that is able to work as a mobile app, mobile browsers, tablet app, tablet browsers  desktop browsers. The bell is call the BellBoy with the following specifications: Mobile: Bottom tab navigation (5 items), sticky header, touch-optimized FABs, Tablet: Multi-column layout, collapsible sidebar, split-view capabilities, Desktop: Left persistent sidebar, top header static, wide-screen notifications.
>
> Create a sleek, futuristic logo for a mobile app called "The Bellboy."
> The design should feature a minimal neon outline of a bellboy figure standing on a luggage cart or skateboard, holding a suitcase and interacting with floating digital icons (like chat bubbles, map pins, or AI symbols).
> Use a vibrant blue-to-cyan gradient background transitioning from deep navy blue (#002B4F) at the bottom to aqua green (#00FFD1) at the top.
> The bellboy outline should glow with electric blue (#00B8FF) neon light, with soft highlights in light cyan (#E6FFFF).
> The text "THE BELLBOY" should appear below the icon in all caps, modern geometric sans-serif font (like Poppins, Montserrat, or Avenir Next), spaced widely, glowing softly in white-cyan light.
> The overall mood should be futuristic, minimalistic, and AI-powered, evoking smart automation and hospitality technology.
>
> Color Scheme
> Primary Colors:
> Electric Blue: #00B8FF → Used for the neon outline and glow.
> Deep Cyan: #0096D6 → Mid gradient tone.
> Aqua Green: #00FFD1 → Highlight tone near the top right.
> Dark Navy Blue: #002B4F → Background base color.
> Gradient Example:
> background: linear-gradient(135deg, #002B4F 0%, #0096D6 50%, #00FFD1 100%);
>
> Accent Colors:
> White / Light Cyan Glow: #E6FFFF → For text and icon glow.
> Soft Shadow Blue: rgba(0, 184, 255, 0.3) → For UI depth and glow effects.
> ✍️ Typography
> The text "THE BELLBOY" uses a geometric sans-serif style with:
> All Caps
> Wide Letter Spacing
> Medium Weight (500–600)
> Clean and modern feel (similar to Poppins, Montserrat, or Avenir Next).
>
> Recommended Font Stack:
>
> font-family: 'Poppins', 'Montserrat', 'Avenir Next', sans-serif;
> font-weight: 600;
> letter-spacing: 0.2em;
> text-transform: uppercase;
> color: #E6FFFF;
>
> 🌟 App Theme Guidance
> UI Style: Futuristic, neon-glow, minimalistic.
> Icons: Use line icons with outer glows in electric blue.
> Buttons: Rounded edges, glassmorphism or soft blur backgrounds with neon outlines.
> Animations: Subtle hover/focus glow pulse.
>
> The app will have an Interactive map with layered POIs (Hotels, F&B, Attractions, Events, Pop-ups).
> The app will have Itinerary Management with the following:
> -Visual timeline with drag-and-drop editing
> -Route optimization with travel time calculations
> -Cross-device synchronization
>
> The app will also have PAGE (Personal AI Guide & Experience)
> Create the core AI architecture for PAGE - the intelligent assistant that powers the Bellboy tourism ecosystem. PAGE integrates emotional intelligence, contextual awareness, and multi-modal interactions while maintaining strict privacy compliance.
>
> PAGE will have Visual: Camera input for object recognition and contextual assistance
>
> PAGE will know Location: Real-time geospatial context integration
>
> PAGE will have an EMOTIONAL INTELLIGENCE ENGINE that is able to apply emotional tone modulation to responses and Adjust formality, enthusiasm, and supportiveness based on emotional state.
>
> PAGE will have a CONTEXT MANAGEMENT SYSTEM that will Integrate the Current location, active bookings, time of day, weather
>  with references to Cultural preferences from user profile
>         
>  PAGE will be able Learn from user feedback and behavior patterns and adjust recommendation weights and conversation style
> PAGE will have a MULTI-MODAL PROCESSING PIPELINE:
>
> PAGE will respect privacy with a PRIVACY & COMPLIANCE LAYER:
> PAGE will have a Personalization System to ensure all user preferences in settings are followed and update the preferences accordingly.
>
>
> PAGE will have REAL-TIME DATA INTEGRATION:
> - Weather API: Contextual activity suggestions
> - Transport APIs: Real-time routing and timing
> - Crowd Data: Venue popularity and wait times
>
> PAGE will able to access the user's data under itinerary management to add, edit and delete itinerary.
> PAGE will be able to include the estimated time to travel and add it travel time under a visual timeline block 
> PAGE will be able to suggest activities to do based on user preference if empathy block of time allows.
>
> All information will be CROSS-DEVICE SYNCHRONIZATION:

### Code Generation Prompt

> Build a Next.js website that uses my existing objects in this bucket

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠️ Technologies Used

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom neon theme
- **CMS**: Cosmic (Headless CMS)
- **SDK**: @cosmicjs/sdk v1.5.6
- **Font**: Inter (Google Fonts)
- **Package Manager**: Bun
- **Maps**: Mapbox GL JS (for interactive POI mapping)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account with bucket credentials
- Mapbox API token (for map features)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd bellboy-tourism-platform
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   COSMIC_BUCKET_SLUG=your-bucket-slug
   COSMIC_READ_KEY=your-read-key
   COSMIC_WRITE_KEY=your-write-key
   NEXT_PUBLIC_MAPBOX_TOKEN=your-mapbox-token
   ```

4. **Run the development server**
   ```bash
   bun run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📚 Cosmic SDK Examples

### Fetching POIs with Category Filter

```typescript
import { cosmic } from '@/lib/cosmic'

// Get all POIs
const { objects: pois } = await cosmic.objects
  .find({ type: 'pois' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Filter by category
const hotels = await cosmic.objects
  .find({ 
    type: 'pois',
    'metadata.category': 'hotel'
  })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching User Profile with Itinerary

```typescript
// Get user profile
const { object: userProfile } = await cosmic.objects
  .findOne({
    type: 'user-profiles',
    slug: 'alex-chen'
  })
  .depth(1)

// Get user's itinerary items
const { objects: itineraryItems } = await cosmic.objects
  .find({
    type: 'itinerary-items',
    'metadata.user_profile': userProfile.id
  })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(2) // Include POI and user profile details
```

### Creating New Itinerary Item

```typescript
const newItineraryItem = await cosmic.objects.insertOne({
  title: 'Afternoon at Digital Heritage Museum',
  type: 'itinerary-items',
  metadata: {
    user_profile: userId, // User profile object ID
    poi: poiId, // POI object ID
    scheduled_date: '2025-01-25',
    start_time: '14:00',
    end_time: '16:30',
    travel_time: 20,
    travel_mode: 'transit',
    timeline_order: 2,
    ai_suggested: true,
    notes: 'PAGE suggested based on your interest in Culture & History',
    emotional_context: 'curious',
    sync_timestamp: new Date().toISOString()
  }
})
```

### Fetching PAGE Configuration

```typescript
const { object: pageConfig } = await cosmic.objects
  .findOne({
    type: 'page-configs',
    slug: 'page-ai-assistant'
  })
  .depth(1)

// Access personality traits
const warmthLevel = pageConfig.metadata.personality_traits.warmth
const responseTone = pageConfig.metadata.response_tone.value
```

## 🌐 Cosmic CMS Integration

### Content Model Structure

**Points of Interest (POIs)**
- Name, category, description
- Geographic coordinates (latitude, longitude)
- Operating hours (JSON)
- Gallery (multiple images)
- Wait times and popularity scores
- Price range and accessibility features
- Contact information

**User Profiles**
- Full name and email
- Travel pace preference
- Interests (multi-select)
- Dietary restrictions
- Cultural preferences (JSON)
- Current emotional state
- Accessibility needs
- Preferred language
- Device sync token
- Last active date

**Itinerary Items**
- User profile (object relationship)
- POI (object relationship)
- Scheduled date and time
- Travel time and mode
- Timeline order
- AI suggested flag
- Notes and emotional context
- Sync timestamp

**PAGE Configurations (Singleton)**
- Assistant name and personality traits
- Emotional intelligence settings
- Context awareness rules
- Multi-modal capabilities
- Privacy compliance level
- Learning behavior settings
- Response tone
- Real-time integrations
- Active status

### Managing Content

All content can be managed through your Cosmic dashboard at https://app.cosmicjs.com. The application automatically syncs with your bucket:

- **Add POIs**: Create new attractions, restaurants, hotels, events, or pop-ups
- **Manage Users**: Update user preferences, interests, and accessibility needs
- **Configure PAGE**: Adjust AI personality, context rules, and integration settings
- **Track Itineraries**: View and manage user itinerary items with full relationship data

## 📦 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo>
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables:
     - `COSMIC_BUCKET_SLUG`
     - `COSMIC_READ_KEY`
     - `COSMIC_WRITE_KEY`
     - `NEXT_PUBLIC_MAPBOX_TOKEN`
   - Deploy!

### Deploy to Netlify

1. **Build command**: `bun run build`
2. **Publish directory**: `.next`
3. **Environment variables**: Same as above

## 🎨 Customization

### Tailwind Theme

The neon gradient theme is defined in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    DEFAULT: '#00B8FF', // Electric Blue
    dark: '#002B4F',    // Deep Navy
    cyan: '#0096D6',    // Deep Cyan
    aqua: '#00FFD1',    // Aqua Green
  },
  glow: {
    DEFAULT: '#E6FFFF', // Light Cyan
    shadow: 'rgba(0, 184, 255, 0.3)',
  }
}
```

### PAGE AI Configuration

Adjust PAGE's behavior through the Cosmic dashboard by modifying the PAGE Configuration singleton object. You can control:
- Personality traits (warmth, professionalism, humor, empathy)
- Emotional intelligence settings (tone modulation, sentiment detection)
- Context rules (location priority, weather integration, crowd thresholds)
- Response tone (professional, friendly, enthusiastic, supportive)

## 📝 License

This project is built with Cosmic CMS. Visit [cosmicjs.com](https://www.cosmicjs.com) for more information.

## 🤝 Support

For questions or issues:
- Cosmic Documentation: [cosmicjs.com/docs](https://www.cosmicjs.com/docs)
- Cosmic Community: [cosmicjs.com/community](https://www.cosmicjs.com/community)

---

Built with ❤️ using Cosmic CMS

<!-- README_END -->
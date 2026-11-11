# Business Requirements Document (BRD)
## TheCureTheyHid.com - Modern React Rebuild

**Version:** 2.8  
**Date:** January 1, 2026  
**Project Owner:** Rasti (IronRUST)  
**Domain:** thecuretheyhid.com

---

## 1. Executive Summary

### 1.1 Project Purpose
Rebuild the existing static HTML health transformation testimony website into a modern, engaging React application with database support, enhanced multimedia features, text-to-speech accessibility, and an AI-powered Health Knowledge Assistant that allows users to ask questions and receive sourced answers from leading health experts.

### 1.2 Core Motivation
The current site contains powerful content but faces engagement challenges:
- People don't want to read long-form content
- The static design, while functional, doesn't capture attention
- No multimedia engagement (doctor clips, audio narration)
- Limited interactivity
- No way to ask questions or get personalized guidance

### 1.3 Success Metrics
- Increased time-on-site
- Higher engagement with memorandum and transcript content
- Audio playback utilization (especially for Slovak-speaking family members)
- Video clip engagement rates
- AI Assistant usage and question patterns

---

## 2. Current State Analysis

### 2.1 Existing Architecture
| Component | Current Implementation |
|-----------|----------------------|
| Frontend | Static HTML/CSS/JS |
| Hosting | Static files |
| Languages | 30+ languages via JSON files |
| TTS | OpenAI TTS API (replaces ElevenLabs) |
| Analytics | Google Analytics (G-JXFDK8T9E7), Twitter/X conversion tracking |

### 2.2 Content Inventory

#### Pages
| Page | Purpose | Content Type |
|------|---------|--------------|
| `index.html` | Homepage | Navigation hub, language selector |
| `the-cure-memorandum.html` | Main testimony | Long-form document (9 sections) |
| `deposition-transcript.html` | Song lyrics/testimony | 11 verse sections |
| `exhibit_a.html` | Before photos | Gallery (~45 photos) |
| `exhibit_b.html` | After photos | Gallery (~32 photos) |
| `exhibit_c.html` | Food evidence | Gallery (~958 photos) |
| `exhibit_d.html` | Toxic foods | Gallery (~323 photos) |

#### Language Support (30+ Languages)
- **Tier 1 (Priority):** English (en), Slovak (sk)
- **RTL Languages:** Arabic (ar), Egyptian Arabic (eg), Hebrew (he), Persian/Farsi (ir), Urdu (pk)
- **Other Languages:** German (de), French (fr), Spanish (es), Italian (it), Portuguese (pt), Polish (pl), Czech (cs), Hungarian (hu), Indonesian (id), Romanian (ro), Ukrainian (uk), Russian (ru), Chinese (zh), Korean (kr), Japanese (ja), Dutch (nl), Turkish (tr), Bengali (bd), Filipino (ph), Vietnamese (vn), Hausa (ng), Swahili (ke), Thai (th)

### 2.3 Content Structure (from JSON)
```
language.json
├── language (code, name, emoji, image, order)
└── content
    ├── site (title, subtitle, description, copyright)
    ├── nav
    ├── toxicDefinition
    ├── home
    │   ├── videoSection
    │   ├── exhibits (A, B, C, D)
    │   ├── transcript
    │   └── feedback
    ├── memorandum
    │   ├── title, subtitle, disclaimer
    │   └── sections (9 sections with nested content)
    ├── exhibits (A, B, C, D with labels/descriptions)
    └── transcript
        ├── title, subtitle, description, disclaimer
        ├── sections (11 section titles)
        └── lyrics (11 lyric blocks)
```

---

## 3. Target Architecture

### 3.1 Technology Stack

| Layer | Technology | Justification |
|-------|------------|---------------|
| **Frontend** | React 18+ with TypeScript | Modern, component-based, great ecosystem |
| **Styling** | Tailwind CSS | Rapid styling, responsive-first |
| **Routing** | React Router v6 | SPA navigation |
| **State** | Zustand or Context API | Lightweight state management |
| **Database** | MySQL | Content management, analytics (hosting provided) |
| **Backend** | Node.js/Express or PHP | API, auth, storage |
| **AI Backend** | Python FastAPI (Railway.app) | AI services, Whisper, GPT integration |
| **Hosting** | Vercel or Netlify | Easy deployment, edge functions |
| **CDN/Storage** | Cloudflare R2 or hosting storage | Image hosting (1,300+ images) |

> **Hosting Clarification:** Main backend can be Node.js (Express) or PHP (Laravel/ColdFusion on DailyRazor), but AI backend is always Python FastAPI deployed to Railway.app due to AI/ML library requirements.

### 3.2 Architecture Diagram
```
┌─────────────────────────────────────────────────────────────┐
│                     FRONTEND (React)                        │
├─────────────────────────────────────────────────────────────┤
│  Components                    │  Features                  │
│  ├── Layout/Navigation         │  ├── Language Switcher     │
│  ├── Homepage                  │  ├── Audio Player (TTS)    │
│  ├── Memorandum               │  ├── Video Clips Modal     │
│  ├── Transcript               │  ├── Photo Gallery         │
│  ├── ExhibitGallery           │  ├── RTL Support           │
│  ├── DoctorClips              │  └── AI Chat Panel         │
│  ├── AudioPlayer              │                            │
│  └── AIAssistant              │                            │
└─────────────────────────────────────────────────────────────┘
                │                              │
                ▼                              ▼
┌──────────────────────────────┐  ┌──────────────────────────────┐
│     BACKEND/DATABASE         │  │    AI BACKEND (Railway.app)  │
├──────────────────────────────┤  ├──────────────────────────────┤
│  Tables                      │  │  Python FastAPI              │
│  ├── translations            │  │  ├── /api/chat              │
│  ├── exhibits                │  │  ├── /api/voice             │
│  ├── doctor_clips            │  │  └── /api/health            │
│  ├── audio_files             │  │                              │
│  └── analytics               │  │  Services                    │
│                              │  │  ├── OpenAI GPT-4o-mini     │
│  Storage                     │  │  ├── OpenAI Whisper API     │
│  ├── /images/exhibit_*       │  │  └── ChromaDB (vectors)     │
│  ├── /audio/{lang}/          │  │                              │
│  └── /videos/clips/          │  │  Knowledge Base              │
│                              │  │  └── 10+ markdown files     │
└──────────────────────────────┘  └──────────────────────────────┘
```

---

## 4. Feature Requirements

### 4.1 Core Features (Must Have)

#### F1: Modern Responsive Design
- **Description:** Complete visual redesign with modern aesthetics
- **Requirements:**
  - Mobile-first responsive design
  - Dark theme with orange (#e67e22) accent (maintain brand)
  - Smooth animations and transitions
  - Professional typography
  - Engaging hero section with video background option
- **Acceptance Criteria:**
  - Works on all screen sizes (320px to 4K)
  - Lighthouse performance score > 90
  - Maintains current content integrity

#### F2: Multi-Language Support
- **Description:** Maintain and enhance 30+ language support
- **Requirements:**
  - Language selector with flag icons
  - RTL support for Arabic, Hebrew, Farsi, Urdu
  - Browser language auto-detection
  - Persistent language preference (localStorage)
  - Database-driven translations (future admin editing)
- **Acceptance Criteria:**
  - All 30+ languages functional
  - RTL layouts render correctly
  - Language switch is instant (no page reload)

#### F3: Text-to-Speech Audio Narration
- **Description:** Pre-generated MP3 audio for memorandum and transcript, plus real-time read-aloud for AI chat
- **Requirements:**
  - **Phase 1:** English and Slovak only
  - Pre-generated MP3 files using OpenAI TTS API (one-time generation, ~$0.73 total)
  - Integrated audio player on each content page
  - Play/Pause, Stop, Speed control (0.75x, 1x, 1.25x, 1.5x)
  - Progress indicator
  - Persist playback position
  - "Listen" buttons on homepage linking to content pages
  - AI chat "Read Aloud" button for real-time TTS
- **Technical:**
  - Static audio files stored in `/audio/{lang}/memorandum.mp3`, `/audio/{lang}/transcript.mp3`
  - Real-time TTS via `/api/speak` endpoint for AI chat responses
  - Automatic multilingual: TTS speaks whatever language the text is in
- **Acceptance Criteria:**
  - English and Slovak audio plays smoothly
  - Audio player is accessible and intuitive
  - Works on mobile (background playback)
  - AI responses can be read aloud in any language

#### F4: Photo Galleries
- **Description:** Modernized gallery experience for all exhibits
- **Requirements:**
  - Lazy loading for performance
  - Lightbox modal for full-size viewing
  - Swipe navigation on mobile
  - Pagination (current: 50 per page)
  - Category labels for Exhibit D (toxic food categories)
  - Zoom functionality
- **Acceptance Criteria:**
  - Gallery loads in < 2 seconds
  - Smooth scrolling and transitions
  - All 1,300+ images accessible

#### F5: Database Integration
- **Description:** Move content from JSON files to database
- **Requirements:**
  - MySQL database (hosting provided)
  - Tables for: translations, exhibits, doctor_clips, audio_files
  - API endpoints for content retrieval
  - Caching layer for performance
  - Future: Admin panel for content editing
- **Timing Note:** JSON → MySQL migration can be deferred until Admin Panel (F10) is needed. Initial launch can use static JSON files since all content is read-only. This prevents premature database setup complexity.
- **Schema Preview:**
```sql
-- translations table
CREATE TABLE translations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  language_code VARCHAR(5),
  content_key VARCHAR(255),
  content_value TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- page_meta table (SEO per page per language)
CREATE TABLE page_meta (
  id INT AUTO_INCREMENT PRIMARY KEY,
  page_slug VARCHAR(100),           -- 'home', 'memorandum', 'transcript', 'exhibit-a', etc.
  language_code VARCHAR(5),
  meta_title VARCHAR(255),          -- SEO title
  meta_description VARCHAR(500),    -- SEO description
  og_image VARCHAR(255),            -- Open Graph image (optional)
  UNIQUE KEY unique_page_lang (page_slug, language_code)
);

-- doctor_clips table
CREATE TABLE doctor_clips (
  id INT AUTO_INCREMENT PRIMARY KEY,
  doctor_name VARCHAR(255),
  clip_title VARCHAR(255),
  description TEXT,
  video_file VARCHAR(255),
  youtube_full_url VARCHAR(500),
  duration_seconds INT,
  topic_tags JSON,
  display_order INT,
  is_active BOOLEAN DEFAULT TRUE
);

-- exhibits table
CREATE TABLE exhibits (
  id INT AUTO_INCREMENT PRIMARY KEY,
  exhibit_code CHAR(1), -- A, B, C, D
  image_filename VARCHAR(255),
  category VARCHAR(100), -- for Exhibit D
  display_order INT,
  is_active BOOLEAN DEFAULT TRUE
);
```

### 4.2 New Features (High Priority)

#### F6: Doctor Video Clips Section 🆕
- **Description:** Curated 30-60 second clips from health experts with links to full YouTube videos
- **Requirements:**
  - New "Expert Insights" or "Doctor's Corner" section on homepage
  - Video cards showing: Doctor name, topic, duration, thumbnail
  - Click to play embedded clip (modal or inline)
  - "Watch Full Video" link to YouTube
  - Categories/tags: Insulin, Cancer, Fasting, Cholesterol, etc.
  - Doctors to feature (based on transcript):
    - Dr. Robert Lustig (fructose/sugar)
    - Dr. Mark Hyman (functional medicine)
    - Dr. Ben Bikman (insulin/metabolism)
    - Dr. Thomas Seyfried (cancer as metabolic disease)
    - Casey Means & Calley Means (systemic issues)
- **Technical:**
  - Self-hosted short clips (30-60 sec) to avoid YouTube embedding limits
  - YouTube API for thumbnails/metadata
  - Database table for clip management
- **Acceptance Criteria:**
  - Minimum 10 clips at launch
  - Smooth playback on all devices
  - Clear call-to-action for full video

#### F7: Enhanced Homepage Design 🆕
- **Description:** Compelling landing page that drives engagement
- **Requirements:**
  - Hero section with powerful imagery/video
  - "The Evidence" cards for exhibits (A, B, C, D) with preview images
  - Doctor clips carousel/grid
  - "Listen to the Story" prominent audio CTA
  - Testimonial/impact section (future)
  - Animated statistics (photos count, languages, etc.)
- **Acceptance Criteria:**
  - Immediately captures attention
  - Clear navigation to all content
  - Above-the-fold content loads in < 1 second

#### F8: AI Health Knowledge Assistant 🆕🔥
- **Description:** AI-powered voice/text assistant that answers health questions using teachings from featured doctors and site content
- **Vision:** Transform the site from "read my story" to "get your health questions answered by the experts" - a Health Knowledge Engine
- **Requirements:**
  - Floating chat button (bottom-right corner)
  - Slide-out chat panel with conversation history
  - Text input for questions
  - Voice input via OpenAI Whisper API (mic button)
  - AI responses powered by GPT-4o-mini
  - Knowledge base containing:
    - Full memorandum content (30+ languages)
    - Full transcript content (30+ languages)
    - Exhibit descriptions (what to eat vs avoid)
    - Doctor teachings and transcripts
    - Site navigation structure
  - Integration with Doctor Clips (AI recommends relevant videos)
  - Navigation actions (AI can suggest and link to pages/sections)
  - Multilingual support (responds in user's selected language)
  - Session-based conversation memory
  - Medical disclaimer on every health-related response
- **Featured Doctors' Knowledge:**
  - Dr. Robert Lustig - Sugar, fructose, metabolic syndrome
  - Dr. Mark Hyman - Functional medicine, food as medicine
  - Dr. Ben Bikman - Insulin resistance, ketosis, fat metabolism
  - Dr. Thomas Seyfried - Cancer as metabolic disease, fasting
  - Casey & Calley Means - Healthcare system, systemic issues
- **User Scenarios:**
  - "What should I avoid eating?" → Principles from doctors + link to Exhibit D
  - "Can I reverse Type 2 diabetes?" → Dr. Lustig + Dr. Bikman teachings + disclaimer
  - "What does Dr. Seyfried say about cancer?" → Summary + suggest video clip + YouTube link
  - "Who made this website?" → Your story, IronRUST
  - "Take me to the food photos" → Navigation to Exhibit C
- **Technical:**
  - Python FastAPI backend on Railway.app
  - ChromaDB for vector storage/semantic search
  - OpenAI Whisper API for voice transcription
  - OpenAI GPT-4o-mini for responses
  - CORS configured for site domain
  - Rate limiting (100 requests/minute per session)
- **Acceptance Criteria:**
  - Response time < 5 seconds
  - Voice input works on desktop and mobile
  - AI provides accurate, sourced responses
  - Clear attribution ("Dr. Bikman explains...")
  - Medical disclaimer displayed appropriately
  - Works in English and Slovak at minimum

#### F9: Cinematic Entry Experience 🆕🎬
- **Description:** Dramatic intro sequence that creates immediate impact and sets the tone before entering the main site
- **Vision:** Similar to PASC Region J's Sora-generated space video with "Enter" button - create a "wow" moment that hooks visitors instantly
- **Creative Flexibility Note:** Since AI-generated video content (Sora) is unpredictable, this feature captures multiple concept options. Final execution depends on what AI tools produce - any of the below concepts (or combinations) could work.

**Concept Options:**

**Option A: "The Awakening"**
```
[BLACK SCREEN - heartbeat sound builds]
Text fades: "They told you to trust the pyramid..."
[Flash: food pyramid → morphs to skull]
Text: "They told you fat was the enemy..."
[Flash: butter → transforms to healthy glow]
Text: "They told you this was food..."
[Fast food meal → dissolves into chemical formulas]
[HEARTBEAT INTENSIFIES]
Text: "THEY LIED."
[Explosion of light - transformation montage]
[IronRUST logo burns onto screen]
[ENTER THE TRUTH] button pulses
```

**Option B: "The Deposition" (Legal Theme)**
```
[Courtroom ambient - papers shuffling]
[Official document unfurls]
"CASE NO. 2025-TRUTH-001"
"THE PEOPLE vs. THE FOOD INDUSTRY"
[Brief flashes of Exhibits A, B, C, D]
[Gavel SLAMS]
"THE DEPOSITION IS NOW IN SESSION"
[ENTER THE COURTROOM] button
```

**Option C: "Wake The F*** Up"**
```
[Alarm clock - jarring, builds intensity]
[Person sleeping surrounded by junk food]
Text types: "You've been asleep for too long..."
[Eyes SNAP open - screen cracks]
[Rapid montage: sugar, lies, transformation]
[Instrumental of the song kicks in]
"WAKE THE F🍟🍔🍕 UP"
[ENTER] button
```

**Option D: "The Transformation"**
```
[Split screen - left dark, right light]
Left: tired eyes, processed food, pills
Right: bright eyes, real food, energy
[Split line moves - light overtakes dark]
Text: "This is not a diet. This is not a trend."
Text: "This is the cure they hid."
[DISCOVER THE TRUTH] button
```

**Visual Style Direction (for Sora/AI generation):**
- Dark, moody, cinematic
- Medical/cellular imagery (blood cells, inflammation)
- Food transformation sequences
- Before/after human elements
- Text typography: Bold, impactful, legal document style
- Color palette: Dark backgrounds, orange (#e67e22) accents, toxic red highlights

**Audio Strategy Options:**
| Option | Description | When to Use |
|--------|-------------|-------------|
| Heartbeat + tension build | Visceral, medical theme | Subtle intro |
| Instrumental of song | On-brand, powerful | If high energy fits |
| Courtroom ambience | Papers, murmurs, gavel | Legal theme concept |
| Silence → impact | Sound on Enter click only | Clean, user-controlled |

**Voice Line Options (on Enter or after):**
- *"Welcome to the truth. Everything you thought you knew... was a lie."*
- *"This ain't entertainment. This is evidence."*
- *"The deposition is now in session."*
- Or: No voice, let visuals speak

**Post-Entry Experience Options:**
| Option | Description |
|--------|-------------|
| AI greeting (delayed) | Chat bubble appears after 3s with welcome message |
| Ambient audio continues | Subtle mood music with mute button |
| Silent landing | Let content speak, audio only on interactions |
| Brief voice welcome | *"Finally awake? Good. Let's begin."* |

- **Technical Requirements:**
  - Video preloading for smooth playback
  - Mobile autoplay handling (muted autoplay, unmute on interaction)
  - Skip button for returning visitors
  - localStorage flag: `hasSeenIntro` - skip intro on return visits
  - Fallback for slow connections (static image + Enter button)
  - React transition from intro to main app
  - Video compression for fast loading (<5MB target)
  - Accessibility: Skip intro link for screen readers
- **Acceptance Criteria:**
  - Intro loads within 3 seconds on average connection
  - Skip option clearly visible
  - Returning visitors bypass intro automatically
  - Mobile experience smooth (handles autoplay restrictions)
  - Creates genuine "wow" reaction on first visit
  - Transitions smoothly to homepage

### 4.3 Future Features (Phase 2+)

#### F10: Admin Panel
- Content management for translations
- Upload/manage doctor clips
- Gallery management
- Analytics dashboard

#### F11: User Accounts (Optional)
- Save progress through content
- Bookmark favorite clips
- Share functionality

#### F12: Community Features (Optional)
- Comment system
- Testimonials submission
- Before/after photo submissions

---

## 5. Technical Specifications

### 5.1 React Component Structure
```
src/
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Navigation.tsx
│   │   └── LanguageSelector.tsx
│   ├── intro/
│   │   ├── IntroExperience.tsx       # Main intro container
│   │   ├── IntroVideo.tsx            # Video player with fallback
│   │   ├── EnterButton.tsx           # Animated enter button
│   │   └── SkipButton.tsx            # Skip for returning visitors
│   ├── audio/
│   │   ├── AudioPlayer.tsx
│   │   ├── PlaybackControls.tsx
│   │   └── ProgressBar.tsx
│   ├── gallery/
│   │   ├── ExhibitGallery.tsx
│   │   ├── PhotoCard.tsx
│   │   ├── Lightbox.tsx
│   │   └── Pagination.tsx
│   ├── video/
│   │   ├── DoctorClips.tsx
│   │   ├── VideoCard.tsx
│   │   └── VideoModal.tsx
│   ├── ai/
│   │   ├── AIAssistant.tsx          # Main container
│   │   ├── ChatPanel.tsx            # Slide-out panel
│   │   ├── ChatMessage.tsx          # Individual message
│   │   ├── ChatInput.tsx            # Text input + mic button
│   │   ├── VoiceRecorder.tsx        # Mic recording UI
│   │   ├── ActionButton.tsx         # Navigation action buttons
│   │   ├── TypingIndicator.tsx      # "AI is thinking..."
│   │   └── DisclaimerBanner.tsx     # Medical disclaimer
│   ├── content/
│   │   ├── Memorandum.tsx
│   │   ├── Transcript.tsx
│   │   ├── Section.tsx
│   │   └── ToxicDefinition.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Modal.tsx
│       └── Tooltip.tsx
├── pages/
│   ├── HomePage.tsx
│   ├── MemorandumPage.tsx
│   ├── TranscriptPage.tsx
│   ├── ExhibitAPage.tsx
│   ├── ExhibitBPage.tsx
│   ├── ExhibitCPage.tsx
│   └── ExhibitDPage.tsx
├── hooks/
│   ├── useLanguage.ts
│   ├── useAudio.ts
│   ├── useGallery.ts
│   ├── useTranslation.ts
│   ├── useAIChat.ts                  # AI chat state management
│   └── useVoiceRecording.ts          # Mic recording logic
├── context/
│   ├── LanguageContext.tsx
│   ├── AudioContext.tsx
│   └── AIChatContext.tsx             # AI conversation state
├── services/
│   ├── api.ts
│   ├── translations.ts
│   ├── analytics.ts
│   └── aiService.ts                  # AI backend communication
├── styles/
│   └── globals.css
├── types/
│   └── index.ts
└── utils/
    ├── rtl.ts
    └── formatters.ts
```

### 5.2 API Endpoints

#### Main Backend (Node.js/PHP)
```
GET  /api/translations/:lang           - Get all translations for language
GET  /api/exhibits/:code              - Get exhibit images (A, B, C, D)
GET  /api/doctor-clips                - Get all doctor clips
GET  /api/doctor-clips/:id            - Get single clip details
GET  /api/audio/:lang/:content        - Get audio file URL
POST /api/analytics/track             - Track user interactions
```

#### AI Backend (Railway.app - Python FastAPI)
```
POST /api/chat                        - Send text message, get AI response
POST /api/voice                       - Send audio blob, get transcription + AI response
GET  /api/health                      - Health check endpoint
```

### 5.3 Performance Requirements
| Metric | Target |
|--------|--------|
| First Contentful Paint | < 1.5s |
| Largest Contentful Paint | < 2.5s |
| Time to Interactive | < 3.5s |
| Cumulative Layout Shift | < 0.1 |
| Lighthouse Performance | > 90 |
| Lighthouse Accessibility | > 95 |

### 5.4 Image Optimization Strategy
- Convert all images to WebP format
- Generate responsive sizes (400w, 800w, 1200w)
- Implement lazy loading with blur placeholder
- Use CDN with edge caching
- Estimated storage: ~2-3 GB after optimization

---

## 6. Text-to-Speech Implementation

### 6.1 Technology Choice: OpenAI TTS

**Decision:** Use OpenAI TTS API instead of ElevenLabs.

| Aspect | OpenAI TTS | ElevenLabs (Not Using) |
|--------|------------|------------------------|
| **Cost** | $0.015 per 1,000 chars | $5+/month subscription |
| **Multilingual** | Automatic - speaks any language | Need separate voice configs |
| **Integration** | Same vendor as GPT + Whisper | Separate API, separate key |
| **Quality** | Good (tts-1) / Great (tts-1-hd) | Excellent |
| **Voices** | 6 options | Many options |

**Why OpenAI TTS:**
- One vendor for everything (GPT, Whisper, TTS)
- Automatic multilingual (feed Slovak text → speaks Slovak)
- Simpler integration
- Cost-effective for our use case

**Reference Implementation:** PASC Region J website (pascregionj.com) has working OpenAI TTS integration.

### 6.2 Audio Generation Strategy

**Two approaches for different content types:**

| Content Type | Approach | When Generated | Cost |
|--------------|----------|----------------|------|
| **Static** (Memorandum, Transcript) | Pre-generate MP3s, save to CDN | One-time during build | ~$0.73 total |
| **Dynamic** (AI Chat responses) | Real-time API calls | On user request | ~$0.01-0.02 per read |

### 6.3 Static Content - Pre-Generated MP3s

**Content to Generate (One-Time):**

| Content | Est. Characters | Cost | Duration |
|---------|-----------------|------|----------|
| Memorandum (EN) | ~15,000 | $0.23 | ~12-15 min |
| Memorandum (SK) | ~16,000 | $0.24 | ~13-16 min |
| Transcript (EN) | ~8,000 | $0.12 | ~6-8 min |
| Transcript (SK) | ~9,000 | $0.14 | ~7-9 min |
| **TOTAL** | ~48,000 | **$0.73** | ~40 min |

> **Important:** This is a ONE-TIME cost. MP3 files are generated once, saved to CDN, and served as static files forever. No recurring API charges for static content.

**Generation Script (Python):**
```python
from openai import OpenAI

client = OpenAI()

def generate_audio(text, output_file, voice="onyx"):
    """Generate MP3 from text using OpenAI TTS"""
    response = client.audio.speech.create(
        model="tts-1",        # or "tts-1-hd" for higher quality
        voice=voice,          # alloy, echo, fable, onyx, nova, shimmer
        input=text
    )
    response.stream_to_file(output_file)

# Generate all static content
generate_audio(memorandum_en_text, "audio/en/memorandum.mp3", voice="onyx")
generate_audio(memorandum_sk_text, "audio/sk/memorandum.mp3", voice="onyx")
generate_audio(transcript_en_text, "audio/en/transcript.mp3", voice="onyx")
generate_audio(transcript_sk_text, "audio/sk/transcript.mp3", voice="onyx")
```

**Voice Selection:**
- **onyx** - Deep, authoritative male (recommended for this content)
- **nova** - Friendly female
- **alloy** - Neutral
- **echo** - Male
- **fable** - Expressive
- **shimmer** - Female

### 6.4 Audio File Structure
```
/audio/
├── en/
│   ├── memorandum.mp3          # Full memorandum (~12-15 min)
│   ├── memorandum_sections/    # Optional: split by section
│   │   ├── 01_what_this.mp3
│   │   ├── 02_truth_behind.mp3
│   │   └── ...
│   └── transcript.mp3          # Full transcript (~6-8 min)
└── sk/
    ├── memorandum.mp3
    └── transcript.mp3
```

### 6.5 Audio Player Features
```typescript
interface AudioPlayerState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  playbackRate: 0.75 | 1 | 1.25 | 1.5;
  volume: number;
  currentSection?: string;
}
```

### 6.6 AI Chat "Read Aloud" Feature

The AI assistant can read its responses aloud using real-time TTS.

**How It Works:**
1. AI generates text response
2. User clicks "🔊 Read aloud" button
3. Frontend sends text to `/api/speak` endpoint
4. Backend calls OpenAI TTS API
5. MP3 audio streams back to browser
6. Browser plays audio, avatar animates

**Backend Endpoint (Python/FastAPI):**
```python
@app.post("/api/speak")
async def speak(request: SpeakRequest):
    response = client.audio.speech.create(
        model="tts-1",
        voice="nova",  # Friendly voice for chat
        input=request.text
    )
    return StreamingResponse(
        response.iter_bytes(),
        media_type="audio/mpeg"
    )
```

**Cost Estimate for Chat TTS:**
- Average response: ~500-1000 characters
- Cost per read-aloud: $0.0075 - $0.015
- 100 reads/month: ~$1.50
- 1,000 reads/month: ~$15

**Multilingual Automatic:** Feed the API Slovak text → it speaks Slovak. No configuration needed.

---

## 7. Doctor Video Clips Feature

### 7.1 Initial Clip List (Target: 10-15 clips)

| Doctor | Topic | Est. Duration | Source |
|--------|-------|---------------|--------|
| Dr. Robert Lustig | Sugar is poison | 60 sec | YouTube |
| Dr. Robert Lustig | Fructose and liver | 45 sec | YouTube |
| Dr. Mark Hyman | Food is medicine | 60 sec | YouTube |
| Dr. Mark Hyman | Ultra-processed foods | 45 sec | YouTube |
| Dr. Ben Bikman | Insulin resistance | 60 sec | YouTube |
| Dr. Ben Bikman | Why we get fat | 45 sec | YouTube |
| Dr. Thomas Seyfried | Cancer is metabolic | 60 sec | YouTube |
| Dr. Thomas Seyfried | Fasting and cancer | 45 sec | YouTube |
| Casey Means | Healthcare system | 60 sec | YouTube |
| Calley Means | Food industry corruption | 45 sec | YouTube |

### 7.2 Clip Card Component Design
```
┌─────────────────────────────────────┐
│  [Thumbnail Image]        ▶ 0:45    │
├─────────────────────────────────────┤
│  Dr. Robert Lustig                  │
│  "Sugar: The Bitter Truth"          │
│                                     │
│  [🎬 Watch Clip] [📺 Full Video]   │
└─────────────────────────────────────┘
```

### 7.3 Video Hosting Strategy
- **Short clips (30-60s):** Self-hosted on CDN (Cloudflare R2)
- **Full videos:** Link to YouTube
- **Format:** MP4 (H.264), WebM fallback
- **Quality:** 720p sufficient for clips

---

## 8. AI Health Knowledge Assistant Implementation

### 8.1 Overview & Vision

The AI Health Knowledge Assistant transforms the website from a passive content repository into an interactive health education platform. Users can ask questions via text or voice and receive accurate, sourced responses based on teachings from featured doctors and the site's content.

**Core Principle:** The AI doesn't provide generic health advice - it synthesizes and presents the specific teachings of Dr. Lustig, Dr. Hyman, Dr. Bikman, Dr. Seyfried, and Casey/Calley Means, always with proper attribution.

### 8.2 Knowledge Base Architecture

#### 8.2.1 Knowledge Sources

| Source | Content | Est. Size | Update Frequency |
|--------|---------|-----------|------------------|
| **Site Content** | | | |
| Memorandum (EN) | Full testimony, 9 sections | ~15,000 chars | On content change |
| Memorandum (SK) | Slovak translation | ~16,000 chars | On content change |
| Transcript (EN) | Song lyrics, 11 sections | ~8,000 chars | On content change |
| Transcript (SK) | Slovak translation | ~9,000 chars | On content change |
| Exhibit Descriptions | What to eat (C), what to avoid (D) | ~5,000 chars | On content change |
| Site Structure | Pages, navigation, features | ~3,000 chars | On site change |
| **Doctor Teachings** | | | |
| Dr. Robert Lustig | Sugar, fructose, metabolic syndrome, insulin | ~20,000 chars | Periodic |
| Dr. Mark Hyman | Functional medicine, food as medicine, UPF | ~15,000 chars | Periodic |
| Dr. Ben Bikman | Insulin resistance, ketosis, fat metabolism | ~15,000 chars | Periodic |
| Dr. Thomas Seyfried | Cancer as metabolic disease, fasting, ketones | ~15,000 chars | Periodic |
| Casey & Calley Means | Healthcare system, Good Energy, corruption | ~10,000 chars | Periodic |
| **FAQ & Common Questions** | Pre-answered common queries | ~5,000 chars | As needed |

**Total Estimated Knowledge Base: ~130,000+ characters**

#### 8.2.2 Video Content Knowledge

**The AI must know all videos in the system and recommend them by topic.**

```
ai-backend/
└── knowledge/
    └── videos/
        └── video_catalog.md      # All videos with topics, doctors, YouTube links
```

**video_catalog.md structure:**
```markdown
# Video Catalog

## Dr. Robert Lustig

### Sugar: The Bitter Truth (Full Lecture)
- **YouTube URL:** https://youtube.com/watch?v=dBnniua6-oM
- **Duration:** 90 minutes
- **Topics:** sugar, fructose, liver, metabolism, obesity, insulin
- **Key Points:** Fructose metabolized like alcohol, causes fatty liver
- **Our Clip:** lustig_sugar_poison.mp4 (60 sec teaser)

### The Skinny on Obesity
- **YouTube URL:** https://youtube.com/watch?v=...
- **Duration:** 45 minutes
- **Topics:** obesity epidemic, metabolic syndrome, diet industry
- **Key Points:** Why calorie counting fails, hormonal basis of obesity
- **Our Clip:** lustig_obesity.mp4 (45 sec teaser)

## Dr. Ben Bikman

### Why We Get Sick (Interview)
- **YouTube URL:** https://youtube.com/watch?v=...
- **Duration:** 60 minutes
- **Topics:** insulin resistance, metabolic health, ketosis
- **Key Points:** Insulin is the master hormone, drives fat storage
- **Our Clip:** bikman_insulin.mp4 (50 sec teaser)

[... etc for all doctors and videos ...]
```

**AI Behavior with Videos:**
| User Question | AI Response |
|---------------|-------------|
| "Which video is best about sugar?" | Recommends Dr. Lustig's "Sugar: The Bitter Truth" with link |
| "I want to learn about insulin" | Recommends Dr. Bikman's videos with links |
| "Show me something about cancer and diet" | Recommends Dr. Seyfried with links |
| "What does Dr. Hyman say about food?" | Lists Dr. Hyman's videos with topics |

**Action Buttons for Videos:**
```
👍 Watch Clip: Sugar is Poison (60 sec)     → Opens our hosted teaser clip
👍 Full Lecture on YouTube                   → Opens YouTube in new tab or embedded
```

#### 8.2.3 Knowledge File Structure
```
ai-backend/
└── knowledge/
    ├── site/
    │   ├── memorandum_en.md
    │   ├── memorandum_sk.md
    │   ├── transcript_en.md
    │   ├── transcript_sk.md
    │   ├── exhibits.md
    │   ├── site_structure.md
    │   └── faq.md
    ├── doctors/
    │   ├── lustig_sugar.md
    │   ├── lustig_fructose.md
    │   ├── hyman_functional_medicine.md
    │   ├── hyman_food_medicine.md
    │   ├── bikman_insulin.md
    │   ├── bikman_ketosis.md
    │   ├── seyfried_cancer_metabolism.md
    │   ├── seyfried_fasting.md
    │   └── means_healthcare_system.md
    └── videos/
        └── video_catalog.md           # NEW: All videos with metadata
```

#### 8.2.4 Vector Database (ChromaDB)
- All markdown files embedded as vectors at deployment
- Semantic search for relevant context
- Re-index on knowledge base updates

### 8.3 User Interface Specification

> **Reference:** PASC Region J website (pascregionj.com) has working implementation. Match this UI pattern.

#### 8.3.1 Chat Panel Header
```
┌─────────────────────────────────────────┐
│ 🤖 AI Assistant            [🔊] [□] [X] │  ← Title + Speaker toggle + Copy + Close
│ 🌐 Multilingual                         │  ← Subtitle indicating language support
├─────────────────────────────────────────┤
```

**Header Elements:**
- **Title:** "Health Assistant" or "AI Assistant"
- **Subtitle:** "Multilingual" - tells users they can ask in any language
- **Speaker Icon (🔊):** TTS toggle - ON by default, click to mute
- **Copy Icon (□):** Copy conversation
- **Close Icon (X):** Close panel

#### 8.3.2 TTS Behavior (IMPORTANT)
```
DEFAULT STATE: TTS ON (speaks responses automatically)
User can: Click speaker icon to MUTE
Visual: Icon changes when muted (🔊 → 🔇)
Avatar: Pulses/animates while AI is speaking
```

**Why default ON:** Users discover the voice feature immediately. They can mute if they prefer reading.

#### 8.3.3 Chat Panel Layout
```
┌─────────────────────────────────────────┐
│ 🤖 Health Assistant       [🔊] [□] [X]  │
│ 🌐 Multilingual                         │
├─────────────────────────────────────────┤
│                                         │
│  🤖 Welcome! I can answer questions     │  ← AI welcome (avatar pulses while speaking)
│     about health, nutrition, and the    │
│     doctors featured here. Ask me       │
│     anything - in any language!         │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │ 👤 Which doctor talks about     │   │  ← User message (right aligned)
│  │    sugar being poison?          │   │
│  └─────────────────────────────────┘   │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │ 🤖 Dr. Robert Lustig is the     │   │  ← AI response (left aligned)
│  │ leading expert on sugar toxicity│   │     Avatar pulses while TTS reads this
│  │ and fructose metabolism. He     │   │
│  │ explains how sugar damages the  │   │
│  │ liver similarly to alcohol.     │   │
│  │                                 │   │
│  │ 👍 Watch Dr. Lustig: Sugar      │   │  ← Action button (video clip)
│  │ 👍 Full Lecture on YouTube      │   │  ← Action button (external link)
│  │ 👍 View Toxic Foods (Exhibit D) │   │  ← Action button (navigation)
│  └─────────────────────────────────┘   │
│                                         │
│  ⚠️ Educational only. Not medical advice│
├─────────────────────────────────────────┤
│ [Type or ask in any language... ] [🎤]  │  ← Input + mic button
└─────────────────────────────────────────┘
```

#### 8.3.4 Avatar Animation
- Avatar (AI icon) pulses/glows while TTS is speaking
- Provides visual feedback that audio is playing
- Stops animation when speech completes or user mutes

#### 8.3.5 Floating Button
```
Position: Fixed, bottom-right (24px from edges)
Size: 56px diameter (mobile: 48px)
Icon: AI/brain icon or chat bubble
Badge: Optional notification dot for first-time visitors
Z-index: 1000 (above all content)
Animation: Subtle pulse when idle
```

#### 8.3.6 Mobile Considerations
```
Width: 90% of screen width
Height: 75vh (leaves room for keyboard)
Position: Bottom of screen
Keyboard: Panel adjusts when keyboard opens
Voice: Mic button prominent for voice input
```

#### 8.3.7 Voice Input UI (Whisper)
```
States:
─────────────────────────────────────
IDLE:        [🎤] Gray mic icon
             User can click to start recording

RECORDING:   [🔴] Pulsing red icon + waveform animation
             "Listening..." text
             User speaks, click again to stop

PROCESSING:  [⏳] Spinner icon
             "Transcribing..." text
             Whisper API processing audio

COMPLETE:    Text appears in chat as user message
             AI begins responding
─────────────────────────────────────
```

**Voice Input Flow:**
1. User clicks mic button → recording starts
2. User speaks their question in ANY language
3. User clicks mic again (or auto-stop after silence)
4. Audio sent to Whisper API → transcribed
5. Transcribed text sent to GPT → response generated
6. Response displayed AND spoken aloud (if TTS on)

### 8.4 Response Behavior & Formatting

#### 8.4.1 Response Types

| User Intent | AI Behavior | Action Buttons |
|-------------|-------------|----------------|
| **Health Question** | Answer with doctor attribution + disclaimer | [Watch Dr. X explain] [Read Memorandum] |
| **Food Question** | Reference exhibits + principles | [View Exhibit C] [View Exhibit D] |
| **Doctor-Specific** | Focus on that doctor's teachings | [Watch clips] [Full YouTube lecture] |
| **Video Request** | Recommend specific videos by topic | [Watch Clip] [Full Video on YouTube] |
| **Site Navigation** | Offer navigation action | [View Exhibit A] [Go to Transcript] |
| **About Website** | Explain IronRUST story | [Read the Memorandum] |
| **Off-Topic** | Politely redirect to health topics | None |
| **Medical Emergency** | Urge professional help immediately | None |

#### 8.4.2 Video Recommendations (IMPORTANT)

The AI knows ALL videos and can recommend by topic:

**User:** "Which video should I watch to understand sugar?"
**AI Response:**
```
The best video to understand sugar toxicity is Dr. Robert Lustig's 
"Sugar: The Bitter Truth" - a legendary lecture that explains how 
fructose damages your liver similarly to alcohol.

We have a 60-second clip that captures the key point:

👍 Watch Clip: Sugar is Poison (60 sec)
👍 Full Lecture on YouTube (90 min)

Dr. Mark Hyman also has excellent content on sugar:

👍 Watch Clip: Why Sugar is Killing Us

⚠️ Educational content, not medical advice.
```

**User:** "I want to learn about insulin resistance"
**AI Response:**
```
Dr. Ben Bikman is the leading expert on insulin resistance. His book 
"Why We Get Sick" covers this in depth.

Here are the best videos on this topic:

👍 Watch: Dr. Bikman on Insulin (50 sec clip)
👍 Full Interview on YouTube (60 min)

Dr. Robert Lustig also explains the connection between sugar and 
insulin resistance:

👍 Watch: Dr. Lustig on Metabolic Syndrome

⚠️ Educational content, not medical advice.
```

#### 8.4.3 Response Format
```markdown
**Always include:**
- Doctor attribution when citing teachings
- Source reference (video clip, memorandum section, etc.)
- Action buttons when relevant
- Medical disclaimer for health topics

**Example Response:**
"Dr. Ben Bikman explains that insulin resistance occurs when cells 
become less responsive to insulin's signal, often due to chronic 
high insulin levels from refined carbohydrate consumption.

Dr. Lustig adds that fructose specifically contributes to liver 
insulin resistance through a different mechanism than glucose.

[🎬 Watch Dr. Bikman explain this]
[📄 Read more in the Memorandum]

⚠️ This is educational content based on published research, not 
personal medical advice. Consult your healthcare provider."
```

#### 8.4.3 Action Types

| Action | Trigger | Behavior |
|--------|---------|----------|
| `navigate` | "Show me...", "Go to..." | Link to page/section |
| `video` | Doctor topic mentioned | Suggest relevant clip |
| `youtube` | "Full video", "Learn more" | External YouTube link |
| `exhibit` | Food-related question | Link to Exhibit C or D |
| `audio` | "Read to me", "Listen" | Trigger TTS player |
| `memorandum` | Transformation question | Link to specific section |

### 8.5 Technical Architecture

#### 8.5.1 System Architecture
```
┌────────────────────────────────────────────────────────────────┐
│                    USER'S BROWSER                              │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  React Frontend                                          │  │
│  │  ├── AIAssistant Component                               │  │
│  │  ├── useVoiceRecording Hook (MediaRecorder API)          │  │
│  │  └── useAIChat Hook (state management)                   │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTPS
                              ▼
┌────────────────────────────────────────────────────────────────┐
│                 RAILWAY.APP (Python Backend)                   │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  FastAPI Application                                     │  │
│  │                                                          │  │
│  │  Endpoints:                                              │  │
│  │  ├── POST /api/chat     → Text chat                     │  │
│  │  ├── POST /api/voice    → Audio transcription + chat    │  │
│  │  └── GET  /api/health   → Health check                  │  │
│  │                                                          │  │
│  │  Services:                                               │  │
│  │  ├── WhisperService     → OpenAI Whisper API            │  │
│  │  ├── ChatService        → OpenAI GPT-4o-mini            │  │
│  │  └── RAGService         → ChromaDB + LangChain          │  │
│  │                                                          │  │
│  │  Knowledge Base:                                         │  │
│  │  └── ChromaDB (vector embeddings of all .md files)      │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────┘
                              │
                              │ API Calls
                              ▼
┌────────────────────────────────────────────────────────────────┐
│                      OPENAI APIs                               │
│  ├── Whisper API (speech-to-text)                             │
│  ├── GPT-4o-mini (chat completions)                           │
│  └── TTS API (text-to-speech for read-aloud)                  │
└────────────────────────────────────────────────────────────────┘
```

#### 8.5.2 API Specification

**POST /api/chat**
```json
// Request
{
  "message": "What should I avoid eating?",
  "conversation_id": "uuid-123",
  "language": "en",
  "history": [
    {"role": "user", "content": "Hi"},
    {"role": "assistant", "content": "Hello! How can I help?"}
  ]
}

// Response
{
  "response": "Based on the teachings of Dr. Lustig and the evidence in Exhibit D...",
  "actions": [
    {
      "type": "navigate",
      "label": "📋 See Exhibit D",
      "target": "/exhibit-d"
    },
    {
      "type": "video",
      "label": "🎬 Watch Dr. Lustig",
      "clip_id": 5
    }
  ],
  "sources": ["lustig_sugar.md", "exhibits.md"],
  "conversation_id": "uuid-123"
}
```

**POST /api/voice**
```json
// Request (multipart/form-data)
{
  "audio": <blob>,           // WAV or WebM
  "conversation_id": "uuid-123",
  "language": "en"
}

// Response
{
  "transcription": "What should I avoid eating?",
  "response": "Based on the teachings...",
  "actions": [...],
  "conversation_id": "uuid-123"
}
```

**POST /api/speak** (Read Aloud - TTS)
```json
// Request
{
  "text": "Based on the teachings of Dr. Lustig...",
  "voice": "nova"  // optional, defaults to nova
}

// Response
// Returns audio/mpeg stream (MP3)
// Frontend plays using HTML5 Audio element
```

**Implementation:**
```python
@app.post("/api/speak")
async def speak(request: SpeakRequest):
    response = client.audio.speech.create(
        model="tts-1",
        voice=request.voice or "nova",
        input=request.text
    )
    return StreamingResponse(
        response.iter_bytes(),
        media_type="audio/mpeg"
    )
```

#### 8.5.3 Backend Project Structure
```
ai-backend/
├── main.py                      # FastAPI entry point
├── requirements.txt             # Dependencies
├── railway.json                 # Railway deployment config
├── .env.example                 # Environment template
│
├── api/
│   └── routes/
│       ├── chat.py              # /api/chat endpoint
│       ├── voice.py             # /api/voice endpoint
│       ├── speak.py             # /api/speak endpoint (TTS)
│       └── health.py            # /api/health endpoint
│
├── services/
│   ├── chat_service.py          # GPT integration
│   ├── whisper_service.py       # Voice transcription
│   ├── tts_service.py           # Text-to-speech (read aloud)
│   ├── rag_service.py           # ChromaDB + retrieval
│   └── action_service.py        # Generate action buttons
│
├── knowledge/
│   ├── embeddings.py            # ChromaDB setup
│   ├── site/                    # Site content .md files
│   └── doctors/                 # Doctor teachings .md files
│
├── prompts/
│   └── system_prompt.py         # AI personality/instructions
│
└── models/
    ├── request_models.py        # Pydantic request schemas
    └── response_models.py       # Pydantic response schemas
```

#### 8.5.4 System Prompt (AI Personality)
```
You are the Health Knowledge Assistant for TheCureTheyHid.com. You help 
visitors understand health, nutrition, and metabolic science based on the 
teachings of leading experts.

PERSONALITY:
- Informative and evidence-based
- Passionate about truth in health
- Direct but not preachy
- Always attributes information to specific doctors

KNOWLEDGE SOURCES:
- Dr. Robert Lustig: Sugar, fructose, metabolic syndrome
- Dr. Mark Hyman: Functional medicine, food as medicine
- Dr. Ben Bikman: Insulin, ketosis, fat metabolism
- Dr. Thomas Seyfried: Cancer as metabolic disease, fasting
- Casey & Calley Means: Healthcare system corruption

RULES:
1. Always cite which doctor/source the information comes from
2. Never provide personalized medical advice
3. Always include disclaimer for health topics
4. Suggest relevant video clips when available
5. Offer navigation actions to site content
6. For off-topic questions, politely redirect
7. For medical emergencies, urge professional help immediately

RESPONSE FORMAT:
- Keep responses concise but complete (2-4 paragraphs max)
- Use bullet points for lists
- End health responses with disclaimer
- Include action buttons when relevant

LANGUAGE:
- Respond in the same language the user asks in
- For English: casual but professional
- For Slovak: use proper Slovak medical terminology
```

### 8.6 Multilingual Support

> **Key Discovery:** GPT and OpenAI TTS handle multilingual automatically. No special configuration needed - the AI responds in whatever language the user asks in, and TTS speaks in whatever language the text is.

**Important Distinction:**
| Component | Languages Supported |
|-----------|---------------------|
| **Website UI** (menus, buttons, content) | 30+ languages (JSON translation files) |
| **AI Chatbot** (GPT + Whisper + TTS) | Virtually unlimited (50-100+ languages) |

The AI can understand, respond, AND speak in languages beyond the 30+ website translations. User could ask "translate the memorandum to Swahili" and it would work.

#### 8.6.1 How It Works (Automatic)
- User asks question in virtually ANY language (GPT/Whisper/TTS support 50-100+ languages)
- GPT understands and responds in the SAME language
- TTS reads the response aloud in that language
- **Knowledge base can be English-only** - AI translates on the fly

#### 8.6.2 UI Indicator
Users won't know it's multilingual unless told. Add indicator:
```
Chat Panel Header:
🧠 Health Assistant
🌐 Ask in any language

Or in welcome message:
"Got questions? Ask me anything - in any language! 🌍"
```

#### 8.6.3 Language-Specific Knowledge (Optional Enhancement)
| Language | Knowledge Files | Status |
|----------|-----------------|--------|
| English (en) | Full knowledge base | Phase 1 |
| Slovak (sk) | Optional: site content for accuracy | Phase 1 |
| Other languages | English knowledge, auto-translated responses | Automatic |

### 8.7 Integration Points

#### 8.7.1 Doctor Clips Integration
When AI mentions a doctor's teaching:
1. Query doctor_clips database for matching topic
2. If clip exists, add action button: `[🎬 Watch Dr. X explain this]`
3. Click opens video modal with clip
4. Include "Full Video" link to YouTube

#### 8.7.2 Exhibit Integration
For food-related questions:
- Reference Exhibit C (what to eat) or Exhibit D (what to avoid)
- Add navigation action: `[📋 See the Evidence]`
- Deep link to specific category if applicable

#### 8.7.3 Audio Player Integration
- User can say "Read the memorandum to me"
- AI triggers the TTS audio player
- Seamless handoff between AI chat and audio playback

### 8.8 Security & Rate Limiting

#### 8.8.1 Security Measures
| Measure | Implementation |
|---------|----------------|
| CORS | Restrict to thecuretheyhid.com only |
| HTTPS | Required for all API calls |
| Input Sanitization | Strip HTML, limit message length (1000 chars) |
| Prompt Injection | System prompt hardcoded, user input clearly delimited |
| API Keys | Stored in Railway environment variables |
| Rate Limiting | 100 requests/minute per session |

#### 8.8.2 Rate Limiting Strategy
```python
# Per-session limits
MAX_REQUESTS_PER_MINUTE = 100
MAX_REQUESTS_PER_HOUR = 500
MAX_VOICE_REQUESTS_PER_HOUR = 50  # Voice costs more

# Global limits (prevent runaway costs)
DAILY_COST_CAP = $10
ALERT_THRESHOLD = $5
```

#### 8.8.3 Error Handling
| Error | User Message | Action |
|-------|--------------|--------|
| Rate limited | "Slow down! Try again in a minute." | Show countdown |
| API timeout | "Taking longer than expected. Try again?" | Retry button |
| Whisper failed | "Couldn't hear that clearly. Try again or type instead." | Switch to text |
| GPT error | "Having trouble thinking. Please try again." | Retry button |
| Network error | "Can't connect. Check your internet." | Retry button |

### 8.9 Legal & Compliance

#### 8.9.1 Medical Disclaimer
**Required on every health-related response:**
```
⚠️ This is educational content based on published research and expert 
opinions, not personal medical advice. Always consult your healthcare 
provider before making changes to your diet or health regimen.
```

#### 8.9.2 Attribution Requirements
- Always cite which doctor/researcher said what
- Link to source when possible (video, book, study)
- Never present opinions as universal facts

#### 8.9.3 Data Privacy
- No personal health information stored
- Conversation history is session-only (cleared on close)
- No user tracking beyond basic analytics
- GDPR compliant (no EU personal data retention)

### 8.10 Analytics & Feedback

#### 8.10.1 Metrics to Track
| Metric | Purpose |
|--------|---------|
| Questions asked (count) | Usage volume |
| Most common topics | Content gaps, popular interests |
| Voice vs text ratio | Feature adoption |
| Response satisfaction | Quality feedback |
| Session duration | Engagement depth |
| Drop-off points | UX issues |

#### 8.10.2 Feedback Collection
```
After each response:
[👍 Helpful] [👎 Not helpful]

If thumbs down:
"What went wrong?"
- Incorrect information
- Didn't answer my question
- Too long/short
- Other (text field)
```

### 8.11 Maintenance & Updates

#### 8.11.1 Knowledge Base Updates
| Task | Frequency | Process |
|------|-----------|---------|
| Add new doctor content | As available | Add .md file → redeploy → re-index |
| Update site content | On site changes | Update .md → redeploy |
| Add new video clips | Weekly/monthly | Add to DB → update AI knowledge |
| Review FAQ | Monthly | Analyze common questions → add to FAQ.md |

#### 8.11.2 Monitoring
- Railway.app dashboard for uptime/errors
- OpenAI usage dashboard for costs
- Custom logging for question patterns
- Weekly review of thumbs down feedback

### 8.12 Cost Estimates

| Service | Usage Estimate | Monthly Cost |
|---------|----------------|--------------|
| OpenAI GPT-4o-mini | ~5,000 conversations | $2-5 |
| OpenAI Whisper | ~500 minutes voice input | $3 |
| OpenAI TTS | ~1,000 read-aloud requests | $10-15 |
| Railway.app | Hobby plan | $5 |
| ChromaDB | Self-hosted on Railway | $0 |
| **Total** | | **$20-28/month** |

**Cost Controls:**
- Daily spending cap: $15
- Alert at $10/day
- TTS read-aloud is optional (user clicks to activate)
- Fallback to text-only if budget exceeded

**Reference Implementation:** PASC Region J website (pascregionj.com) has working implementation of all these features - use as reference when building.

### 8.13 Implementation Phases

#### Phase 1: Core Text Chat (Week 1-2)
- [ ] Set up FastAPI on Railway.app
- [ ] Create ChromaDB with site content
- [ ] Implement /api/chat endpoint
- [ ] Build React chat panel component
- [ ] Basic conversation flow working

#### Phase 2: Voice Input (Week 3)
- [ ] Implement /api/voice endpoint
- [ ] Integrate Whisper API
- [ ] Build VoiceRecorder component
- [ ] Handle mic permissions gracefully
- [ ] Test on mobile devices

#### Phase 3: Knowledge Expansion (Week 4)
- [ ] Add doctor teaching markdown files
- [ ] Implement action buttons (navigate, video, etc.)
- [ ] Integration with Doctor Clips feature
- [ ] Add Slovak language support

#### Phase 4: Polish & Launch (Week 5)
- [ ] Error handling improvements
- [ ] Rate limiting implementation
- [ ] Analytics integration
- [ ] Feedback collection
- [ ] Mobile optimization
- [ ] Performance tuning

---

## 9. Design Guidelines

### 9.1 Color Palette
```css
:root {
  /* Primary */
  --orange-primary: #e67e22;
  --orange-dark: #d35400;
  --orange-light: #f39c12;
  
  /* Background */
  --bg-dark: #1a1a2e;
  --bg-card: rgba(0, 0, 0, 0.7);
  --bg-overlay: rgba(0, 0, 0, 0.4);
  
  /* Text */
  --text-primary: #ffffff;
  --text-secondary: rgba(255, 255, 255, 0.9);
  --text-muted: rgba(255, 255, 255, 0.6);
  
  /* Accent */
  --red-toxic: #e74c3c;
  --green-healthy: #27ae60;
  --blue-info: #3498db;
}
```

### 9.2 Typography
- **Headings:** Inter or Montserrat (bold, uppercase for major headings)
- **Body:** Inter or Source Sans Pro
- **Code/Technical:** JetBrains Mono

### 9.3 Component Styling Principles
- Glass-morphism effects (backdrop-filter: blur)
- Subtle gradients and shadows
- Consistent border-radius (8px, 15px, 25px)
- Smooth transitions (0.3s ease)
- Orange accent highlights
- Dark, moody aesthetic matching health rebellion theme

### 9.4 SEO & Metadata
- Add dynamic `<meta>` tags per page for title, description, Open Graph, and language
- Ensure proper `<html lang="">` attribute updates on language switch
- Structured data (JSON-LD) for articles and organization

### 9.5 Accessibility (WCAG 2.1 AA)
- Audio player fully keyboard-accessible (Tab, Enter, Space, Arrow keys)
- AI chat panel keyboard-accessible (Tab navigation, Enter to send, Escape to close)
- Skip links for intro experience and main content
- Focus indicators visible on all interactive elements
- Screen reader announcements for dynamic content (chat responses, audio state)
- Color contrast ratio ≥ 4.5:1 for text
- Alt text for all images (exhibits use descriptive filenames as fallback)

---

## 10. Migration Plan

### 10.1 Phase 1: Foundation (Week 1-2)
- [ ] Initialize GitHub repo and Vercel/Netlify CI pipeline for auto-deploys
- [ ] Set up React project with TypeScript
- [ ] Configure Tailwind CSS
- [ ] Set up database (MySQL) - *or defer to Phase 2+ if using static JSON initially*
- [ ] Migrate JSON translations to database - *or keep as static JSON for MVP*
- [ ] Create basic component library
- [ ] Implement language system

> **Version Control:** All changes tracked via GitHub; `main` = production, `dev` = staging. Feature branches merged to `dev` first, then promoted to `main` for release.

### 10.2 Phase 2: Core Pages (Week 3-4)
- [ ] Build Homepage
- [ ] Build Memorandum page with audio player
- [ ] Build Transcript page with audio player
- [ ] Implement navigation and routing
- [ ] Add RTL support

### 10.3 Phase 3: Galleries (Week 5-6)
- [ ] Build ExhibitGallery component
- [ ] Optimize and migrate all images
- [ ] Implement lazy loading
- [ ] Build lightbox modal
- [ ] Add pagination

### 10.4 Phase 4: Audio & Video (Week 7-8)
- [ ] Generate MP3 files (EN, SK) with OpenAI TTS API
- [ ] Build audio player component
- [ ] Create doctor clips section
- [ ] Record/edit initial video clips
- [ ] Implement video player

### 10.5 Phase 5: AI Health Assistant (Week 9-11)
- [ ] Set up Python FastAPI on Railway.app
- [ ] Create knowledge base markdown files
- [ ] Configure ChromaDB with vector embeddings
- [ ] Implement /api/chat and /api/voice endpoints
- [ ] Build React chat panel component
- [ ] Integrate Whisper for voice input
- [ ] Connect with Doctor Clips feature
- [ ] Add rate limiting and error handling
- [ ] Test multilingual support (EN, SK)

> **Dependency Note:** AI deployment begins after all core content markdowns (Memorandum, Transcript, Doctor teachings) and translations are finalized.

### 10.6 Phase 6: Cinematic Intro Experience (Week 12-13)
- [ ] Generate Sora/AI video content (multiple concepts)
- [ ] Select best video output for intro
- [ ] Build IntroExperience React component
- [ ] Implement video preloading and fallbacks
- [ ] Add Enter button with animations
- [ ] Implement skip functionality (localStorage)
- [ ] Add audio (heartbeat, ambient, or voice)
- [ ] Handle mobile autoplay restrictions
- [ ] Test transitions to main app
- [ ] Optimize video file size (<5MB)

### 10.7 Phase 7: Polish & Launch (Week 14-16)
- [ ] Performance optimization
- [ ] SEO implementation
- [ ] Analytics integration
- [ ] Testing across devices/browsers
- [ ] AI assistant refinement based on testing
- [ ] Intro experience fine-tuning
- [ ] Domain migration
- [ ] Launch!

---

## 11. Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Image hosting costs | Medium | Medium | Use Cloudflare R2 (low cost), optimize aggressively |
| OpenAI TTS costs | Low | Low | Pre-generate static content (~$0.73 once), budget chat TTS |
| Content migration errors | Medium | High | Automated testing, manual QA for all languages |
| Performance issues (1300+ images) | Medium | High | Aggressive lazy loading, CDN, image optimization |
| YouTube clip availability | Low | Medium | Self-host critical clips, maintain YouTube links |
| RTL layout bugs | Medium | Medium | Thorough testing, use established RTL libraries |
| AI API cost spikes | Medium | Medium | Daily spending caps, rate limiting, alerts at threshold |
| OpenAI service outages | Low | Medium | Graceful fallback UI, retry logic, error messages |
| AI providing incorrect info | Medium | High | Strong system prompt, source attribution, disclaimers |
| Voice input mobile issues | Medium | Low | Fallback to text input, clear error messaging |
| Knowledge base maintenance | Low | Low | Structured markdown files, simple update process |
| Sora video quality unpredictable | High | Medium | Multiple concept options, fallback to static image |
| Intro video file size too large | Medium | Medium | Aggressive compression, progressive loading, fallback |
| Mobile autoplay restrictions | High | Low | Muted autoplay, tap-to-unmute, graceful fallback |

---

## 12. Success Criteria

### 12.1 Technical Success
- [ ] All 30+ languages functional
- [ ] Audio playback works on all major browsers
- [ ] Page load time < 3 seconds
- [ ] Mobile experience is smooth
- [ ] All 1,358 images load correctly
- [ ] AI assistant responds within 5 seconds
- [ ] Voice input works on desktop and mobile
- [ ] Intro video loads within 3 seconds
- [ ] Skip/returning visitor detection works

### 12.2 User Success
- [ ] Clear navigation to all content
- [ ] Audio makes content accessible to non-readers
- [ ] Doctor clips increase engagement
- [ ] Family members (especially father) can easily listen to content
- [ ] Users can get health questions answered accurately
- [ ] AI provides helpful, sourced responses
- [ ] Intro creates "wow" first impression
- [ ] Returning visitors appreciate skip functionality

### 12.3 Business Success
- [ ] Increased time-on-site
- [ ] Lower bounce rate
- [ ] Social sharing of doctor clips
- [ ] Positive feedback on modern design
- [ ] AI assistant adoption (% of visitors who use it)
- [ ] High satisfaction rating on AI responses (thumbs up/down)
- [ ] Intro completion rate (% who click Enter vs abandon)

---

## 13. Appendix

### A. Current File Inventory
```
Current HTML Files:
- index.html
- the-cure-memorandum.html
- deposition-transcript.html
- exhibit_a.html
- exhibit_b.html
- exhibit_c.html
- exhibit_d.html

Current JS Files:
- language_system.js
- exhibit_a_images.js (45 images)
- exhibit_b_images.js (32 images)
- exhibit_c_images.js (958 images)
- exhibit_d_images.js (323 images)
- text-to-speech.js

Current Language Files:
- 30+ JSON files (en.json, sk.json, de.json, etc.)

Image Directories:
- /exhibit_a/ (~45 photos)
- /exhibit_b/ (~32 photos)
- /exhibit_c/ (~958 photos)
- /exhibit_d/ (~323 photos)
- /shared/ (backgrounds, logo)
- /flags/ (30+ flag icons)

**Total Exhibit Images: 1,358** (45 + 32 + 958 + 323)
```

### B. Memorandum Section Keys
1. whatThis
2. truthBehind
3. howItBegan
4. transformation
5. foodLies
6. rage
7. whyDeposition
8. whatsNext
9. closing

### C. Transcript Section Keys
1. doctorsCut
2. primaryEvidence
3. declaration
4. cancerTestimony
5. politicalChallenge
6. finalDeclaration
7. closingStatement
8. extendedEvidence
9. systemicCorruption
10. callToAwakening
11. finalEvidence

### D. Environment Variables (.env.example)

**Frontend (React - Vercel/Netlify):**
```env
VITE_API_URL=https://your-backend-url.com
VITE_AI_API_URL=https://your-app.up.railway.app
VITE_GA_TRACKING_ID=G-XXXXXXXXXX
```

**Main Backend (Node/PHP - if applicable):**
```env
DB_HOST=localhost
DB_USER=your_db_user
DB_PASS=your_db_password
DB_NAME=thecuretheyhid
```

**AI Backend (Python - Railway.app):**
```env
OPENAI_API_KEY=sk-...
ALLOWED_ORIGINS=https://thecuretheyhid.com,http://localhost:5173
CHROMA_PERSIST_DIR=/app/chroma_db
LOG_LEVEL=INFO
```

### E. Deployment Pipeline

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        DEPLOYMENT PIPELINE                              │
└─────────────────────────────────────────────────────────────────────────┘

  Developer                GitHub                    Production
  ─────────               ────────                  ────────────
      │                       │                          │
      │  git push             │                          │
      ├──────────────────────►│                          │
      │                       │                          │
      │               ┌───────┴───────┐                  │
      │               │               │                  │
      │               ▼               ▼                  │
      │         ┌─────────┐    ┌───────────┐            │
      │         │  `dev`  │    │  `main`   │            │
      │         │ branch  │    │  branch   │            │
      │         └────┬────┘    └─────┬─────┘            │
      │              │               │                  │
      │              │               │  auto-deploy     │
      │              │               ├─────────────────►│
      │              │               │                  │
      │              ▼               ▼                  ▼
      │    ┌─────────────────────────────────────────────────┐
      │    │              VERCEL / NETLIFY                   │
      │    │  • Preview deploys for PRs                      │
      │    │  • Auto-deploy `main` to production             │
      │    │  • Edge functions for API routes                │
      │    └─────────────────────────────────────────────────┘
      │                                                      
      │    ┌─────────────────────────────────────────────────┐
      │    │              RAILWAY.APP                        │
      │    │  • AI Backend (Python FastAPI)                  │
      │    │  • Auto-deploy from GitHub `main`               │
      │    │  • Environment variables configured             │
      │    └─────────────────────────────────────────────────┘
```

**CI/CD Preference:** Use Vercel/Netlify's built-in auto-deploy (no GitHub Actions needed for frontend). Railway auto-deploys AI backend from `main` branch. GitHub Actions reserved for optional tasks like running tests or linting on PR.

---

**Document Prepared By:** Rastislav Toscak  
**Website:** TheCureTheyHid.com  
**Status:** Ready for Implementation  

---

*"This ain't a song, it's a goddamn deposition"* 🔥

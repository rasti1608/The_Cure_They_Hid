# Business Requirements Document (BRD)
## TheCureTheyHid.com - Modern React Rebuild

**Version:** 3.0
**Date:** January 2026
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

> **What Changed in v3.0:** This section has been completely rewritten to reflect the true vision. The AI is not a "video recommendation engine" - it's a **comprehensive health knowledge system** that ANSWERS questions using synthesized wisdom from 6 world-class doctors, then provides source links for deeper learning.

---

### 8.1 Overview & Vision

#### 8.1.1 Core Vision

The AI Health Knowledge Assistant transforms the website from a passive content repository into an **interactive health knowledge system**. Users ask questions in any language, via text or voice, and receive:

1. **Comprehensive answers** synthesized from multiple doctors' teachings
2. **TTS audio** - users can LISTEN instead of read
3. **Source links** at the bottom for deeper exploration (videos with timestamps, book chapters)

**What We're NOT Building:**
- ❌ A video recommendation engine
- ❌ "Watch this video to learn about X"
- ❌ Pre-cut video clips library

**What We ARE Building:**
- ✅ A health knowledge brain with 6 doctors' wisdom
- ✅ AI that ANSWERS questions comprehensively
- ✅ Multilingual responses from English knowledge
- ✅ Timestamped deep-links for "learn more"

#### 8.1.2 User Experience Flow

```
USER: "What is insulin resistance?" (text or voice, any language)
              │
              ▼
AI SEARCHES UNIFIED KNOWLEDGE BASE
├── 50+ video transcripts (full, with timestamps)
├── 6 books (~100 book chapters)
└── Site content
              │
              ▼
AI GENERATES COMPREHENSIVE ANSWER
├── Synthesizes from MULTIPLE doctors
├── In USER'S language (even if sources are English)
├── Natural prose (speakable by TTS)
├── 1-5 paragraphs based on complexity
              │
              ▼
USER RECEIVES ANSWER
┌─────────────────────────────────────────────────┐
│ 🔊 [Listen]                                      │
│                                                  │
│ "Insulin resistance happens when your cells      │
│ stop responding to insulin properly. Think of    │
│ insulin as a key that unlocks your cells to      │
│ let glucose in. When you constantly flood your   │
│ body with insulin - from eating too many carbs,  │
│ too often - the locks wear out.                  │
│                                                  │
│ Dr. Lustig adds that fructose causes insulin     │
│ resistance directly in the liver, which is why   │
│ sugar is uniquely harmful. Dr. Hyman connects    │
│ this to inflammation - inflamed cells resist     │
│ insulin even more, creating a vicious cycle.     │
│                                                  │
│ The good news? It's reversible within weeks      │
│ of dietary changes."                             │
│                                                  │
├──────────────────────────────────────────────────┤
│ 📚 SOURCES                                       │
│                                                  │
│ 🎬 Dr. Bikman explains the mechanism [@ 15:42]   │
│ 🎬 Dr. Lustig on fructose & liver [@ 23:15]      │
│ 📖 "Why We Get Sick" - Chapter 3                 │
│ 📖 "Metabolical" - Chapter 7                     │
│                                                  │
│ ⚠️ Educational content, not medical advice.     │
└─────────────────────────────────────────────────┘
```

#### 8.1.3 Key Principles

| Principle | Implementation |
|-----------|----------------|
| **Answer first, sources second** | AI gives complete answer, then lists sources at bottom |
| **Unified knowledge** | All doctors' content searched together, not siloed |
| **Synthesize, don't name-drop** | Best explanations win, regardless of source |
| **Speakable prose** | Answers written for TTS, no awkward formatting |
| **Timestamps, not clips** | Link to full YouTube videos at exact moments |
| **Multilingual magic** | English knowledge → Any language response |

---

### 8.2 Knowledge Base Architecture

#### 8.2.1 Knowledge Base Scope

| Content Type | Source | Files | Size |
|--------------|--------|-------|------|
| **Video Transcripts** | YouTube videos | ~50 MDs | ~3MB |
| **Book Chapters** | Book chapters | ~100 MDs | ~5MB |
| **Site Content** | Your content | ~10 MDs | ~100KB |
| **TOTAL** | | **~160 MDs** | **~8MB** |

#### 8.2.2 Folder Structure

```
/knowledge/
├── videos/
│   ├── MH_01_These_6_Foods_Are_Slowly_Poisoning.md
│   ├── MH_02_90_Percent_of_Aging_Is_In_Your_Control.md
│   ├── ... (MH_03 through MH_12)
│   │
│   ├── RL_01_BITTER_TRUTH_About_Sugar.md
│   ├── ... (RL_02 through RL_15)
│   │
│   ├── BB_01_The_Insulin_Glucose_Doctor.md
│   ├── ... (BB_02 through BB_10)
│   │
│   ├── TS_01_Cancer_As_Metabolic_Disease.md
│   ├── ... (Thomas Seyfried videos)
│   │
│   ├── CMf_01_This_Is_Decreasing_Our_Lifespan.md
│   └── CMm_01_Ex_Lobbyist_Reveals.md
│
├── books/
│   ├── RL_Book_Metabolical_Ch01_Introduction.md
│   ├── RL_Book_Metabolical_Ch02_The_Problem.md
│   ├── ... (all Lustig chapters)
│   │
│   ├── BB_Book_WhyWeGetSick_Ch01_Insulin.md
│   ├── ... (all Bikman chapters)
│   │
│   ├── MH_Book_YoungForever_Ch01_Longevity.md
│   ├── MH_Book_FoodFix_Ch01_Introduction.md
│   ├── ... (all Hyman chapters)
│   │
│   ├── TS_Book_CancerMetabolic_Ch01_Origins.md
│   ├── ... (all Seyfried chapters)
│   │
│   └── CM_Book_GoodEnergy_Ch01_Metabolism.md
│       ... (all Means chapters)
│
└── site/
    ├── memorandum_en.md
    ├── transcript_en.md
    ├── exhibits.md
    ├── faq.md
    └── about_ironrust.md
```

#### 8.2.3 Doctor Knowledge Coverage

| Doctor | Prefix | Videos | Book | Key Topics |
|--------|--------|--------|------|------------|
| Dr. Mark Hyman | MH_ | 12 | Young Forever, Food Fix | Functional medicine, food as medicine |
| Dr. Robert Lustig | RL_ | 15 | Metabolical | Sugar toxicity, fructose, metabolic syndrome |
| Dr. Ben Bikman | BB_ | 10 | Why We Get Sick | Insulin resistance, metabolic health |
| Dr. Thomas Seyfried | TS_ | 5-10 | Cancer as Metabolic Disease | Cancer, ketosis, fasting |
| Casey Means | CMf_ | 3-5 | Good Energy | Metabolism, mitochondria |
| Calley Means | CMm_ | 3-5 | (same book) | Food industry, policy |

#### 8.2.4 Video Transcript Format

Every video transcript includes:

```markdown
# VIDEO TITLE

## Metadata
- **Doctor:** Dr. Ben Bikman
- **Source:** Channel/Podcast Name
- **YouTube:** https://youtu.be/VIDEO_ID
- **Duration:** 45:32
- **Topics:** insulin, resistance, metabolic health, diabetes

## Key Takeaways
1. Insulin is the master hormone...
2. Chronic high insulin drives fat storage...

## Transcript

### [0:00] Introduction
Full transcript text here...

### [5:32] The Mechanism
More transcript text...

### [15:42] How to Fix It
More transcript text...
```

**Why This Format:**
- **YouTube URL** → AI can construct timestamp links
- **Topics** → RAG search relevance
- **[MM:SS]** → Deep link generation: `youtube.com/watch?v=VIDEO_ID&t=SECONDS`

---

### 8.3 How the AI Uses Knowledge

#### 8.3.1 Search Flow (RAG)

```
USER QUESTION
      │
      ▼
EMBED QUESTION (OpenAI Embeddings)
      │
      ▼
SEARCH CHROMADB (Similarity Search)
      │
      ├── Returns top 5-10 relevant chunks
      ├── From ANY source (videos, books, site)
      ├── Ranked by relevance, not by doctor
      │
      ▼
FEED TO GPT-4o-mini
      │
      ├── System prompt: "Synthesize comprehensive answer"
      ├── Context: Relevant chunks with source info
      ├── User question
      │
      ▼
GENERATE RESPONSE
      │
      ├── Natural prose (TTS-friendly)
      ├── In user's language
      ├── Sources listed at bottom
      │
      ▼
RETURN TO USER
```

#### 8.3.2 Response Format Rules

**System Prompt Guidelines:**

```
You are a health knowledge assistant for TheCureTheyHid.com.

RESPONSE FORMAT:
1. Give a COMPREHENSIVE ANSWER in natural, conversational prose
   - Synthesize from multiple sources when relevant
   - Don't necessarily name every doctor - focus on clarity
   - Write so it sounds natural when read aloud by TTS
   - 1-5 paragraphs depending on question complexity

2. Add SOURCES section at the end:
   - 🎬 Video timestamps: "Dr. X on topic [@ MM:SS]"
   - 📖 Book chapters: "Book Title - Chapter N"
   - Keep answer and sources visually separated

3. Always end with:
   ⚠️ Educational content, not medical advice.

LANGUAGE:
- Respond in the same language the user asked in
- Even if all sources are English, answer in user's language

DO NOT:
- Say "watch this video to learn about X" as the main answer
- List videos without answering the question first
- Put links/citations in the middle of sentences
```

#### 8.3.3 Example Interactions

**Example 1: Science Question**

```
User: "Why can't I stop eating sugar?"

AI Response:

🔊 [Listen]

"Sugar triggers the same addiction pathways as drugs. When you
eat sugar, your brain releases dopamine - the 'reward' chemical.
Over time, you need more sugar to get the same feeling, just
like any addiction.

But there's more: sugar also causes blood sugar spikes followed
by crashes. That crash triggers intense cravings for more sugar
to bring your blood sugar back up. It's a biochemical trap, not
a willpower problem.

Fructose is especially problematic because it doesn't trigger
satiety hormones - your brain never gets the 'full' signal. You
can eat unlimited amounts and still feel hungry.

The solution isn't moderation - it's elimination, at least for
10-14 days. Once you break the cycle, cravings dramatically
reduce and your taste buds reset."

───────────────────────────────────

📚 SOURCES

🎬 The addiction mechanism explained [@ 22:17]
   youtube.com/watch?v=abc123&t=1337
🎬 Blood sugar crash cycle [@ 15:30]
   youtube.com/watch?v=def456&t=930
📖 "Metabolical" - Chapter 4: The Sugar Story

⚠️ Educational content, not medical advice.
```

**Example 2: Practical Question**

```
User (in Slovak): "Čo by som mal jesť každý deň?"

AI Response:

🔊 [Počúvať]

"Základ zdravého stravovania je jednoduchý: skutočné jedlo,
nie spracované produkty. Prioritou by mali byť:

Bielkoviny pri každom jedle - vajcia, ryby, mäso, strukoviny.
Bielkoviny stabilizujú hladinu cukru v krvi a udržujú sýtosť.

Zdravé tuky - avokádo, olivový olej, orechy. Tuk neznamená
tučnenie - naopak, správne tuky podporujú metabolizmus.

Zelenina - najmä listová a farebná. Vláknina kŕmi zdravé
baktérie v črevách a spomaľuje vstrebávanie cukrov.

Čomu sa vyhnúť: rafinované cukry, biela múka, spracované
jedlá, semenné oleje. Tieto potraviny spúšťajú zápalové
procesy a inzulínovú rezistenciu."

───────────────────────────────────

📚 ZDROJE

🎬 Čo jesť a čomu sa vyhnúť [@ 31:00]
🎬 Zdravé tuky vysvetlené [@ 18:45]
📖 "Food Fix" - Kapitola 8

⚠️ Vzdelávací obsah, nie lekárska rada.
```

**Example 3: Site Navigation Question**

```
User: "Show me the toxic food photos"

AI Response:

"Exhibit D contains photos of foods to avoid completely -
ultra-processed products, added sugars, and metabolic poisons.
These are the foods that were removed during the health
transformation documented on this site.

I'll take you there now."

[🔗 Go to Exhibit D - Toxic Foods]

⚠️ Educational content, not medical advice.
```

---

### 8.4 Response Modes

#### 8.4.1 Brief vs Detailed (Optional Feature)

Users can toggle between response depths:

| Mode | Description | Use Case |
|------|-------------|----------|
| **Brief** | 2-3 sentences, one source | Quick fact check |
| **Detailed** | Full explanation, multiple sources | Deep learning |

**Implementation:** UI toggle or user preference setting that modifies system prompt.

#### 8.4.2 TTS Integration

Every AI response can be read aloud:

- **🔊 [Listen]** button at top of response
- TTS speaks the ANSWER portion (not the sources section)
- Supports all languages automatically
- User can listen while driving, cooking, exercising

---

### 8.5 Technical Architecture

#### 8.5.1 Stack

| Component | Technology | Purpose |
|-----------|------------|---------|
| Vector DB | ChromaDB | Store/search embedded knowledge |
| Embeddings | OpenAI text-embedding-3-small | Convert text to vectors |
| LLM | OpenAI GPT-4o-mini | Generate responses |
| Voice Input | OpenAI Whisper | Speech to text |
| Voice Output | OpenAI TTS | Text to speech |
| Backend | Python FastAPI | API endpoints |
| Hosting | Railway.app | AI backend hosting |

#### 8.5.2 API Endpoints

```
POST /api/chat
- Input: { message: string, language: string }
- Output: { response: string, sources: Source[] }

POST /api/voice
- Input: Audio file (webm/mp3)
- Output: { transcription: string }

POST /api/speak
- Input: { text: string }
- Output: Audio stream (mp3)
```

#### 8.5.3 Cost Estimates

| Service | Usage | Monthly Cost |
|---------|-------|--------------|
| GPT-4o-mini | ~1000 questions | ~$5-10 |
| Embeddings | One-time + updates | ~$1 |
| Whisper | ~100 voice inputs | ~$1 |
| TTS | ~500 read-alouds | ~$10 |
| Railway | Hosting | ~$5 |
| **TOTAL** | | **~$22-27/month** |

---

### 8.6 Video Timestamp Links

#### 8.6.1 How It Works

**NOT This:**
- Pre-cut video clips (60 seconds each)
- Hosted on our CDN
- Limited selection

**YES This:**
- Full YouTube videos
- Timestamp deep links
- AI finds exact relevant moment

**Link Format:**
```
https://youtube.com/watch?v=VIDEO_ID&t=SECONDS

Example:
🎬 Dr. Lustig on fructose [@ 22:17]
https://youtube.com/watch?v=dBnniua6-oM&t=1337
```

**User clicks → YouTube opens → Video starts at 22:17**

User can:
- Watch 30 seconds and return
- Watch 10 minutes
- Rewind to beginning if hooked
- Their choice

#### 8.6.2 Why Timestamps Beat Clips

| Pre-cut Clips | Timestamp Links |
|---------------|-----------------|
| We host video (cost, bandwidth) | YouTube hosts (free) |
| Fixed 60-second chunks | Exact relevant moment |
| Limited selection | Entire video library |
| Copyright concerns | Just linking (safe) |
| Must update when new videos | Add MD, auto-works |

---

### 8.7 Multilingual Magic

#### 8.7.1 How It Works

```
KNOWLEDGE BASE: All in English
       │
       ▼
USER ASKS: In Slovak
       │
       ▼
RAG SEARCHES: English content
       │
       ▼
GPT RESPONDS: In Slovak
       │
       ▼
TTS READS: Slovak audio
```

**No translation of knowledge base needed.**

#### 8.7.2 Supported Languages

All 30+ site languages work automatically:
- English, Slovak, Czech, Polish, German, French, Spanish
- Arabic, Hebrew, Persian (RTL support)
- Chinese, Japanese, Korean
- And 20+ more

---

### 8.8 Acceptance Criteria

- [ ] AI answers health questions comprehensively (not just "watch this video")
- [ ] Responses synthesize from multiple doctors when relevant
- [ ] Sources listed at bottom with video timestamps
- [ ] TTS reads responses in any language
- [ ] Voice input works (Whisper)
- [ ] Response time < 5 seconds
- [ ] Medical disclaimer on every response
- [ ] Navigation actions work ("take me to Exhibit D")
- [ ] Works in English and Slovak at minimum
- [ ] All 30+ languages functional

---

### 8.9 Future Enhancements

| Feature | Description | Priority |
|---------|-------------|----------|
| Voice cloning | Doctor's actual voice for TTS | Medium |
| Video avatar | AI face speaking responses | Low |
| Conversation memory | Remember context across sessions | Medium |
| Saved answers | Bookmark responses for later | Low |
| Share answer | Share specific Q&A on social | Low |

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

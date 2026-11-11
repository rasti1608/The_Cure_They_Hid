# Business Requirements Document (BRD)
## TheCureTheyHid.com - Modern React Rebuild

**Version:** 1.0  
**Date:** December 31, 2025  
**Project Owner:** Rasti (IronRUST)  
**Domain:** thecuretheyhid.com

---

## 1. Executive Summary

### 1.1 Project Purpose
Rebuild the existing static HTML health transformation testimony website into a modern, engaging React application with database support, enhanced multimedia features, and improved accessibility through text-to-speech functionality.

### 1.2 Core Motivation
The current site contains powerful content but faces engagement challenges:
- People don't want to read long-form content
- The static design, while functional, doesn't capture attention
- No multimedia engagement (doctor clips, audio narration)
- Limited interactivity

### 1.3 Success Metrics
- Increased time-on-site
- Higher engagement with memorandum and transcript content
- Audio playback utilization (especially for Slovak-speaking family members)
- Video clip engagement rates

---

## 2. Current State Analysis

### 2.1 Existing Architecture
| Component | Current Implementation |
|-----------|----------------------|
| Frontend | Static HTML/CSS/JS |
| Hosting | Static files |
| Languages | 31 languages via JSON files |
| TTS | ElevenLabs API (partially implemented) |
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

#### Language Support (31 Languages)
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
| **Hosting** | Vercel or Netlify | Easy deployment, edge functions |
| **CDN/Storage** | Cloudflare R2 or hosting storage | Image hosting (1,300+ images) |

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
│  ├── ExhibitGallery           │  └── RTL Support           │
│  ├── DoctorClips              │                            │
│  └── AudioPlayer              │                            │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                     BACKEND/DATABASE                        │
├─────────────────────────────────────────────────────────────┤
│  Tables                        │  Storage                   │
│  ├── translations              │  ├── /images/exhibit_a/    │
│  ├── exhibits                  │  ├── /images/exhibit_b/    │
│  ├── doctor_clips              │  ├── /images/exhibit_c/    │
│  ├── audio_files               │  ├── /images/exhibit_d/    │
│  └── analytics                 │  ├── /audio/en/            │
│                                │  ├── /audio/sk/            │
│                                │  └── /videos/clips/        │
└─────────────────────────────────────────────────────────────┘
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
- **Description:** Maintain and enhance 31-language support
- **Requirements:**
  - Language selector with flag icons
  - RTL support for Arabic, Hebrew, Farsi, Urdu
  - Browser language auto-detection
  - Persistent language preference (localStorage)
  - Database-driven translations (future admin editing)
- **Acceptance Criteria:**
  - All 31 languages functional
  - RTL layouts render correctly
  - Language switch is instant (no page reload)

#### F3: Text-to-Speech Audio Narration
- **Description:** Pre-generated MP3 audio for memorandum and transcript
- **Requirements:**
  - **Phase 1:** English and Slovak only
  - Pre-generated MP3 files using ElevenLabs
  - Integrated audio player on each content page
  - Play/Pause, Stop, Speed control (0.75x, 1x, 1.25x, 1.5x)
  - Progress indicator
  - Persist playback position
  - "Listen" buttons on homepage linking to content pages
- **Technical:**
  - Audio files stored in `/audio/{lang}/memorandum.mp3`, `/audio/{lang}/transcript.mp3`
  - Fallback to Web Speech API for unsupported languages (optional)
- **Acceptance Criteria:**
  - English and Slovak audio plays smoothly
  - Audio player is accessible and intuitive
  - Works on mobile (background playback)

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

### 4.3 Future Features (Phase 2+)

#### F8: Admin Panel
- Content management for translations
- Upload/manage doctor clips
- Gallery management
- Analytics dashboard

#### F9: User Accounts (Optional)
- Save progress through content
- Bookmark favorite clips
- Share functionality

#### F10: Community Features (Optional)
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
│   └── useTranslation.ts
├── context/
│   ├── LanguageContext.tsx
│   └── AudioContext.tsx
├── services/
│   ├── api.ts
│   ├── translations.ts
│   └── analytics.ts
├── styles/
│   └── globals.css
├── types/
│   └── index.ts
└── utils/
    ├── rtl.ts
    └── formatters.ts
```

### 5.2 API Endpoints
```
GET  /api/translations/:lang           - Get all translations for language
GET  /api/exhibits/:code              - Get exhibit images (A, B, C, D)
GET  /api/doctor-clips                - Get all doctor clips
GET  /api/doctor-clips/:id            - Get single clip details
GET  /api/audio/:lang/:content        - Get audio file URL
POST /api/analytics/track             - Track user interactions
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

### 6.1 Audio Generation Plan (ElevenLabs)

| Content | Est. Characters | Est. Duration |
|---------|-----------------|---------------|
| Memorandum (EN) | ~15,000 | ~12-15 min |
| Memorandum (SK) | ~16,000 | ~13-16 min |
| Transcript (EN) | ~8,000 | ~6-8 min |
| Transcript (SK) | ~9,000 | ~7-9 min |

### 6.2 Voice Selection
- **English:** "Josh" or "Adam" (clear, authoritative male voice)
- **Slovak:** Custom voice or best available male voice

### 6.3 Audio File Structure
```
/audio/
├── en/
│   ├── memorandum.mp3
│   ├── memorandum_sections/
│   │   ├── 01_what_this.mp3
│   │   ├── 02_truth_behind.mp3
│   │   └── ...
│   └── transcript.mp3
└── sk/
    ├── memorandum.mp3
    └── transcript.mp3
```

### 6.4 Audio Player Features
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

## 8. Design Guidelines

### 8.1 Color Palette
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

### 8.2 Typography
- **Headings:** Inter or Montserrat (bold, uppercase for major headings)
- **Body:** Inter or Source Sans Pro
- **Code/Technical:** JetBrains Mono

### 8.3 Component Styling Principles
- Glass-morphism effects (backdrop-filter: blur)
- Subtle gradients and shadows
- Consistent border-radius (8px, 15px, 25px)
- Smooth transitions (0.3s ease)
- Orange accent highlights
- Dark, moody aesthetic matching health rebellion theme

---

## 9. Migration Plan

### 9.1 Phase 1: Foundation (Week 1-2)
- [ ] Set up React project with TypeScript
- [ ] Configure Tailwind CSS
- [ ] Set up database (MySQL)
- [ ] Migrate JSON translations to database
- [ ] Create basic component library
- [ ] Implement language system

### 9.2 Phase 2: Core Pages (Week 3-4)
- [ ] Build Homepage
- [ ] Build Memorandum page with audio player
- [ ] Build Transcript page with audio player
- [ ] Implement navigation and routing
- [ ] Add RTL support

### 9.3 Phase 3: Galleries (Week 5-6)
- [ ] Build ExhibitGallery component
- [ ] Optimize and migrate all images
- [ ] Implement lazy loading
- [ ] Build lightbox modal
- [ ] Add pagination

### 9.4 Phase 4: Audio & Video (Week 7-8)
- [ ] Generate MP3 files (EN, SK) with ElevenLabs
- [ ] Build audio player component
- [ ] Create doctor clips section
- [ ] Record/edit initial video clips
- [ ] Implement video player

### 9.5 Phase 5: Polish & Launch (Week 9-10)
- [ ] Performance optimization
- [ ] SEO implementation
- [ ] Analytics integration
- [ ] Testing across devices/browsers
- [ ] Domain migration
- [ ] Launch!

---

## 10. Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Image hosting costs | Medium | Medium | Use Cloudflare R2 (low cost), optimize aggressively |
| ElevenLabs API costs | Low | Low | Pre-generate all audio, no runtime API calls |
| Content migration errors | Medium | High | Automated testing, manual QA for all languages |
| Performance issues (1300+ images) | Medium | High | Aggressive lazy loading, CDN, image optimization |
| YouTube clip availability | Low | Medium | Self-host critical clips, maintain YouTube links |
| RTL layout bugs | Medium | Medium | Thorough testing, use established RTL libraries |

---

## 11. Success Criteria

### 11.1 Technical Success
- [ ] All 31 languages functional
- [ ] Audio playback works on all major browsers
- [ ] Page load time < 3 seconds
- [ ] Mobile experience is smooth
- [ ] All 1,358 images load correctly

### 11.2 User Success
- [ ] Clear navigation to all content
- [ ] Audio makes content accessible to non-readers
- [ ] Doctor clips increase engagement
- [ ] Family members (especially father) can easily listen to content

### 11.3 Business Success
- [ ] Increased time-on-site
- [ ] Lower bounce rate
- [ ] Social sharing of doctor clips
- [ ] Positive feedback on modern design

---

## 12. Appendix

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
- 31 JSON files (en.json, sk.json, de.json, etc.)

Image Directories:
- /exhibit_a/ (~45 photos)
- /exhibit_b/ (~32 photos)
- /exhibit_c/ (~958 photos)
- /exhibit_d/ (~323 photos)
- /shared/ (backgrounds, logo)
- /flags/ (31 flag icons)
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

---

**Document Prepared By:** Rastislav Toscak  
**Website:** TheCureTheyHid.com  
**Status:** Ready for Review  

---

*"This ain't a song, it's a goddamn deposition"* 🔥

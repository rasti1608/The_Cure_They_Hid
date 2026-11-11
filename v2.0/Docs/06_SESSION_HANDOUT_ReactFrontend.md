# SESSION HANDOUT: React Frontend Development
## Project: TheCureTheyHid.com Rebuild

**Date:** January 2026
**Handoff From:** Knowledge Base Build Session
**Focus:** Track B - React Frontend

---

## PROJECT OVERVIEW

Rebuilding TheCureTheyHid.com from static HTML into modern React application.

**Site Purpose:** Personal health transformation testimony + educational platform
- Documents achieving visible abs at age 50 through metabolic health
- Challenges genetic determinism in chronic disease
- Features wisdom from 6 health experts (Lustig, Hyman, Bikman, Seyfried, Casey & Calley Means)
- Includes ~1,358 photos, 30+ language support, protest song

---

## CURRENT STATE

### ✅ COMPLETED (Knowledge Base):
- 750+ MD files built (12.7 MB)
- YouTube transcripts with timestamps (all 5 doctors)
- Book chapters added (10 books)
- Recipes converted (2 cookbooks, 111+ recipes)
- Song timestamped via Whisper
- Cross-referencing in progress (Phase 1 of 3)

### 🔜 IN PROGRESS (Separate Session):
- Phase 1: Song ↔ All knowledge files
- Phase 2: Within each doctor (YouTube ↔ Books)
- Phase 3: Across doctors (topic overlap)
- Then: Vectorize to ChromaDB
- Then: AI Backend (Python FastAPI on Railway.app)

### 🎯 THIS SESSION: React Frontend

---

## TECH STACK DECIDED

| Layer | Technology |
|-------|------------|
| Framework | React 18+ with TypeScript |
| Styling | Tailwind CSS |
| Routing | React Router v6 |
| State | Zustand or Context API |
| Hosting | Vercel |
| AI Integration | Will connect to Railway.app backend (later) |

---

## CONTENT INVENTORY

### Pages to Build:
| Page | Content |
|------|---------|
| Homepage | Hero, video embed, navigation to all sections |
| Memorandum | 9 sections of testimony (long-form) |
| Transcript | Song lyrics (11 sections) |
| Exhibit A | Before photos (~45 photos) |
| Exhibit B | After photos (~32 photos) |
| Exhibit C | Food evidence (~958 photos) |
| Exhibit D | Toxic foods (~323 photos) with category labels |

### Language Support (30+ Languages):
- **Tier 1:** English (en), Slovak (sk)
- **RTL Languages:** Arabic (ar), Egyptian Arabic (eg), Hebrew (he), Persian (ir), Urdu (pk)
- **Others:** German, French, Spanish, Italian, Portuguese, Polish, Czech, Hungarian, Indonesian, Romanian, Ukrainian, Russian, Chinese, Korean, Japanese, Dutch, Turkish, Bengali, Filipino, Vietnamese, Hausa, Swahili, Thai

### Current JSON Structure (from existing site):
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

## DESIGN REQUIREMENTS

### Brand:
- Dark theme
- Orange accent: #e67e22
- Professional typography
- Smooth animations/transitions

### Must Have:
- Mobile-first responsive (320px to 4K)
- Lighthouse performance > 90
- RTL support for 7 languages
- Language selector with flags
- Browser language auto-detection
- Persistent language preference (localStorage)

### Photo Galleries:
- Lazy loading (critical for 1,358 images)
- Lightbox modal for full-size viewing
- Swipe navigation on mobile
- Pagination (50 per page)
- Zoom functionality
- Category labels for Exhibit D

### Audio Features:
- TTS audio player (pre-generated MP3s for EN/SK)
- Play/Pause, Stop, Speed control (0.75x, 1x, 1.25x, 1.5x)
- Progress indicator
- Persist playback position
- "Listen" buttons on homepage

### Video:
- YouTube embed for main song: https://www.youtube.com/watch?v=xeL5uuJ59Kg
- Responsive embed

---

## COMPONENT ARCHITECTURE

```
src/
├── components/
│   ├── Layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Navigation.tsx
│   │   └── LanguageSelector.tsx
│   │
│   ├── Home/
│   │   ├── Hero.tsx
│   │   ├── VideoSection.tsx
│   │   ├── ExhibitsGrid.tsx
│   │   └── TranscriptPreview.tsx
│   │
│   ├── Memorandum/
│   │   ├── MemorandumPage.tsx
│   │   ├── Section.tsx
│   │   └── Disclaimer.tsx
│   │
│   ├── Transcript/
│   │   ├── TranscriptPage.tsx
│   │   └── LyricsSection.tsx
│   │
│   ├── Exhibits/
│   │   ├── ExhibitPage.tsx
│   │   ├── Gallery.tsx
│   │   ├── GalleryImage.tsx
│   │   ├── Lightbox.tsx
│   │   ├── Pagination.tsx
│   │   └── CategoryFilter.tsx (Exhibit D)
│   │
│   ├── Audio/
│   │   ├── AudioPlayer.tsx
│   │   ├── PlayButton.tsx
│   │   ├── ProgressBar.tsx
│   │   └── SpeedControl.tsx
│   │
│   └── AI/ (placeholder for later)
│       ├── ChatPanel.tsx
│       ├── ChatInput.tsx
│       ├── ChatMessage.tsx
│       └── VoiceInput.tsx
│
├── hooks/
│   ├── useLanguage.ts
│   ├── useTranslation.ts
│   ├── useAudioPlayer.ts
│   └── useGallery.ts
│
├── context/
│   ├── LanguageContext.tsx
│   └── AudioContext.tsx
│
├── i18n/
│   ├── index.ts
│   └── languages/
│       ├── en.json
│       ├── sk.json
│       └── ... (30+ files)
│
├── assets/
│   ├── images/
│   │   ├── exhibit_a/ (~45)
│   │   ├── exhibit_b/ (~32)
│   │   ├── exhibit_c/ (~958)
│   │   ├── exhibit_d/ (~323)
│   │   ├── flags/ (30+)
│   │   └── shared/ (backgrounds, logo)
│   │
│   └── audio/
│       ├── en/
│       │   ├── memorandum.mp3
│       │   └── transcript.mp3
│       └── sk/
│           ├── memorandum.mp3
│           └── transcript.mp3
│
├── pages/
│   ├── HomePage.tsx
│   ├── MemorandumPage.tsx
│   ├── TranscriptPage.tsx
│   ├── ExhibitAPage.tsx
│   ├── ExhibitBPage.tsx
│   ├── ExhibitCPage.tsx
│   └── ExhibitDPage.tsx
│
├── App.tsx
├── main.tsx
└── index.css (Tailwind)
```

---

## ROUTING STRUCTURE

```tsx
<Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/memorandum" element={<MemorandumPage />} />
  <Route path="/transcript" element={<TranscriptPage />} />
  <Route path="/exhibit-a" element={<ExhibitAPage />} />
  <Route path="/exhibit-b" element={<ExhibitBPage />} />
  <Route path="/exhibit-c" element={<ExhibitCPage />} />
  <Route path="/exhibit-d" element={<ExhibitDPage />} />
</Routes>
```

---

## EXISTING ASSETS TO MIGRATE

From current static site:
```
Current JS Files:
- language_system.js → Convert to React hooks
- exhibit_a_images.js (45 images) → JSON or import
- exhibit_b_images.js (32 images)
- exhibit_c_images.js (958 images)
- exhibit_d_images.js (323 images)
- text-to-speech.js → AudioPlayer component

Current Language Files:
- 30+ JSON files (en.json, sk.json, de.json, etc.) → i18n folder

Image Directories:
- /exhibit_a/ → /assets/images/exhibit_a/
- /exhibit_b/ → /assets/images/exhibit_b/
- /exhibit_c/ → /assets/images/exhibit_c/
- /exhibit_d/ → /assets/images/exhibit_d/
- /shared/ → /assets/images/shared/
- /flags/ → /assets/images/flags/

**TOTAL IMAGES: 1,358** (45 + 32 + 958 + 323)
```

---

## EXHIBIT D CATEGORY LABELS

Toxic food categories for filtering/labeling:
- 🍭 Candy & Sweets
- 🥤 Sugary Drinks
- 🍩 Pastries & Donuts
- 🥣 Sugary Cereals
- 🍟 Deep Fried Foods
- 🧃 Fruit Juices (Hidden Sugar)
- 🍫 Chocolate Bars
- 🧁 Processed Snacks
- 🌾 Refined Grains
- 🥫 Canned with Syrup
- ⚠️ Preservatives & Additives
- 🥖 Refined Bread
- 🍨 Ice Cream with Corn Syrup
- 🎂 Ultra-Sweet Desserts
- 🍕 Store-Bought Pizza
- ⏱️ Instant Meals
- 🥫 Hidden Sugar Sauces
- 🧃 Protein/Energy Bars
- 🥵 Sports Drinks
- 🍼 Sugar-Laced Baby Foods
- 🧠 Deceptive Labels
- ☕ Sugary Café Drinks
- 📉 Low-Fat Lies
- 🍓 Yogurt Full of Sugar
- 🌽 GMO Corn-Based Snacks
- 🧪 Diet Products (Fake Science)
- 💊 Supplement Hype
- 📡 Microwaveable Garbage
- 🔥 BBQ Sauce Loaded with Sugar

---

## MEMORANDUM SECTIONS (9)

1. whatThis
2. truthBehind
3. howItBegan
4. transformation
5. foodLies
6. rage
7. whyDeposition
8. whatsNext
9. closing

---

## TRANSCRIPT SECTIONS (11)

1. doctorsCut - Opening Statement
2. primaryEvidence - The Deception
3. declaration - Declaration of Resistance
4. cancerTestimony - Metabolic Truth
5. politicalChallenge - MAHA Accountability
6. finalDeclaration - Declaration of War
7. closingStatement - Closing Statement
8. extendedEvidence - The Grain Deception
9. systemicCorruption - The Business Model
10. callToAwakening - Call to Awakening
11. finalEvidence - Real Food Vindication

---

## AI CHAT PANEL (Placeholder)

Build the UI shell now, connect to backend later:

```tsx
// ChatPanel.tsx - UI only, no API yet
- Floating panel (bottom right or sidebar)
- Text input field
- Voice input button (placeholder)
- Message display area
- "Listen" button on responses (placeholder)
- Sources section (placeholder)
- Medical disclaimer footer
```

When AI backend is ready:
- POST /api/chat → Get response
- POST /api/voice → Whisper transcription
- POST /api/speak → TTS audio

---

## PRIORITY ORDER

### Phase 1: Core Structure
1. [ ] Project setup (Vite + React + TypeScript + Tailwind)
2. [ ] Routing setup
3. [ ] Layout components (Header, Footer, Navigation)
4. [ ] Language system (context, hooks, JSON loading)
5. [ ] Language selector component

### Phase 2: Content Pages
6. [ ] Homepage
7. [ ] Memorandum page (9 sections)
8. [ ] Transcript page (11 sections)

### Phase 3: Galleries
9. [ ] Gallery component (reusable)
10. [ ] Exhibit A page
11. [ ] Exhibit B page
12. [ ] Exhibit C page (pagination critical - 958 images)
13. [ ] Exhibit D page (categories + labels)
14. [ ] Lightbox modal
15. [ ] Lazy loading optimization

### Phase 4: Audio
16. [ ] Audio player component
17. [ ] Pre-generated MP3 integration (EN/SK)
18. [ ] Playback controls

### Phase 5: Polish
19. [ ] RTL support testing
20. [ ] Mobile optimization
21. [ ] Performance optimization (Lighthouse > 90)
22. [ ] SEO meta tags

### Phase 6: AI Integration (when backend ready)
23. [ ] Chat panel UI
24. [ ] Connect to /api/chat
25. [ ] Voice input
26. [ ] TTS playback

---

## KEY DOCUMENTS

Read these fully:
- **TheCureTheyHid_BRD_v3_0.md** - Complete business requirements
- **TheCureTheyHid_Implementation_Guide_v1_7.md** - Technical details

---

## PROJECT LOCATION

```
C:\projects\GitHub\The_Cure_They_Hid\v2.0\
├── Docs\
│   ├── TheCureTheyHid_BRD_v3_0.md
│   └── TheCureTheyHid_Implementation_Guide_v1_7.md
├── Knowleage\ (knowledge base - separate session)
├── Front_End\ (current static site - reference)
└── React\ (NEW - build here)
```

---

## SUCCESS CRITERIA

- [ ] All 30+ languages functional
- [ ] RTL layouts render correctly
- [ ] Language switch is instant (no reload)
- [ ] All 1,358 images load correctly with lazy loading
- [ ] Page load time < 3 seconds
- [ ] Lighthouse performance > 90
- [ ] Mobile experience smooth
- [ ] Audio playback works on all browsers
- [ ] AI chat panel ready for backend connection

---

**END OF HANDOUT**

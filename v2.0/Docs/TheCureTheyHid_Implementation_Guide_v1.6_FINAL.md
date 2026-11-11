# Implementation Guide
## TheCureTheyHid.com - React Rebuild

**Version:** 1.6  
**Date:** January 1, 2026  
**Companion Document:** TheCureTheyHid_BRD_v2.8.md  
**Reference Implementation:** PASC Region J website (pascregionj.com)  
**Project Owner:** Rasti (IronRUST)

---

## Table of Contents

1. [Overview](#1-overview)
2. [Prerequisites & Accounts](#2-prerequisites--accounts)
3. [Pre-Development: Content Preparation](#3-pre-development-content-preparation)
4. [Phase 1: Foundation Setup](#4-phase-1-foundation-setup)
5. [Phase 2: Core Pages](#5-phase-2-core-pages)
6. [Phase 3: Galleries](#6-phase-3-galleries)
7. [Phase 4: Audio & Video](#7-phase-4-audio--video)
8. [Phase 5: AI Health Assistant](#8-phase-5-ai-health-assistant)
9. [Phase 6: Cinematic Intro](#9-phase-6-cinematic-intro)
10. [Phase 7: Polish & Launch](#10-phase-7-polish--launch)
11. [Deployment Guide](#11-deployment-guide)
12. [Maintenance & Updates](#12-maintenance--updates)

---

## 1. Overview

### 1.1 Purpose of This Document

The BRD defines **WHAT** we're building. This Implementation Guide defines **HOW** to build it, step by step, in the correct order.

### 1.2 How to Use This Guide

1. **Read through entirely first** - understand the full journey
2. **Complete Pre-Development** - content prep can't be skipped
3. **Follow phases in order** - each builds on the previous
4. **Check off tasks** - track progress through each phase
5. **Reference BRD** - for detailed requirements and specs

### 1.3 Time & Cost Estimates

| Phase | Duration | Can Parallelize? | Est. Cost |
|-------|----------|------------------|-----------|
| Pre-Development (Content) | 2-4 weeks | Yes - start immediately | $0 (your time) |
| Phase 1: Foundation | 2 weeks | No - must be first | $0 |
| Phase 2: Core Pages | 2 weeks | After Phase 1 | $0 |
| Phase 3: Galleries | 2 weeks | After Phase 2 | ~$5 (R2 storage) |
| Phase 4: Audio & Video | 2 weeks | After Phase 3 | ~$1 (OpenAI TTS) |
| Phase 5: AI Assistant | 3 weeks | After Phase 4 | ~$20/mo (OpenAI + Railway) |
| Phase 6: Cinematic Intro | 2 weeks | After Phase 5 | ~$20 (Sora credits) |
| Phase 7: Polish & Launch | 2 weeks | After Phase 6 | $0 |

**Total: ~16-18 weeks** (Content prep runs parallel to early phases)

**Ongoing Monthly Costs (post-launch):**
| Service | Est. Monthly |
|---------|--------------|
| OpenAI GPT-4o-mini | ~$5 |
| OpenAI Whisper | ~$3 |
| OpenAI TTS (chat read-aloud) | ~$10-15 |
| Railway (AI backend) | ~$5 |
| Cloudflare R2 | ~$5 |
| Vercel | $0 (free tier) |
| **Total** | **~$28-33/month** |

**Reference Implementation:** PASC Region J website (pascregionj.com) has working implementation of GPT + Whisper + TTS. Use as reference when building.

---

## 2. Prerequisites & Accounts

### 2.1 Software Requirements

Install these before starting:

| Software | Version | Purpose | Install Command/Link |
|----------|---------|---------|---------------------|
| **Node.js** | 18+ LTS | React development | https://nodejs.org |
| **npm** | 9+ | Package manager | Comes with Node.js |
| **Python** | 3.11+ | AI backend | https://python.org |
| **Git** | Latest | Version control | https://git-scm.com |
| **VS Code** | Latest | Code editor | https://code.visualstudio.com |

**Optional (for video clip creation):**
| Software | Purpose |
|----------|---------|
| **DaVinci Resolve** | Free video editor for creating clips |
| **OBS Studio** | Screen recording |
| **Handbrake** | Video compression |

### 2.2 VS Code Extensions (Recommended)

```
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- Prettier - Code formatter
- ESLint
- Python
- Thunder Client (API testing)
- GitLens
```

### 2.3 Accounts Needed

Create accounts on these platforms:

| Platform | Purpose | Free Tier? | Link |
|----------|---------|------------|------|
| **GitHub** | Code repository | Yes | https://github.com |
| **Vercel** | Frontend hosting | Yes | https://vercel.com |
| **Railway** | AI backend hosting | Yes ($5 credit) | https://railway.app |
| **OpenAI** | GPT + Whisper + TTS APIs | Pay-as-you-go | https://platform.openai.com |
| **Cloudflare** | R2 storage (images, audio) | Yes | https://cloudflare.com |
| **Sora** | Intro video generation | When available | https://openai.com/sora |

> **Note:** ElevenLabs NOT needed. OpenAI TTS handles all text-to-speech (simpler, same vendor).

### 2.4 API Keys to Obtain

After creating accounts, obtain these keys:

```
□ OpenAI API Key (for GPT-4o-mini + Whisper + TTS)
□ Cloudflare R2 credentials (for image/audio storage)
```

**Store securely - never commit to Git!**

---

## 3. Pre-Development: Content Preparation

> ⚠️ **CRITICAL:** This section involves manual work that MUST happen before or during early development. The website cannot launch without this content.

### 3.1 Content Preparation Overview

| Content Type | What's Needed | Est. Time | Priority |
|--------------|---------------|-----------|----------|
| Doctor Video Clips | 10-15 short clips (30-60 sec each) | 1-2 weeks | High |
| AI Knowledge Base | 10+ markdown files (~130K chars) | 2-3 weeks | High |
| TTS Audio Files | 4 MP3s (EN/SK × Memo/Transcript) | 2-3 days | Medium |
| Intro Video | 1 Sora-generated video | 1 week | Medium |
| Image Optimization | Compress 1,358 existing images | 1 week | Medium |

---

### 3.2 Doctor Video Clips Preparation

#### 3.2.1 Target Doctors & Topics

| Doctor | Key Topics to Capture | Recommended Sources |
|--------|----------------------|---------------------|
| **Dr. Robert Lustig** | Sugar toxicity, fructose metabolism, insulin, metabolic syndrome | "Sugar: The Bitter Truth", interviews |
| **Dr. Mark Hyman** | Food as medicine, functional medicine, ultra-processed foods | Podcasts, "The Doctor's Farmacy" |
| **Dr. Ben Bikman** | Insulin resistance, ketosis, fat metabolism, metabolic health | "Why We Get Sick" talks, interviews |
| **Dr. Thomas Seyfried** | Cancer as metabolic disease, therapeutic ketosis, fasting | Lectures, interviews |
| **Casey Means** | Healthcare system, metabolic health, "Good Energy" | Podcasts, interviews |
| **Calley Means** | Food industry corruption, policy issues | Podcasts, interviews |

#### 3.2.2 Video Clip Workflow

**The Strategy:**
- **Short teaser clips (30-60 sec):** Self-hosted on your CDN - these are the "hooks"
- **Full videos (1-2+ hours):** Stream from YouTube (embedded or external link)
- **Goal:** Visitor watches your killer 60-sec clip → gets hooked → clicks "Watch Full Video" → streams the full 2-hour lecture

**Step 1: Identify Source Videos**
```
For each doctor:
1. Find 3-5 best YouTube videos/interviews (often 1-2+ hours)
2. Watch and note timestamps of powerful 30-60 second segments
3. Document: [Video URL] [Start Time] [End Time] [Topic]
```

**Step 2: Create Short Clips**

You create these clips yourself (screen recording, video editing, etc.) - these become YOUR content for commentary/education purposes. Options:

- **Screen recording** while playing the segment
- **Video editing software** (DaVinci Resolve free, Adobe Premiere, etc.)
- **AI tools** that can extract segments

The clips you create are then hosted on YOUR infrastructure (Cloudflare R2), not YouTube.

**Step 3: Organize Your Clip Files**
```
/videos/
├── clips/                          # YOUR self-hosted clips
│   ├── lustig_sugar_poison.mp4     # 45 sec clip you created
│   ├── lustig_fructose_liver.mp4   # 60 sec clip you created
│   ├── bikman_insulin.mp4          # 50 sec clip you created
│   └── ...
└── thumbnails/
    ├── lustig_sugar_poison.jpg
    ├── lustig_fructose_liver.jpg
    └── ...
```

**Step 4: Link to Full Videos (YouTube Streaming)**

Each clip links to the full YouTube video. Two options:

**Option A: Embedded YouTube Player (stays on your site)**
```html
<!-- User clicks "Watch Full Video" → modal opens with embedded player -->
<iframe 
  src="https://www.youtube.com/embed/dBnniua6-oM?start=930" 
  allowfullscreen>
</iframe>
```
- Pro: User stays on your site
- Con: YouTube controls, ads may appear

**Option B: External Link (opens YouTube)**
```html
<a href="https://youtube.com/watch?v=dBnniua6-oM&t=930" target="_blank">
  Watch Full Video on YouTube
</a>
```
- Pro: Clean, simple
- Con: User leaves your site

**Recommendation:** Offer BOTH - embedded player as default, with "Open in YouTube" option.

#### 3.2.3 Clip Selection Criteria

For each clip, ensure:
- [ ] Clear audio quality
- [ ] Doctor is making a specific, quotable point
- [ ] Self-contained (doesn't require context)
- [ ] Length: 30-60 seconds (MAX 90 seconds)
- [ ] No copyright issues (fair use for educational commentary)

#### 3.2.4 Clip Metadata Template

For each clip, document:
```markdown
## Clip: [clip_filename.mp4]

- **Doctor:** Dr. Robert Lustig
- **Topic:** Sugar is poison
- **Duration:** 45 seconds
- **Source Video:** [YouTube URL]
- **Source Timestamp:** 15:30 - 16:15
- **Full Video Title:** "Sugar: The Bitter Truth"
- **Tags:** sugar, fructose, metabolism, liver
- **Description:** Dr. Lustig explains how fructose is metabolized like alcohol in the liver.
```

---

### 3.3 AI Knowledge Base Preparation

#### 3.3.1 Knowledge Base Structure

Create these markdown files:

```
/knowledge/
├── site/
│   ├── memorandum_en.md          # Full memorandum content
│   ├── memorandum_sk.md          # Slovak translation
│   ├── transcript_en.md          # Full transcript/lyrics
│   ├── transcript_sk.md          # Slovak translation
│   ├── exhibits.md               # Exhibit A/B/C/D descriptions
│   ├── site_structure.md         # Navigation, pages, features
│   ├── faq.md                    # Common questions
│   └── about_ironrust.md         # Your story, who built it
│
├── doctors/
│   ├── lustig_overview.md        # Dr. Lustig summary + key teachings
│   ├── lustig_sugar.md           # Deep dive: sugar/fructose
│   ├── hyman_overview.md         # Dr. Hyman summary
│   ├── hyman_food_medicine.md    # Deep dive: functional medicine
│   ├── bikman_overview.md        # Dr. Bikman summary
│   ├── bikman_insulin.md         # Deep dive: insulin resistance
│   ├── seyfried_overview.md      # Dr. Seyfried summary
│   ├── seyfried_cancer.md        # Deep dive: cancer metabolism
│   └── means_overview.md         # Casey & Calley Means summary
│
└── videos/
    └── video_catalog.md          # ALL videos with topics, links, metadata
```

#### 3.3.2 Video Catalog (IMPORTANT)

**The AI must know ALL videos so it can recommend them by topic.**

Create `knowledge/videos/video_catalog.md`:

```markdown
# Video Catalog for AI Assistant

## How to Use This Catalog
The AI uses this catalog to recommend videos when users ask questions.
Include: YouTube URL, topics, key points, and our hosted clip filename.

---

## Dr. Robert Lustig

### Sugar: The Bitter Truth
- **Type:** Full Lecture
- **YouTube URL:** https://youtube.com/watch?v=dBnniua6-oM
- **Duration:** 90 minutes
- **Topics:** sugar, fructose, liver damage, obesity, metabolism, insulin
- **Key Points:** 
  - Fructose is metabolized like alcohol in the liver
  - Causes fatty liver disease
  - Sugar is the primary driver of obesity epidemic
- **Our Clip:** lustig_sugar_poison.mp4 (60 sec)
- **Clip Description:** Dr. Lustig's famous "sugar is poison" moment

### The Skinny on Obesity (UCTV Series)
- **Type:** Documentary Series
- **YouTube URL:** https://youtube.com/watch?v=...
- **Duration:** 7 episodes, ~30 min each
- **Topics:** obesity, metabolic syndrome, hormones, diet industry
- **Key Points:**
  - Why calorie counting fails
  - Hormonal basis of weight gain
- **Our Clip:** lustig_obesity.mp4 (45 sec)

---

## Dr. Ben Bikman

### Why We Get Sick (Book Discussion)
- **Type:** Interview
- **YouTube URL:** https://youtube.com/watch?v=...
- **Duration:** 60 minutes
- **Topics:** insulin resistance, metabolic health, chronic disease
- **Key Points:**
  - Insulin is the master hormone
  - Chronic high insulin drives fat storage
  - Most modern diseases share insulin resistance
- **Our Clip:** bikman_insulin.mp4 (50 sec)

[Continue for ALL videos from ALL doctors...]
```

**Why This Matters:**
- User asks: "Which video is best about sugar?"
- AI searches video_catalog.md → finds Lustig's "Sugar: The Bitter Truth"
- AI responds with recommendation + action buttons:
  - [Watch 60 sec clip]
  - [Full lecture on YouTube]

#### 3.3.3 Doctor Knowledge Template

For each doctor, create content following this structure:

```markdown
# Dr. [Name] - Key Teachings

## Overview
[2-3 sentence bio and why they're featured]

## Core Message
[1 paragraph summary of their main thesis]

## Key Topics

### [Topic 1: e.g., Sugar and Fructose]
- Main point 1
- Main point 2
- Key quote or statistic

### [Topic 2: e.g., Insulin Response]
- Main point 1
- Main point 2
- Key quote or statistic

## Recommended Resources
- Book: "[Book Title]"
- Video: "[Video Title]" - [YouTube URL]
- Podcast: "[Episode Name]"

## Related Video Clips on This Site
- [Clip 1 title] - 45 sec
- [Clip 2 title] - 60 sec
```

#### 3.3.3 Key Topics to Capture Per Doctor

**Dr. Robert Lustig:**
- [ ] Fructose metabolism (liver processes it like alcohol)
- [ ] Sugar vs. fat debate (why fat was wrongly blamed)
- [ ] Insulin and leptin resistance
- [ ] Metabolic syndrome causes
- [ ] Food industry manipulation

**Dr. Mark Hyman:**
- [ ] Food as medicine philosophy
- [ ] Functional medicine approach
- [ ] Ultra-processed food dangers
- [ ] Blood sugar and energy
- [ ] Gut health connection

**Dr. Ben Bikman:**
- [ ] Insulin resistance mechanism
- [ ] Why we store fat (insulin's role)
- [ ] Ketosis benefits
- [ ] Protein and glucagon
- [ ] Metabolic flexibility

**Dr. Thomas Seyfried:**
- [ ] Cancer as metabolic (not genetic) disease
- [ ] Warburg effect explanation
- [ ] Therapeutic ketosis for cancer
- [ ] Fasting and cancer cells
- [ ] Glucose/glutamine and tumor growth

**Casey & Calley Means:**
- [ ] Healthcare system corruption
- [ ] Metabolic health crisis statistics
- [ ] Food industry and pharma connection
- [ ] "Good Energy" core concepts
- [ ] Policy and systemic issues

---

### 3.4 TTS Audio Generation (OpenAI TTS)

> **Reference Implementation:** PASC Region J website has working OpenAI TTS. Use as reference.

#### 3.4.1 Static Content - Pre-Generate Once

**Content to Generate (One-Time Cost: ~$0.73):**

| File | Source Content | Est. Duration | Cost |
|------|---------------|---------------|------|
| `memorandum_en.mp3` | English memorandum (all 9 sections) | 12-15 min | $0.23 |
| `memorandum_sk.mp3` | Slovak memorandum | 13-16 min | $0.24 |
| `transcript_en.mp3` | English transcript/lyrics | 6-8 min | $0.12 |
| `transcript_sk.mp3` | Slovak transcript | 7-9 min | $0.14 |

#### 3.4.2 OpenAI TTS Generation Script

Create a Python script to generate all static audio:

**generate_audio.py:**
```python
from openai import OpenAI
import os

client = OpenAI()  # Uses OPENAI_API_KEY env var

def generate_audio(text, output_file, voice="onyx"):
    """Generate MP3 from text using OpenAI TTS"""
    print(f"Generating {output_file}...")
    
    response = client.audio.speech.create(
        model="tts-1",        # or "tts-1-hd" for higher quality
        voice=voice,          # alloy, echo, fable, onyx, nova, shimmer
        input=text
    )
    
    response.stream_to_file(output_file)
    print(f"✓ Saved {output_file}")

# Load your content
with open("content/memorandum_en.txt", "r") as f:
    memorandum_en = f.read()

with open("content/memorandum_sk.txt", "r") as f:
    memorandum_sk = f.read()

with open("content/transcript_en.txt", "r") as f:
    transcript_en = f.read()

with open("content/transcript_sk.txt", "r") as f:
    transcript_sk = f.read()

# Generate all audio files
os.makedirs("audio/en", exist_ok=True)
os.makedirs("audio/sk", exist_ok=True)

generate_audio(memorandum_en, "audio/en/memorandum.mp3", voice="onyx")
generate_audio(memorandum_sk, "audio/sk/memorandum.mp3", voice="onyx")
generate_audio(transcript_en, "audio/en/transcript.mp3", voice="onyx")
generate_audio(transcript_sk, "audio/sk/transcript.mp3", voice="onyx")

print("\n✓ All audio files generated!")
```

**Run it:**
```bash
pip install openai
export OPENAI_API_KEY=sk-...
python generate_audio.py
```

#### 3.4.3 Voice Options

| Voice | Style | Good For |
|-------|-------|----------|
| **onyx** | Deep, authoritative male | Memorandum, serious content ✓ |
| **nova** | Friendly female | Chat responses ✓ |
| **alloy** | Neutral | General purpose |
| **echo** | Male | Alternative |
| **fable** | Expressive | Storytelling |
| **shimmer** | Female | Soft content |

**Recommendation:** 
- Static content (Memorandum/Transcript): **onyx** (authoritative)
- AI Chat read-aloud: **nova** (friendly)

#### 3.4.4 File Organization
```
/audio/
├── en/
│   ├── memorandum.mp3          # Full memorandum (~12-15 min)
│   └── transcript.mp3          # Full transcript (~6-8 min)
└── sk/
    ├── memorandum.mp3
    └── transcript.mp3
```

Upload these to CDN (Cloudflare R2) once generated. **Never regenerate unless content changes.**

#### 3.4.5 Multilingual Magic

OpenAI TTS automatically speaks whatever language the text is in:
- Feed it Slovak text → speaks Slovak
- Feed it Spanish text → speaks Spanish
- **No configuration needed!**

This means AI chat responses can be read aloud in virtually ANY language (50-100+ supported by OpenAI TTS).

---

### 3.5 Intro Video Preparation (Sora)

#### 3.5.1 Concept Options (from BRD)

Review the 4 concepts in BRD Section F9 and decide which to attempt:
- [ ] Option A: "The Awakening" (heartbeat, transformation)
- [ ] Option B: "The Deposition" (legal/courtroom theme)
- [ ] Option C: "Wake The F*** Up" (alarm, jarring)
- [ ] Option D: "The Transformation" (split screen)

#### 3.5.2 Sora Prompt Writing

For whichever concept chosen, write detailed prompts:

```markdown
## Sora Prompt Template

**Scene Description:**
[Detailed visual description - what happens frame by frame]

**Style:**
Cinematic, dark, moody, dramatic lighting, 
slow motion moments, medical/cellular imagery

**Duration:**
15-30 seconds

**Color Palette:**
Dark backgrounds (#1a1a2e), orange accents (#e67e22), 
toxic red highlights (#e74c3c)

**Camera Movement:**
[Slow zoom, pan, static, etc.]

**Text Overlays:**
[If any text should appear, specify timing]
```

#### 3.5.3 Fallback Plan

If Sora output isn't suitable:
- Use static image with parallax effect
- Stock footage with custom editing
- Simple animated typography on dark background

---

### 3.6 Image Optimization

#### 3.6.1 Current Image Inventory

```
Exhibit A: 45 photos (Before)
Exhibit B: 32 photos (After)
Exhibit C: 958 photos (Food Evidence)
Exhibit D: 323 photos (Toxic Foods)
─────────────────────────────
Total: 1,358 images
```

#### 3.6.2 Optimization Steps

**Step 1: Backup Originals**
```bash
cp -r /images /images_original_backup
```

**Step 2: Convert to WebP**
```bash
# Using ImageMagick or cwebp
for file in *.jpg; do
  cwebp -q 80 "$file" -o "${file%.jpg}.webp"
done
```

**Step 3: Generate Responsive Sizes**
```bash
# Generate 400w, 800w, 1200w versions
for file in *.webp; do
  convert "$file" -resize 400x "$file-400w.webp"
  convert "$file" -resize 800x "$file-800w.webp"
  convert "$file" -resize 1200x "$file-1200w.webp"
done
```

**Step 4: Upload to CDN**
- Create Cloudflare R2 bucket
- Upload all optimized images
- Note public URLs for use in app

---

### 3.7 Content Preparation Checklist

Before starting Phase 1 development, ensure:

**Video Clips:**
- [ ] 10-15 clips identified and documented
- [ ] Source videos downloaded
- [ ] Clips cut and exported
- [ ] Thumbnails generated
- [ ] Metadata documented

**Knowledge Base:**
- [ ] Site content files created (memorandum, transcript, exhibits)
- [ ] At least 3 doctor overview files created
- [ ] FAQ file created
- [ ] All files reviewed for accuracy

**TTS Audio:**
- [ ] English memorandum audio generated
- [ ] English transcript audio generated
- [ ] Slovak versions generated (or scheduled)
- [ ] Audio quality verified

**Images:**
- [ ] All images backed up
- [ ] Optimization script ready
- [ ] CDN account created

**Intro Video:**
- [ ] Concept selected
- [ ] Sora prompts written
- [ ] Fallback plan documented

---

## 4. Phase 1: Foundation Setup

### 4.1 Phase 1 Overview

**Duration:** Week 1-2  
**Goal:** Project scaffolding, repository, CI/CD pipeline, basic structure

**Prerequisites:**
- [ ] All software installed (Section 2.1)
- [ ] All accounts created (Section 2.3)
- [ ] Content preparation started (Section 3)

---

### 4.2 Task 1.1: Create GitHub Repository

```bash
# Create new directory
mkdir thecuretheyhid-react
cd thecuretheyhid-react

# Initialize git
git init

# Create initial files
touch README.md
touch .gitignore
touch .env.example

# Add to .gitignore
cat > .gitignore << 'EOF'
node_modules/
.env
.env.local
dist/
.DS_Store
*.log
.vercel
EOF

# Create .env.example (from BRD Appendix D)
cat > .env.example << 'EOF'
# Frontend
VITE_API_URL=
VITE_AI_API_URL=
VITE_GA_TRACKING_ID=

# Backend (if applicable)
DB_HOST=
DB_USER=
DB_PASS=
DB_NAME=
EOF
```

**Environment Separation (Important!):**

Create separate local env files to avoid accidentally hitting production:

**.env.development** (for local work):
```env
VITE_API_URL=http://localhost:3000
VITE_AI_API_URL=http://localhost:8000
VITE_GA_TRACKING_ID=        # Leave empty locally
```

**.env.production** (Vercel uses this - set in Vercel dashboard):
```env
VITE_API_URL=https://api.thecuretheyhid.com
VITE_AI_API_URL=https://thecuretheyhid-ai.up.railway.app
VITE_GA_TRACKING_ID=G-XXXXXXXXXX
```

Vite automatically loads `.env.development` when running `npm run dev` and `.env.production` when building. Add all `.env*` files to `.gitignore`.

```bash
# Initial commit
git add .
git commit -m "Initial commit - project setup"

# Create GitHub repo and push
# (Do this via GitHub.com, then:)
git remote add origin https://github.com/YOUR_USERNAME/thecuretheyhid-react.git
git branch -M main
git push -u origin main

# Create dev branch
git checkout -b dev
git push -u origin dev
```

---

### 4.3 Task 1.2: Create React + TypeScript + Tailwind Project

```bash
# Create Vite React project with TypeScript
npm create vite@latest . -- --template react-ts

# Install dependencies
npm install

# Install Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Install additional dependencies
npm install react-router-dom           # Routing
npm install zustand                     # State management
npm install @tanstack/react-query       # Data fetching
npm install lucide-react                # Icons
npm install clsx tailwind-merge         # Utility classes
```

**Configure Tailwind (tailwind.config.js):**
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'orange-primary': '#e67e22',
        'orange-dark': '#d35400',
        'orange-light': '#f39c12',
        'bg-dark': '#1a1a2e',
        'toxic-red': '#e74c3c',
        'healthy-green': '#27ae60',
        'info-blue': '#3498db',
      },
    },
  },
  plugins: [],
}
```

**Update src/index.css:**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --orange-primary: #e67e22;
  --orange-dark: #d35400;
  --bg-dark: #1a1a2e;
}

body {
  background-color: var(--bg-dark);
  color: white;
}
```

---

### 4.4 Task 1.3: Create Folder Structure

```bash
# Create folder structure per BRD Section 5.1
mkdir -p src/components/{layout,intro,audio,gallery,video,ai,content,ui}
mkdir -p src/pages
mkdir -p src/hooks
mkdir -p src/context
mkdir -p src/services
mkdir -p src/types
mkdir -p src/utils
mkdir -p src/assets/{images,audio,videos}
mkdir -p public/locales

# Create placeholder files
touch src/components/layout/{Header,Footer,Navigation,LanguageSelector}.tsx
touch src/components/intro/{IntroExperience,IntroVideo,EnterButton,SkipButton}.tsx
touch src/components/audio/{AudioPlayer,PlaybackControls,ProgressBar}.tsx
touch src/components/gallery/{ExhibitGallery,PhotoCard,Lightbox,Pagination}.tsx
touch src/components/video/{DoctorClips,VideoCard,VideoModal}.tsx
touch src/components/ai/{AIAssistant,ChatPanel,ChatMessage,ChatInput,VoiceRecorder}.tsx
touch src/components/content/{Memorandum,Transcript,Section}.tsx
touch src/components/ui/{Button,Card,Modal,Tooltip}.tsx

touch src/pages/{HomePage,MemorandumPage,TranscriptPage}.tsx
touch src/pages/{ExhibitAPage,ExhibitBPage,ExhibitCPage,ExhibitDPage}.tsx

touch src/hooks/{useLanguage,useAudio,useGallery,useTranslation,useAIChat,useVoiceRecording}.ts
touch src/context/{LanguageContext,AudioContext,AIChatContext}.tsx
touch src/services/{api,translations,analytics,aiService}.ts
touch src/types/index.ts
touch src/utils/{rtl,formatters}.ts
```

**Resulting structure:**
```
src/
├── components/
│   ├── layout/
│   ├── intro/
│   ├── audio/
│   ├── gallery/
│   ├── video/
│   ├── ai/
│   ├── content/
│   └── ui/
├── pages/
├── hooks/
├── context/
├── services/
├── types/
├── utils/
└── assets/
```

---

### 4.5 Task 1.4: Connect to Vercel

1. Go to https://vercel.com
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Add Environment Variables (from .env.example)
6. Deploy

**Verify:**
- [ ] Push to `main` triggers auto-deploy
- [ ] Preview URL works
- [ ] No build errors

---

### 4.6 Task 1.5: Set Up Basic Routing

**src/App.tsx:**
```tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import HomePage from './pages/HomePage';
import MemorandumPage from './pages/MemorandumPage';
import TranscriptPage from './pages/TranscriptPage';
import ExhibitAPage from './pages/ExhibitAPage';
import ExhibitBPage from './pages/ExhibitBPage';
import ExhibitCPage from './pages/ExhibitCPage';
import ExhibitDPage from './pages/ExhibitDPage';

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/memorandum" element={<MemorandumPage />} />
          <Route path="/transcript" element={<TranscriptPage />} />
          <Route path="/exhibit-a" element={<ExhibitAPage />} />
          <Route path="/exhibit-b" element={<ExhibitBPage />} />
          <Route path="/exhibit-c" element={<ExhibitCPage />} />
          <Route path="/exhibit-d" element={<ExhibitDPage />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
```

---

### 4.7 Task 1.6: Implement Language System

**src/context/LanguageContext.tsx:**
```tsx
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = {
  code: string;
  name: string;
  emoji: string;
  rtl: boolean;
};

const SUPPORTED_LANGUAGES: Language[] = [
  { code: 'en', name: 'English', emoji: '🇺🇸', rtl: false },
  { code: 'sk', name: 'Slovenčina', emoji: '🇸🇰', rtl: false },
  // Add all 30+ languages...
  { code: 'ar', name: 'العربية', emoji: '🇸🇦', rtl: true },
  { code: 'he', name: 'עברית', emoji: '🇮🇱', rtl: true },
  // ... etc
];

type LanguageContextType = {
  language: Language;
  setLanguage: (code: string) => void;
  t: (key: string) => string;
  isRTL: boolean;
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(SUPPORTED_LANGUAGES[0]);
  const [translations, setTranslations] = useState<Record<string, string>>({});

  useEffect(() => {
    // Load saved language preference
    const saved = localStorage.getItem('language');
    if (saved) {
      const lang = SUPPORTED_LANGUAGES.find(l => l.code === saved);
      if (lang) setLanguageState(lang);
    }
  }, []);

  useEffect(() => {
    // Load translations for current language
    fetch(`/locales/${language.code}.json`)
      .then(res => res.json())
      .then(data => setTranslations(data))
      .catch(err => console.error('Failed to load translations:', err));
    
    // Update HTML dir attribute for RTL
    document.documentElement.dir = language.rtl ? 'rtl' : 'ltr';
    document.documentElement.lang = language.code;
  }, [language]);

  const setLanguage = (code: string) => {
    const lang = SUPPORTED_LANGUAGES.find(l => l.code === code);
    if (lang) {
      setLanguageState(lang);
      localStorage.setItem('language', code);
    }
  };

  const t = (key: string): string => {
    return translations[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ 
      language, 
      setLanguage, 
      t, 
      isRTL: language.rtl 
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
```

---

### 4.8 Task 1.7: Copy Language JSON Files

Copy existing JSON language files to `public/locales/`:
```
public/
└── locales/
    ├── en.json
    ├── sk.json
    ├── de.json
    ├── fr.json
    └── ... (all 30+ files)
```

---

### 4.9 Phase 1 Checklist

Before moving to Phase 2:

- [ ] GitHub repository created with `main` and `dev` branches
- [ ] React + TypeScript + Tailwind project initialized
- [ ] Folder structure matches BRD spec
- [ ] Vercel connected and auto-deploying
- [ ] Basic routing working
- [ ] Language context implemented
- [ ] JSON translation files in place
- [ ] App runs locally (`npm run dev`)
- [ ] App deploys successfully to Vercel

**Commit and merge:**
```bash
git add .
git commit -m "Phase 1 complete: Foundation setup"
git push origin dev
# Create PR, review, merge to main
```

---

## 5. Phase 2: Core Pages

### 5.1 Phase 2 Overview

**Duration:** Week 3-4  
**Goal:** Build Homepage, Memorandum, Transcript pages with navigation

**Dependencies:**
- [ ] Phase 1 complete
- [ ] Language JSON files available

---

### 5.2 Task 2.1: Build Layout Components

**Header, Footer, Navigation** - See BRD Section 5.1 for component structure.

Key requirements:
- Responsive navigation (hamburger menu on mobile)
- Language selector in header
- Dark theme styling per BRD Section 9.1

---

### 5.3 Task 2.2: Build Homepage

Key sections:
- Hero section with powerful imagery
- "The Evidence" cards for exhibits A, B, C, D
- Doctor clips preview/carousel (placeholder until Phase 4)
- "Listen to the Story" CTA
- Language selector prominent

---

### 5.4 Task 2.3: Build Memorandum Page

Requirements:
- Display all 9 sections from translation JSON
- Audio player integration point (placeholder until Phase 4)
- Smooth scrolling between sections
- Section navigation sidebar (optional)

---

### 5.5 Task 2.4: Build Transcript Page

Requirements:
- Display all 11 sections from translation JSON
- Lyrics-style formatting
- Audio player integration point (placeholder until Phase 4)

---

### 5.6 Task 2.5: RTL Support

For Arabic, Hebrew, Farsi, Urdu:
- Test layout flipping
- Ensure text alignment correct
- Navigation works in reverse

---

### 5.7 Phase 2 Checklist

- [ ] Header component with navigation
- [ ] Footer component
- [ ] Language selector working
- [ ] Homepage built and styled
- [ ] Memorandum page displaying content
- [ ] Transcript page displaying content
- [ ] All text coming from translation files
- [ ] RTL layout working for supported languages
- [ ] Responsive on mobile

---

## 6. Phase 3: Galleries

### 6.1 Phase 3 Overview

**Duration:** Week 5-6  
**Goal:** Build gallery components for all 4 exhibits

**Dependencies:**
- [ ] Phase 2 complete
- [ ] Image optimization complete (or in progress)

---

### 6.2 Gallery Implementation Tasks

- [ ] Task 3.1: Build ExhibitGallery component
- [ ] Task 3.2: Implement lazy loading
- [ ] Task 3.3: Build Lightbox modal
- [ ] Task 3.4: Add pagination (50 per page)
- [ ] Task 3.5: Add category filtering for Exhibit D
- [ ] Task 3.6: Connect to CDN image URLs
- [ ] Task 3.7: Add swipe navigation for mobile

---

### 6.3 Phase 3 Checklist

- [ ] All 4 exhibit pages working
- [ ] Images loading from CDN
- [ ] Lazy loading implemented
- [ ] Lightbox modal functional
- [ ] Pagination working
- [ ] Mobile swipe working
- [ ] Performance acceptable (<2s gallery load)

---

## 7. Phase 4: Audio & Video

### 7.1 Phase 4 Overview

**Duration:** Week 7-8  
**Goal:** Audio player for TTS, Doctor video clips section

**Dependencies:**
- [ ] Phase 3 complete
- [ ] TTS audio files generated (run generate_audio.py script from Section 3.4)
- [ ] Video clips prepared

**Reference:** PASC Region J website has working audio player and TTS. Use as reference.

---

### 7.2 Audio Implementation Tasks

**Static Audio (Pre-generated MP3s):**
- [ ] Task 4.1: Run OpenAI TTS script to generate memorandum/transcript MP3s
- [ ] Task 4.2: Upload MP3s to Cloudflare R2
- [ ] Task 4.3: Build AudioPlayer component
- [ ] Task 4.4: Implement playback controls (play/pause, speed, progress)
- [ ] Task 4.5: Add audio to Memorandum page
- [ ] Task 4.6: Add audio to Transcript page
- [ ] Task 4.7: Persist playback position (localStorage)
- [ ] Task 4.8: Handle mobile background playback

---

### 7.3 Video Implementation Tasks

- [ ] Task 4.7: Build DoctorClips section
- [ ] Task 4.8: Build VideoCard component
- [ ] Task 4.9: Build VideoModal for playback
- [ ] Task 4.10: Add "Watch Full Video" YouTube links
- [ ] Task 4.11: Populate with prepared clips

---

### 7.4 Phase 4 Checklist

- [ ] Audio player working on Memorandum page
- [ ] Audio player working on Transcript page
- [ ] Speed control working (0.75x, 1x, 1.25x, 1.5x)
- [ ] Progress persists across sessions
- [ ] Doctor clips section on homepage
- [ ] Video modal plays clips
- [ ] YouTube links working
- [ ] All prepared clips integrated

---

## 8. Phase 5: AI Health Assistant

### 8.1 Phase 5 Overview

**Duration:** Week 9-11  
**Goal:** AI chatbot with voice input, knowledge base

**Dependencies:**
- [ ] Phase 4 complete
- [ ] Knowledge base markdown files prepared
- [ ] OpenAI API key obtained

---

### 8.2 Backend Setup Tasks

- [ ] Task 5.1: Create Python FastAPI project
- [ ] Task 5.2: Set up ChromaDB for vector storage
- [ ] Task 5.3: Embed knowledge base markdown files
- [ ] Task 5.4: Implement /api/chat endpoint
- [ ] Task 5.5: Implement /api/voice endpoint (Whisper - voice input)
- [ ] Task 5.6: Implement /api/speak endpoint (TTS - read aloud)
- [ ] Task 5.7: Deploy to Railway.app
- [ ] Task 5.8: Configure CORS

**Reference:** Copy /api/speak implementation from PASC Region J backend.

---

### 8.3 Frontend Integration Tasks

**Chat Panel UI:**
- [ ] Task 5.9: Build AIAssistant floating button
- [ ] Task 5.10: Build ChatPanel slide-out with header
- [ ] Task 5.11: Add "Multilingual" subtitle in header
- [ ] Task 5.12: Build ChatMessage component (with avatar)
- [ ] Task 5.13: Build ChatInput with mic button

**Voice Features:**
- [ ] Task 5.14: Implement voice recording (MediaRecorder API)
- [ ] Task 5.15: Implement TTS playback (call /api/speak, play MP3)
- [ ] Task 5.16: **TTS DEFAULT ON** - speaks responses automatically
- [ ] Task 5.17: Add speaker toggle icon (🔊/🔇) in header
- [ ] Task 5.18: Avatar pulses/animates while TTS speaking

**Actions & Integration:**
- [ ] Task 5.19: Connect to backend API
- [ ] Task 5.20: Add action buttons in responses (navigate, video, etc.)
- [ ] Task 5.21: Video action buttons link to clips + YouTube
- [ ] Task 5.22: Add medical disclaimer at bottom

**Reference:** Match PASC Region J chat panel UI exactly.

---

### 8.4 Phase 5 Checklist

**Backend:**
- [ ] Backend deployed to Railway
- [ ] /api/chat working
- [ ] /api/voice working (Whisper - voice input)
- [ ] /api/speak working (TTS - read aloud)

**UI:**
- [ ] Chat panel UI matches PASC reference
- [ ] "Multilingual" subtitle visible
- [ ] Speaker icon in header
- [ ] Avatar animation while speaking
- [ ] Text input working
- [ ] Voice input working (mic button)

**TTS Behavior:**
- [ ] TTS speaks responses BY DEFAULT (on open)
- [ ] User can mute via speaker icon
- [ ] Mute state persists (localStorage)
- [ ] Avatar pulses while speaking

**Knowledge & Responses:**
- [ ] Knowledge base queries returning relevant results
- [ ] Video recommendations working ("Which video about sugar?")
- [ ] Action buttons: [Watch Clip] [Full YouTube] [View Exhibit]
- [ ] Doctor attribution appearing in responses
- [ ] Medical disclaimer displayed

**Quality:**
- [ ] Rate limiting implemented
- [ ] Error handling graceful
- [ ] Multilingual working (test Hebrew, Polish, Slovak)

---

## 9. Phase 6: Cinematic Intro

### 9.1 Phase 6 Overview

**Duration:** Week 12-13  
**Goal:** Dramatic intro experience before main site

**Dependencies:**
- [ ] Phase 5 complete
- [ ] Sora video generated (or fallback ready)

---

### 9.2 Intro Implementation Tasks

- [ ] Task 6.1: Build IntroExperience wrapper component
- [ ] Task 6.2: Build IntroVideo with preloading
- [ ] Task 6.3: Build EnterButton with animation
- [ ] Task 6.4: Implement skip functionality
- [ ] Task 6.5: Add localStorage check for returning visitors
- [ ] Task 6.6: Handle mobile autoplay (muted → tap to unmute)
- [ ] Task 6.7: Add audio (heartbeat, music, or voice)
- [ ] Task 6.8: Build fallback for slow connections
- [ ] Task 6.9: Smooth transition to main app

---

### 9.3 Phase 6 Checklist

- [ ] Intro video plays on first visit
- [ ] Enter button works
- [ ] Skip button works
- [ ] Returning visitors bypass intro
- [ ] Mobile autoplay handled
- [ ] Fallback working
- [ ] Transition smooth
- [ ] Audio working (if applicable)

---

## 10. Phase 7: Polish & Launch

### 10.1 Phase 7 Overview

**Duration:** Week 14-16  
**Goal:** Optimization, testing, SEO, launch

---

### 10.2 Polish Tasks

**Performance:**
- [ ] Task 7.1: Run Lighthouse audit
- [ ] Task 7.2: Optimize bundle size
- [ ] Task 7.3: Add loading skeletons
- [ ] Task 7.4: Verify lazy loading working

**SEO:**
- [ ] Task 7.5: Add meta tags per page
- [ ] Task 7.6: Add Open Graph tags
- [ ] Task 7.7: Add JSON-LD structured data
- [ ] Task 7.8: Create sitemap.xml
- [ ] Task 7.9: Create robots.txt

**Analytics:**
- [ ] Task 7.10: Add Google Analytics
- [ ] Task 7.11: Add event tracking for key actions

**Testing:**
- [ ] Task 7.12: Test all 30+ languages
- [ ] Task 7.13: Test RTL layouts
- [ ] Task 7.14: Test on mobile devices
- [ ] Task 7.15: Test on different browsers
- [ ] Task 7.16: Test audio playback
- [ ] Task 7.17: Test AI assistant
- [ ] Task 7.18: Test intro experience

**Accessibility:**
- [ ] Task 7.19: Keyboard navigation audit
- [ ] Task 7.20: Screen reader testing
- [ ] Task 7.21: Color contrast check

---

### 10.3 Launch Tasks

- [ ] Task 7.22: Final code review
- [ ] Task 7.23: Update DNS to point to Vercel
- [ ] Task 7.24: Verify SSL certificate
- [ ] Task 7.25: Test production build
- [ ] Task 7.26: Announce launch!

---

### 10.4 Launch Checklist

- [ ] Lighthouse Performance > 90
- [ ] Lighthouse Accessibility > 95
- [ ] All languages working
- [ ] All features working
- [ ] No console errors
- [ ] Mobile experience smooth
- [ ] AI assistant responding
- [ ] Analytics tracking
- [ ] Domain configured
- [ ] SSL working

---

## 11. Deployment Guide

### 11.1 Frontend Deployment (Vercel)

Already configured in Phase 1. For updates:

```bash
# Merge to main triggers auto-deploy
git checkout main
git merge dev
git push origin main
```

**Environment Variables in Vercel:**
```
VITE_API_URL=https://api.thecuretheyhid.com
VITE_AI_API_URL=https://thecuretheyhid-ai.up.railway.app
VITE_GA_TRACKING_ID=G-XXXXXXXXXX
```

---

### 11.2 AI Backend Deployment (Railway)

**Step 1: Create Railway Project**
1. Go to https://railway.app
2. New Project → Deploy from GitHub repo
3. Select the `ai-backend` folder (or separate repo)

**Step 2: Configure**
- Build Command: `pip install -r requirements.txt`
- Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`

**Step 3: Environment Variables**
```
OPENAI_API_KEY=sk-...
ALLOWED_ORIGINS=https://thecuretheyhid.com
CHROMA_PERSIST_DIR=/app/chroma_db
```

**Step 4: Deploy**
Railway auto-deploys on push to connected branch.

---

### 11.3 Domain Configuration

**Vercel Custom Domain:**
1. Go to Vercel project settings → Domains
2. Add `thecuretheyhid.com`
3. Update DNS:
   - A Record: `76.76.21.21`
   - Or CNAME: `cname.vercel-dns.com`

**Railway Custom Domain (optional):**
1. Project settings → Domains
2. Add subdomain: `ai.thecuretheyhid.com`
3. Update DNS with provided values

---

### 11.4 GitHub Actions (Optional)

While Vercel and Railway auto-deploy on push, you can add GitHub Actions for additional CI tasks (linting, testing):

**.github/workflows/ci.yml:**
```yaml
name: CI

on:
  push:
    branches: [main, dev]
  pull_request:
    branches: [main]

jobs:
  lint-and-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Lint
        run: npm run lint
      
      - name: Type check
        run: npm run type-check
      
      - name: Build
        run: npm run build
        
      # Vercel auto-deploys after this passes
```

**Note:** This runs checks BEFORE Vercel deploys. If lint/build fails, the commit is flagged but Vercel may still deploy (configure branch protection to require checks).

---

## 12. Maintenance & Updates

### 12.1 Version Management

**After each merged phase:**
1. Update version number in `package.json`
2. Update version in app footer (if displayed)
3. Update BRD document version if specs changed
4. Tag release in Git:
```bash
git tag -a v1.0.0 -m "Phase 1 complete"
git push origin v1.0.0
```

**Versioning Convention:**
- `v1.x.x` = Phase 1-3 (Foundation, Pages, Galleries)
- `v2.x.x` = Phase 4-5 (Audio/Video, AI Assistant)
- `v3.x.x` = Phase 6-7 (Intro, Launch)
- Increment minor version for features, patch for fixes

### 12.2 Adding New Content

**New Doctor Clip:**
1. Create/edit clip (screen recording or video editing)
2. Generate thumbnail
3. Upload to `/videos/clips/` on CDN
4. Update database/JSON with metadata
5. Deploy

**New Knowledge Base Content:**
1. Create/update markdown file in `/knowledge/`
2. Re-run ChromaDB embedding
3. Redeploy AI backend

**New Language:**
1. Create translation JSON file
2. Add to supported languages array
3. Test thoroughly
4. Deploy

### 12.3 Monitoring

**Uptime Monitoring (Recommended - Free):**
| Service | Purpose | Link |
|---------|---------|------|
| **UptimeRobot** | Ping endpoints every 5 min, alert on downtime | https://uptimerobot.com |
| **Healthchecks.io** | Cron job monitoring, alert if tasks fail | https://healthchecks.io |

Set up monitors for:
- `https://thecuretheyhid.com` (frontend)
- `https://your-app.up.railway.app/api/health` (AI backend)

**Check Weekly:**
- [ ] Railway logs for AI backend errors
- [ ] Vercel analytics for traffic
- [ ] OpenAI usage dashboard for costs
- [ ] User feedback (thumbs up/down)
- [ ] UptimeRobot dashboard for any downtime alerts

**Check Monthly:**
- [ ] Lighthouse scores
- [ ] AI response quality
- [ ] Knowledge base accuracy

---

## Appendix: Quick Reference

### A. Useful Commands

```bash
# Local development
npm run dev                    # Start frontend
uvicorn main:app --reload     # Start AI backend

# Build
npm run build                 # Build frontend
npm run preview               # Preview build

# Git workflow
git checkout -b feature/name  # New feature branch
git push origin feature/name  # Push feature
# Create PR on GitHub
```

### B. Key Files Reference

| File | Purpose |
|------|---------|
| `src/App.tsx` | Main app, routing |
| `src/context/LanguageContext.tsx` | Language state |
| `src/services/aiService.ts` | AI backend calls |
| `public/locales/*.json` | Translations |
| `ai-backend/main.py` | AI API entry |
| `ai-backend/knowledge/*.md` | AI knowledge base |

### C. Troubleshooting

| Issue | Solution |
|-------|----------|
| CORS errors | Check ALLOWED_ORIGINS in Railway env |
| Translations not loading | Check JSON file path and format |
| Voice input not working | Check mic permissions, HTTPS required |
| Images not loading | Check CDN URLs, CORS settings |
| AI not responding | Check Railway logs, API key validity |

---

**Document Prepared By:** Claude (AI Assistant)  
**For:** Rastislav Toscak (IronRUST)  
**Companion To:** TheCureTheyHid_BRD_v2.4.md  
**Status:** Ready for Use

---

*"Now you know WHAT to build AND HOW to build it. Let's go!"* 🚀

# Session Handoff: TheCureTheyHid.com
## For Next Session - Knowledge Base Building

**Date:** January 1, 2026  
**Project:** TheCureTheyHid.com React Rebuild  
**Owner:** Rasti (IronRUST)

---

## 📋 What's Been Completed

### Documentation (DONE ✅)

| Document | Version | Description |
|----------|---------|-------------|
| **BRD** | v2.8 FINAL | Business Requirements - WHAT we're building |
| **Implementation Guide** | v1.6 FINAL | Step-by-step HOW to build it |

**Both documents attached to this session.**

### Key Decisions Made:
- **Tech Stack:** React + TypeScript + Tailwind + MySQL + Railway (AI backend)
- **TTS:** OpenAI TTS (NOT ElevenLabs) - one vendor for everything
- **AI Stack:** GPT-4o-mini + Whisper + TTS (all OpenAI)
- **Languages:** Website UI = 30+ languages, AI Chatbot = unlimited (50-100+)
- **TTS Behavior:** ON by default, user can mute
- **Reference Implementation:** PASC Region J website (pascregionj.com) - has working AI assistant with TTS

---

## 🎯 NEXT STEP: Build the Knowledge Base

The AI assistant needs knowledge to answer questions. This is content preparation work.

### Knowledge Base Structure Needed:

```
/knowledge/
├── site/
│   ├── memorandum_en.md          # Full memorandum content
│   ├── memorandum_sk.md          # Slovak translation  
│   ├── transcript_en.md          # Song lyrics/transcript
│   ├── transcript_sk.md          # Slovak translation
│   ├── exhibits.md               # Exhibit A/B/C/D descriptions
│   ├── site_structure.md         # What's on the site
│   ├── faq.md                    # Common questions
│   └── about_ironrust.md         # Rasti's story
│
├── doctors/
│   ├── lustig_overview.md        # Dr. Lustig teachings
│   ├── lustig_sugar.md           # Deep dive: sugar/fructose
│   ├── bikman_overview.md        # Dr. Bikman teachings
│   ├── bikman_insulin.md         # Deep dive: insulin
│   ├── hyman_overview.md         # Dr. Hyman teachings
│   ├── seyfried_overview.md      # Dr. Seyfried teachings
│   └── means_overview.md         # Casey & Calley Means
│
└── videos/
    └── video_catalog.md          # ALL videos with YouTube URLs, topics, timestamps
```

### What the Knowledge Base Enables:

| User Question | AI Uses | Response |
|---------------|---------|----------|
| "What is this website about?" | site/about_ironrust.md | Explains Rasti's health transformation |
| "Which doctor talks about sugar?" | doctors/lustig_*.md | Recommends Dr. Lustig + video links |
| "What should I avoid eating?" | doctors/*.md + exhibits.md | Cites multiple doctors + links to Exhibit D |
| "Show me a video about insulin" | videos/video_catalog.md | Recommends Dr. Bikman's clips |

### Priority Order for Knowledge Building:

1. **Site content first** (memorandum, transcript, exhibits) - Rasti has this
2. **Video catalog** - Document all YouTube videos with topics/timestamps
3. **Doctor overviews** - Summary of each doctor's key teachings
4. **Deep dive files** - Detailed content per topic

---

## 🔗 Reference: PASC Region J

Rasti's son's website (pascregionj.com) has:
- Working AI assistant
- Whisper voice input
- TTS voice output (default ON)
- Multilingual support
- Action buttons in responses

**Use as reference for UI and behavior.**

---

## 📁 Attached Documents

1. **TheCureTheyHid_BRD_v2.8_FINAL.md** - Full requirements
2. **TheCureTheyHid_Implementation_Guide_v1.6_FINAL.md** - Build instructions

---

## 🚀 Session Goal

**Build the AI Knowledge Base markdown files** so the AI assistant can:
- Answer health questions with doctor attributions
- Recommend specific videos by topic
- Navigate users to exhibits and content
- Explain the site and Rasti's story
- Respond in any language (knowledge in English, AI translates)

---

*"The documentation is done. Now we feed the AI its brain."* 🧠

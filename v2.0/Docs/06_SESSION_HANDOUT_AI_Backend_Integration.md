# SESSION HANDOUT: AI Backend Integration for React Frontend
## Project: TheCureTheyHid.com

**Date:** January 2026
**Handoff From:** Knowledge Base & AI Backend Session
**Purpose:** Connect React frontend to AI Backend

---

## ✅ WHAT'S BEEN BUILT

### Knowledge Base (Complete)
- **750+ MD files** vectorized into ChromaDB
- **19,706 searchable chunks**
- Cross-referenced across 6 doctors + song
- Location: `C:\projects\GitHub\The_Cure_They_Hid\v2.0\chroma_db\`

### AI Backend (Complete)
- **FastAPI application**
- **3 API endpoints** ready
- **Location:** `C:\projects\GitHub\The_Cure_They_Hid\v2.0\backend\`

---

## 🔌 API ENDPOINTS

### Base URL
- **Local:** `http://localhost:8000`
- **Production:** (Deploy to Railway.app - TBD)

---

### POST /api/chat
**Purpose:** Main chat endpoint - RAG search + AI response

**Request:**
```typescript
interface ChatRequest {
  message: string;      // User's question
  language: string;     // "en", "sk", "de", etc.
}
```

**Response:**
```typescript
interface ChatResponse {
  response: string;     // AI-generated answer with citations
  sources: Source[];    // Array of source documents used
}

interface Source {
  file: string;         // e.g., "RL_01_BITTER_TRUTH.md"
  content: string;      // Preview of matched content
}
```

**Example:**
```typescript
// Request
const response = await fetch('http://localhost:8000/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    message: "What does Lustig say about fructose?",
    language: "en"
  })
});

// Response
{
  "response": "Dr. Robert Lustig explains that fructose is metabolized exclusively in the liver, similar to alcohol...\n\n🎬 **Video:** RL_07 @ 15:32\n📖 **Book:** Metabolical, Chapter 4\n\n⚠️ Educational content only, not medical advice.",
  "sources": [
    {
      "file": "YT/Robert_Lustig/RL_07_Sugar_THE_BITTER_TRUTH.md",
      "content": "Fructose is metabolized only in the liver..."
    },
    {
      "file": "M4B_Books/RL_Book_Metabolical/Chapter_04.md", 
      "content": "The liver processes fructose through..."
    }
  ]
}
```

---

### POST /api/voice
**Purpose:** Transcribe voice input to text (Whisper)

**Request:**
```typescript
// FormData with audio file
const formData = new FormData();
formData.append('file', audioBlob, 'recording.webm');

const response = await fetch('http://localhost:8000/api/voice', {
  method: 'POST',
  body: formData
});
```

**Response:**
```typescript
interface VoiceResponse {
  transcription: string;  // Transcribed text
}
```

---

### POST /api/speak
**Purpose:** Convert text to speech (TTS)

**Request:**
```typescript
interface SpeakRequest {
  text: string;         // Text to speak
  voice?: string;       // "nova", "alloy", "echo", etc. (default: "nova")
}
```

**Response:**
- Audio stream (MP3)
- Content-Type: `audio/mpeg`

**Example:**
```typescript
const response = await fetch('http://localhost:8000/api/speak', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    text: "Dr. Lustig explains that fructose damages the liver.",
    voice: "nova"
  })
});

// Response is audio blob
const audioBlob = await response.blob();
const audioUrl = URL.createObjectURL(audioBlob);
const audio = new Audio(audioUrl);
audio.play();
```

---

### GET /health
**Purpose:** Health check

**Response:**
```json
{
  "status": "healthy",
  "chroma_db_loaded": true,
  "document_count": 19706
}
```

---

## 🎨 REACT COMPONENT EXAMPLE

```tsx
// components/AI/ChatPanel.tsx
import { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  sources?: Source[];
}

interface Source {
  file: string;
  content: string;
}

export function ChatPanel() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState('en');

  const sendMessage = async () => {
    if (!input.trim()) return;
    
    // Add user message
    setMessages(prev => [...prev, { role: 'user', content: input }]);
    setLoading(true);
    
    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input, language })
      });
      
      const data = await response.json();
      
      // Add assistant message
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: data.response,
        sources: data.sources
      }]);
    } catch (error) {
      console.error('Chat error:', error);
    } finally {
      setLoading(false);
      setInput('');
    }
  };

  const speakResponse = async (text: string) => {
    const response = await fetch(`${API_URL}/api/speak`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, voice: 'nova' })
    });
    
    const audioBlob = await response.blob();
    const audioUrl = URL.createObjectURL(audioBlob);
    const audio = new Audio(audioUrl);
    audio.play();
  };

  return (
    <div className="chat-panel">
      {/* Messages */}
      <div className="messages">
        {messages.map((msg, i) => (
          <div key={i} className={`message ${msg.role}`}>
            <p>{msg.content}</p>
            {msg.role === 'assistant' && (
              <>
                <button onClick={() => speakResponse(msg.content)}>
                  🔊 Listen
                </button>
                {msg.sources && (
                  <div className="sources">
                    <h4>Sources:</h4>
                    {msg.sources.map((src, j) => (
                      <p key={j}>📄 {src.file}</p>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        ))}
        {loading && <div className="loading">Thinking...</div>}
      </div>
      
      {/* Input */}
      <div className="input-area">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyPress={e => e.key === 'Enter' && sendMessage()}
          placeholder="Ask about metabolic health..."
        />
        <button onClick={sendMessage} disabled={loading}>
          Send
        </button>
      </div>
    </div>
  );
}
```

---

## 🚀 HOW TO RUN LOCALLY

### Start Backend:
```bash
cd C:\projects\GitHub\The_Cure_They_Hid\v2.0\backend
uvicorn app.main:app --reload --port 8000
```

### Frontend .env:
```
VITE_API_URL=http://localhost:8000
```

### Test Backend (No Frontend):
Open http://localhost:8000/docs for Swagger UI

---

## 📁 BACKEND FILE STRUCTURE

```
C:\projects\GitHub\The_Cure_They_Hid\v2.0\backend\
├── app/
│   ├── __init__.py
│   ├── main.py              # FastAPI app entry
│   ├── config.py            # Settings & system prompt
│   ├── models/
│   │   └── schemas.py       # Pydantic models
│   ├── routers/
│   │   ├── chat.py          # /api/chat
│   │   ├── voice.py         # /api/voice
│   │   └── speak.py         # /api/speak
│   └── services/
│       ├── rag_service.py   # ChromaDB search
│       └── openai_service.py # OpenAI calls
├── requirements.txt
├── .env                     # Has OPENAI_API_KEY
├── .env.example
└── README.md
```

---

## 🔧 SYSTEM PROMPT (What AI Knows)

The AI is configured as a health knowledge assistant with:
- Access to 6 doctors' content (Lustig, Hyman, Bikman, Seyfried, Casey & Calley Means)
- Citation format: 🎬 Video, 📖 Book, 🎵 Song
- Responds in user's language
- Always ends with medical disclaimer

---

## ⚡ CORS

Backend has CORS enabled for all origins (development). 
For production, update `app/main.py` to restrict to your domain.

---

## 📊 KNOWLEDGE BASE STATS

| Metric | Value |
|--------|-------|
| Total Documents | 747 |
| Total Chunks | 19,706 |
| ChromaDB Size | 153 MB |
| Doctors | 6 |
| YouTube Videos | ~70 |
| Book Chapters | ~350 |
| Recipes | 111 |

---

## 🎯 INTEGRATION CHECKLIST

- [ ] Backend running on localhost:8000
- [ ] Frontend VITE_API_URL pointing to backend
- [ ] ChatPanel component created
- [ ] /api/chat working
- [ ] /api/voice working (optional)
- [ ] /api/speak working (optional)
- [ ] Sources displayed in UI
- [ ] "Listen" button plays TTS
- [ ] Loading states handled
- [ ] Error handling added
- [ ] Medical disclaimer visible

---

## 🌐 DEPLOYMENT (Next Step)

**Backend:** Deploy to Railway.app
```bash
cd backend
railway init
railway up
```

**Frontend:** Deploy to Vercel
```bash
cd react
vercel
```

Update frontend VITE_API_URL to Railway production URL.

---

**END OF HANDOUT**

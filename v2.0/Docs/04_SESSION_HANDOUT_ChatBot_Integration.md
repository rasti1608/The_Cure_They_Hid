# SESSION HANDOUT: ChatBot Integration
## Project: TheCureTheyHid.com - React Frontend

**Date:** January 2026
**Handoff From:** Knowledge Base & AI Backend Session
**Purpose:** Integrate AI Chat into React Frontend

---

## ✅ WHAT'S READY

### Backend (COMPLETE & RUNNING)
- **Location:** `C:\projects\GitHub\The_Cure_They_Hid\v2.0\backend\`
- **Local URL:** `http://localhost:8002`
- **Swagger Docs:** `http://localhost:8002/docs`
- **Knowledge Base:** 19,706 searchable chunks from 750+ files
- **Doctors:** Lustig, Hyman, Bikman, Seyfried, Casey & Calley Means

### What's Been Built
- ✅ ChromaDB vectorized knowledge base
- ✅ FastAPI backend with 3 endpoints
- ✅ Response types: brief, detailed, comprehensive
- ✅ YouTube deep links in responses
- ✅ Multilingual support (responds in user's language)
- ✅ Source citations with relevance scores

---

## 🔌 API ENDPOINT

### POST /api/chat

**URL:** `http://localhost:8002/api/chat`

**Request:**
```typescript
interface ChatRequest {
  message: string;        // User's question
  language: string;       // "en", "sk", "ar", "he", etc. - USE SITE'S CURRENT LANGUAGE
  response_type: string;  // "brief" | "detailed" | "comprehensive"
}
```

**Response:**
```typescript
interface ChatResponse {
  response: string;       // AI answer with YouTube links, citations, disclaimer
  sources: Source[];      // Array of sources used
  tokens_used: number;    // Token count for monitoring
}

interface Source {
  content: string;        // Preview of matched content
  source: string;         // File name (e.g., "TS_09_Thomas_Seyfried...")
  relevance_score: number; // 0-1 relevance score
}
```

---

## 🎛️ RESPONSE TYPES (User Must Choose)

| Type | Description | Use Case |
|------|-------------|----------|
| `brief` | 2-3 sentences, direct answer only | Quick facts, mobile users |
| `detailed` | Full explanation with sources (DEFAULT) | Normal questions |
| `comprehensive` | Deep dive, multiple sources, TTS-friendly | Learning, research |

**UI Requirement:** User must be able to select response type BEFORE asking question.

Suggested UI:
```
┌─────────────────────────────────────┐
│ [Brief] [Detailed] [Comprehensive]  │  ← Toggle buttons or dropdown
├─────────────────────────────────────┤
│ Ask a health question...        🎤  │
└─────────────────────────────────────┘
```

---

## 🌍 LANGUAGE SUPPORT (Critical)

**DO NOT hardcode language to "en".**

The AI responds in whatever language the user asks in. The `language` parameter helps the AI know the preferred language.

**Implementation:**
```typescript
// Get from site's language context
const { language } = useLanguage(); // or however your i18n is set up

// Send to API
const response = await fetch(`${API_URL}/api/chat`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    message: userInput,
    language: language.code,  // "en", "sk", "de", "ar", etc.
    response_type: selectedType
  })
});
```

**Supported Languages:** All 30+ languages on the site, including RTL (Arabic, Hebrew)

---

## 💻 IMPLEMENTATION CODE

### ChatPanel.tsx (Example)
```typescript
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8002';

type ResponseType = 'brief' | 'detailed' | 'comprehensive';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  sources?: Source[];
}

interface Source {
  content: string;
  source: string;
  relevance_score: number;
}

export function ChatPanel() {
  const { language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [responseType, setResponseType] = useState<ResponseType>('detailed');

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    
    // Add user message
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          language: language.code,  // Use site's current language
          response_type: responseType
        })
      });

      if (!response.ok) throw new Error('API error');

      const data = await response.json();

      // Add assistant message
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: data.response,
        sources: data.sources
      }]);

    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Sorry, something went wrong. Please try again.'
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-panel">
      {/* Response Type Selector */}
      <div className="response-type-selector">
        {(['brief', 'detailed', 'comprehensive'] as ResponseType[]).map(type => (
          <button
            key={type}
            onClick={() => setResponseType(type)}
            className={responseType === type ? 'active' : ''}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="messages">
        {messages.map((msg, i) => (
          <div key={i} className={`message ${msg.role}`}>
            <div className="content">{msg.content}</div>
            {msg.sources && msg.sources.length > 0 && (
              <div className="sources">
                <strong>Sources:</strong>
                {msg.sources.map((src, j) => (
                  <div key={j} className="source">
                    📄 {src.source}
                  </div>
                ))}
              </div>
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
          placeholder="Ask a health question..."
          disabled={loading}
        />
        <button onClick={sendMessage} disabled={loading || !input.trim()}>
          Send
        </button>
      </div>
    </div>
  );
}
```

---

## ⚙️ ENVIRONMENT SETUP

### Frontend .env
```
VITE_API_URL=http://localhost:8002
```

### Start Backend (if not running)
```bash
cd C:\projects\GitHub\The_Cure_They_Hid\v2.0\backend
uvicorn app.main:app --reload --port 8002
```

---

## 🧪 TEST QUERIES

Test with different languages and response types:

**English:**
```json
{"message": "What does Lustig say about fructose?", "language": "en", "response_type": "brief"}
{"message": "Explain insulin resistance", "language": "en", "response_type": "detailed"}
{"message": "Tell me everything about cancer and metabolism", "language": "en", "response_type": "comprehensive"}
```

**Slovak:**
```json
{"message": "Čo hovorí Lustig o fruktóze?", "language": "sk", "response_type": "detailed"}
```

**German:**
```json
{"message": "Was sagt Bikman über Insulin?", "language": "de", "response_type": "detailed"}
```

**Arabic (RTL):**
```json
{"message": "ما رأي الدكتور لوستيج في السكر؟", "language": "ar", "response_type": "detailed"}
```

---

## 📋 INTEGRATION CHECKLIST

### Must Have (This Session)
- [ ] API_URL configured in .env
- [ ] Response type selector (brief/detailed/comprehensive)
- [ ] Language passed from site context (NOT hardcoded)
- [ ] User message displayed
- [ ] AI response displayed
- [ ] Loading state while waiting
- [ ] Error handling

### Nice to Have (Later)
- [ ] Sources expandable/collapsible
- [ ] YouTube links clickable
- [ ] Copy response button
- [ ] Clear chat button
- [ ] Message timestamps

### Future (Separate Session)
- [ ] Voice input (Whisper) - POST /api/voice
- [ ] Text-to-speech (TTS) - POST /api/speak
- [ ] Conversation history
- [ ] Suggested questions

---

## 🚨 IMPORTANT NOTES

1. **CORS is enabled** - Backend accepts requests from any origin (dev mode)

2. **No authentication** - API is open for now

3. **Response includes disclaimer** - Every response ends with medical disclaimer

4. **YouTube links in response** - The AI includes YouTube deep links like:
   `🎬 https://youtube.com/watch?v=VIDEO_ID`

5. **RTL languages work** - Arabic, Hebrew responses will be in those languages

---

## 📁 BACKEND FILES (Reference Only)

```
C:\projects\GitHub\The_Cure_They_Hid\v2.0\backend\
├── app/
│   ├── main.py              # FastAPI entry
│   ├── config.py            # Settings, system prompt
│   ├── models/schemas.py    # Request/Response models
│   ├── routers/
│   │   ├── chat.py          # POST /api/chat
│   │   ├── voice.py         # POST /api/voice (Whisper)
│   │   └── speak.py         # POST /api/speak (TTS)
│   └── services/
│       ├── rag_service.py   # ChromaDB + context building
│       └── openai_service.py # GPT calls
├── requirements.txt
└── .env                     # OPENAI_API_KEY configured
```

---

## 🎯 SUCCESS CRITERIA

After integration, you should be able to:

1. Open chat panel
2. Select "Brief", "Detailed", or "Comprehensive"
3. Type question in ANY language
4. See AI response in SAME language
5. See sources listed
6. See YouTube links in response
7. See medical disclaimer at end

---

**END OF HANDOFF**

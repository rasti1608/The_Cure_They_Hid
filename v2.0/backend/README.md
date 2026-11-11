# TheCureTheyHid.com - AI Backend

FastAPI backend providing RAG-powered health knowledge assistance with voice capabilities.

## Features

- **POST /api/chat** - RAG-enhanced chat with GPT-4o-mini
- **POST /api/voice** - Audio transcription with Whisper
- **POST /api/speak** - Text-to-speech with OpenAI TTS

## Knowledge Base

The AI assistant is powered by a ChromaDB vector store containing research from:
- Dr. Robert Lustig (Metabolical, Fat Chance)
- Dr. Ben Bikman (Why We Get Sick)
- Dr. Casey Means (Good Energy)
- Dr. Mark Hyman (The Pegan Diet)

## Quick Start

### 1. Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Configure Environment

```bash
# Copy example env file
cp .env.example .env

# Edit .env and add your OpenAI API key
OPENAI_API_KEY=sk-your-key-here
```

### 3. Run the Server

```bash
uvicorn app.main:app --reload --port 8000
```

### 4. Access the API

- API Documentation: http://localhost:8000/docs
- Health Check: http://localhost:8000/health

## API Endpoints

### POST /api/chat

Chat with the AI assistant.

**Request:**
```json
{
  "message": "What does Dr. Lustig say about fructose?",
  "conversation_history": [],
  "language": "en"
}
```

**Response:**
```json
{
  "response": "According to Dr. Lustig...",
  "sources": [
    {
      "content": "Fructose is metabolized...",
      "source": "Metabolical (Lustig)",
      "relevance_score": 0.85
    }
  ],
  "tokens_used": 450
}
```

### POST /api/voice

Transcribe audio to text.

**Request:** Multipart form with audio file
- Supported formats: webm, mp3, mp4, wav, ogg, flac, m4a
- Max size: 25MB

**Response:**
```json
{
  "transcript": "What causes insulin resistance?",
  "language": "en",
  "duration": null
}
```

### POST /api/speak

Convert text to speech.

**Request:**
```json
{
  "text": "Hello, how can I help you today?",
  "voice": "nova",
  "speed": 1.0
}
```

**Response:** MP3 audio data

**Available voices:** alloy, echo, fable, onyx, nova, shimmer

## Project Structure

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py           # FastAPI application
│   ├── config.py         # Settings and system prompt
│   ├── models/
│   │   ├── __init__.py
│   │   └── schemas.py    # Pydantic models
│   ├── routers/
│   │   ├── __init__.py
│   │   ├── chat.py       # Chat endpoint
│   │   ├── voice.py      # Voice transcription
│   │   └── speak.py      # Text-to-speech
│   └── services/
│       ├── __init__.py
│       ├── rag_service.py    # ChromaDB retrieval
│       └── openai_service.py # OpenAI API calls
├── requirements.txt
├── .env.example
└── README.md
```

## Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| OPENAI_API_KEY | Yes | - | OpenAI API key |
| CHAT_MODEL | No | gpt-4o-mini | Chat completion model |
| EMBEDDING_MODEL | No | text-embedding-3-small | Embedding model |
| WHISPER_MODEL | No | whisper-1 | Transcription model |
| TTS_MODEL | No | tts-1 | Text-to-speech model |
| TTS_VOICE | No | nova | Default TTS voice |
| RAG_TOP_K | No | 5 | Documents to retrieve |
| MAX_CONTEXT_LENGTH | No | 8000 | Max context chars |
| CHROMA_DB_PATH | No | ../chroma_db | Path to vector store |

## Development

### Run with auto-reload
```bash
uvicorn app.main:app --reload --port 8000
```

### Run in production
```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4
```

## License

Private - TheCureTheyHid.com

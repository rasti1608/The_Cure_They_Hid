"""
Pydantic models for API requests and responses.
"""
from typing import List, Optional
from pydantic import BaseModel, Field


# ============================================================================
# Chat Models
# ============================================================================

class ChatMessage(BaseModel):
    """A single chat message."""
    role: str = Field(..., description="Role: 'user' or 'assistant'")
    content: str = Field(..., description="Message content")


class ChatRequest(BaseModel):
    """Request body for chat endpoint."""
    message: str = Field(..., description="User's message", min_length=1)
    conversation_history: Optional[List[ChatMessage]] = Field(
        default=[],
        description="Previous messages in conversation"
    )
    language: Optional[str] = Field(
        default="en",
        description="Preferred response language code"
    )
    response_type: Optional[str] = Field(
        default="detailed",
        description="Response style: 'brief' (2-3 sentences), 'detailed' (default), 'comprehensive' (full explanation for TTS)"
    )


class SourceDocument(BaseModel):
    """A source document from RAG retrieval."""
    content: str = Field(..., description="Document content snippet")
    source: str = Field(..., description="Source file path or name")
    relevance_score: Optional[float] = Field(
        default=None,
        description="Similarity score"
    )


class ChatResponse(BaseModel):
    """Response from chat endpoint."""
    response: str = Field(..., description="AI assistant's response")
    sources: List[SourceDocument] = Field(
        default=[],
        description="Source documents used for response"
    )
    tokens_used: Optional[int] = Field(
        default=None,
        description="Total tokens used in request"
    )


# ============================================================================
# Voice Models (Whisper Transcription)
# ============================================================================

class VoiceResponse(BaseModel):
    """Response from voice transcription endpoint."""
    transcript: str = Field(..., description="Transcribed text from audio")
    language: Optional[str] = Field(
        default=None,
        description="Detected language"
    )
    duration: Optional[float] = Field(
        default=None,
        description="Audio duration in seconds"
    )


# ============================================================================
# Speak Models (TTS)
# ============================================================================

class SpeakRequest(BaseModel):
    """Request body for text-to-speech endpoint."""
    text: str = Field(..., description="Text to convert to speech", min_length=1)
    voice: Optional[str] = Field(
        default="nova",
        description="Voice to use: alloy, echo, fable, onyx, nova, shimmer"
    )
    speed: Optional[float] = Field(
        default=1.0,
        description="Speech speed (0.25 to 4.0)",
        ge=0.25,
        le=4.0
    )


# ============================================================================
# Health Check
# ============================================================================

class HealthResponse(BaseModel):
    """Health check response."""
    status: str = Field(..., description="Service status")
    version: str = Field(..., description="API version")
    chroma_db_loaded: bool = Field(..., description="ChromaDB status")
    document_count: Optional[int] = Field(
        default=None,
        description="Number of documents in vector store"
    )

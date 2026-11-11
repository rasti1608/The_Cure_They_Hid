"""
FastAPI Backend for TheCureTheyHid.com

A RAG-powered health knowledge assistant with voice capabilities.
"""
import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import get_settings
from app.models.schemas import HealthResponse
from app.routers import chat, voice, speak
from app.services.rag_service import get_rag_service

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s"
)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan manager - initialize services on startup."""
    logger.info("Starting TheCureTheyHid.com Backend...")

    # Initialize RAG service (load ChromaDB)
    rag_service = get_rag_service()
    if rag_service.initialize():
        doc_count = rag_service.get_document_count()
        logger.info(f"RAG service initialized with {doc_count} documents")
    else:
        logger.warning("RAG service failed to initialize - check ChromaDB path")

    yield

    logger.info("Shutting down TheCureTheyHid.com Backend...")


# Create FastAPI app
app = FastAPI(
    title="TheCureTheyHid.com API",
    description="""
    AI-powered health knowledge assistant backed by expert research on metabolic health.

    ## Features
    - **Chat**: RAG-enhanced conversations with GPT-4o-mini
    - **Voice**: Audio transcription with Whisper
    - **Speak**: Text-to-speech with OpenAI TTS

    ## Knowledge Base
    Includes research and insights from:
    - Dr. Robert Lustig (Metabolical, Fat Chance)
    - Dr. Ben Bikman (Why We Get Sick)
    - Dr. Casey Means (Good Energy)
    - Dr. Mark Hyman (The Pegan Diet)
    """,
    version="1.0.0",
    lifespan=lifespan
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:5500",
        "http://127.0.0.1:5500",
        "http://localhost:8080",
        "https://thecuretheyhid.com",
        "https://www.thecuretheyhid.com",
        "*"  # Allow all origins for development
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
settings = get_settings()
app.include_router(chat.router, prefix=settings.api_prefix, tags=["Chat"])
app.include_router(voice.router, prefix=settings.api_prefix, tags=["Voice"])
app.include_router(speak.router, prefix=settings.api_prefix, tags=["Speak"])


@app.get("/", tags=["Root"])
async def root():
    """Root endpoint - API information."""
    return {
        "name": "TheCureTheyHid.com API",
        "version": "1.0.0",
        "docs": "/docs",
        "health": "/health"
    }


@app.get("/health", response_model=HealthResponse, tags=["Health"])
async def health_check():
    """Health check endpoint."""
    rag_service = get_rag_service()
    is_loaded = rag_service._initialized
    doc_count = rag_service.get_document_count() if is_loaded else None

    return HealthResponse(
        status="healthy" if is_loaded else "degraded",
        version="1.0.0",
        chroma_db_loaded=is_loaded,
        document_count=doc_count
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )

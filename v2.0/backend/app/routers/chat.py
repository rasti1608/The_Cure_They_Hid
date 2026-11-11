"""
Chat endpoint with RAG-powered responses.
"""
import logging
from fastapi import APIRouter, HTTPException

from app.models.schemas import ChatRequest, ChatResponse, SourceDocument
from app.services.rag_service import get_rag_service
from app.services.openai_service import get_openai_service
from app.config import get_settings

logger = logging.getLogger(__name__)
router = APIRouter()


@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest) -> ChatResponse:
    """
    Process a chat message with RAG-enhanced response.

    1. Search ChromaDB for relevant context
    2. Build augmented prompt with context
    3. Generate response with GPT-4o-mini
    4. Return response with sources
    """
    try:
        settings = get_settings()
        rag_service = get_rag_service()
        openai_service = get_openai_service()

        # Step 1: Retrieve relevant context
        logger.info(f"Processing chat: {request.message[:100]}...")

        context, documents = rag_service.build_context(
            query=request.message,
            k=settings.rag_top_k,
            max_length=settings.max_context_length
        )

        # Step 2: Generate response with context
        response_text, tokens_used = openai_service.chat_completion(
            user_message=request.message,
            context=context,
            conversation_history=request.conversation_history,
            language=request.language,
            response_type=request.response_type
        )

        # Step 3: Format sources for response
        sources = [
            SourceDocument(
                content=content[:300] + "..." if len(content) > 300 else content,
                source=source,
                relevance_score=round(1 - score, 4)  # Convert distance to similarity
            )
            for content, source, score in documents
        ]

        logger.info(f"Response generated. Tokens: {tokens_used}, Sources: {len(sources)}")

        return ChatResponse(
            response=response_text,
            sources=sources,
            tokens_used=tokens_used
        )

    except Exception as e:
        logger.error(f"Chat endpoint error: {e}")
        raise HTTPException(
            status_code=500,
            detail=f"Failed to process chat request: {str(e)}"
        )

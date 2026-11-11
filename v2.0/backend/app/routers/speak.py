"""
Text-to-speech endpoint using OpenAI TTS.
"""
import logging
from fastapi import APIRouter, HTTPException
from fastapi.responses import Response

from app.models.schemas import SpeakRequest
from app.services.openai_service import get_openai_service

logger = logging.getLogger(__name__)
router = APIRouter()

# Maximum text length for TTS
MAX_TEXT_LENGTH = 4096


@router.post("/speak")
async def text_to_speech(request: SpeakRequest) -> Response:
    """
    Convert text to speech using OpenAI TTS.

    Returns MP3 audio data.

    Voices available: alloy, echo, fable, onyx, nova, shimmer
    Speed range: 0.25 to 4.0
    """
    try:
        # Validate text length
        if len(request.text) > MAX_TEXT_LENGTH:
            raise HTTPException(
                status_code=400,
                detail=f"Text too long. Maximum length is {MAX_TEXT_LENGTH} characters."
            )

        logger.info(
            f"Generating TTS: {len(request.text)} chars, "
            f"voice={request.voice}, speed={request.speed}"
        )

        # Generate audio
        openai_service = get_openai_service()
        audio_data = openai_service.text_to_speech(
            text=request.text,
            voice=request.voice,
            speed=request.speed
        )

        logger.info(f"TTS complete. Audio size: {len(audio_data)} bytes")

        # Return audio as streaming response
        return Response(
            content=audio_data,
            media_type="audio/mpeg",
            headers={
                "Content-Disposition": "inline; filename=speech.mp3",
                "Content-Length": str(len(audio_data))
            }
        )

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"TTS error: {e}")
        raise HTTPException(
            status_code=500,
            detail=f"Failed to generate speech: {str(e)}"
        )

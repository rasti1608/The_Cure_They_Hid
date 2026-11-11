"""
Voice transcription endpoint using Whisper.
"""
import logging
from fastapi import APIRouter, HTTPException, UploadFile, File

from app.models.schemas import VoiceResponse
from app.services.openai_service import get_openai_service

logger = logging.getLogger(__name__)
router = APIRouter()

# Supported audio formats
SUPPORTED_FORMATS = {
    "audio/webm",
    "audio/mp3",
    "audio/mpeg",
    "audio/mp4",
    "audio/wav",
    "audio/x-wav",
    "audio/ogg",
    "audio/flac",
    "audio/x-m4a",
    "video/webm",  # WebM can contain audio
}

MAX_FILE_SIZE = 25 * 1024 * 1024  # 25MB (Whisper limit)


@router.post("/voice", response_model=VoiceResponse)
async def transcribe_voice(
    file: UploadFile = File(..., description="Audio file to transcribe")
) -> VoiceResponse:
    """
    Transcribe audio file to text using OpenAI Whisper.

    Supported formats: webm, mp3, mp4, wav, ogg, flac, m4a
    Max file size: 25MB
    """
    try:
        # Validate content type
        content_type = file.content_type or ""
        if content_type and content_type not in SUPPORTED_FORMATS:
            # Be lenient - some browsers send wrong content types
            logger.warning(f"Unexpected content type: {content_type}")

        # Read file content
        audio_data = await file.read()

        # Validate file size
        if len(audio_data) > MAX_FILE_SIZE:
            raise HTTPException(
                status_code=413,
                detail=f"File too large. Maximum size is 25MB."
            )

        if len(audio_data) == 0:
            raise HTTPException(
                status_code=400,
                detail="Empty audio file"
            )

        logger.info(f"Transcribing audio: {file.filename}, size: {len(audio_data)} bytes")

        # Transcribe
        openai_service = get_openai_service()
        transcript, language = openai_service.transcribe_audio(
            audio_data=audio_data,
            filename=file.filename or "audio.webm"
        )

        logger.info(f"Transcription complete. Language: {language}")

        return VoiceResponse(
            transcript=transcript,
            language=language,
            duration=None  # Could be extracted from audio metadata if needed
        )

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Voice transcription error: {e}")
        raise HTTPException(
            status_code=500,
            detail=f"Failed to transcribe audio: {str(e)}"
        )

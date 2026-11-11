"""
OpenAI Service for chat completions, transcription, and TTS.
"""
import io
import logging
from typing import List, Optional, Tuple

from openai import OpenAI

from app.config import get_settings, SYSTEM_PROMPT
from app.models.schemas import ChatMessage

logger = logging.getLogger(__name__)


class OpenAIService:
    """Service for OpenAI API interactions."""

    def __init__(self):
        self.settings = get_settings()
        self.client = OpenAI(api_key=self.settings.openai_api_key)

    def chat_completion(
        self,
        user_message: str,
        context: str,
        conversation_history: List[ChatMessage] = None,
        language: str = "en",
        response_type: str = "detailed"
    ) -> Tuple[str, int]:
        """
        Generate a chat completion with RAG context.

        Args:
            user_message: The user's current message
            context: Retrieved context from RAG
            conversation_history: Previous messages
            language: Response language preference
            response_type: Response style - "brief", "detailed", or "comprehensive"

        Returns:
            Tuple of (response_text, tokens_used)
        """
        try:
            messages = [{"role": "system", "content": SYSTEM_PROMPT}]

            # Add conversation history
            if conversation_history:
                for msg in conversation_history[-6:]:  # Last 6 messages
                    messages.append({
                        "role": msg.role,
                        "content": msg.content
                    })

            # Build the user message with context
            if context:
                augmented_message = f"""Based on the following knowledge base context, please answer the user's question.

RESPONSE TYPE: {response_type}
(brief = 2-3 sentences max | detailed = thorough with sources | comprehensive = full explanation for TTS)

CONTEXT FROM KNOWLEDGE BASE:
{context}

USER QUESTION:
{user_message}

IMPORTANT:
- Each source includes a **YouTube:** URL - use the ACTUAL video ID from that URL
- Extract timestamps like [MM:SS] and convert to seconds (e.g., [4:10] = 250 seconds)
- Format: 🎬 https://youtube.com/watch?v=ACTUAL_ID_FROM_SOURCE&t=CALCULATED_SECONDS
- NEVER output placeholder text - always use real values
- If question is about a doctor's teachings, use that doctor's video links, NOT the song (xeL5uuJ59Kg)
- Respond in the user's language ({language})
- Follow the {response_type} response format guidelines"""
            else:
                augmented_message = f"""{user_message}

RESPONSE TYPE: {response_type}

Note: I couldn't find specific information in my knowledge base for this question. I'll answer based on general knowledge about metabolic health.

Please respond in: {language}"""

            messages.append({"role": "user", "content": augmented_message})

            # Call OpenAI
            response = self.client.chat.completions.create(
                model=self.settings.chat_model,
                messages=messages,
                temperature=0.7,
                max_tokens=2000
            )

            response_text = response.choices[0].message.content
            tokens_used = response.usage.total_tokens if response.usage else 0

            return response_text, tokens_used

        except Exception as e:
            logger.error(f"Chat completion failed: {e}")
            raise

    def transcribe_audio(
        self,
        audio_data: bytes,
        filename: str = "audio.webm"
    ) -> Tuple[str, Optional[str]]:
        """
        Transcribe audio using Whisper.

        Args:
            audio_data: Raw audio bytes
            filename: Original filename for format detection

        Returns:
            Tuple of (transcript, detected_language)
        """
        try:
            # Create a file-like object
            audio_file = io.BytesIO(audio_data)
            audio_file.name = filename

            response = self.client.audio.transcriptions.create(
                model=self.settings.whisper_model,
                file=audio_file,
                response_format="verbose_json"
            )

            transcript = response.text
            language = getattr(response, 'language', None)

            return transcript, language

        except Exception as e:
            logger.error(f"Transcription failed: {e}")
            raise

    def text_to_speech(
        self,
        text: str,
        voice: str = "nova",
        speed: float = 1.0
    ) -> bytes:
        """
        Convert text to speech.

        Args:
            text: Text to convert
            voice: Voice to use (alloy, echo, fable, onyx, nova, shimmer)
            speed: Speech speed (0.25 to 4.0)

        Returns:
            Audio data as bytes (MP3 format)
        """
        try:
            # Validate voice
            valid_voices = ["alloy", "echo", "fable", "onyx", "nova", "shimmer"]
            if voice not in valid_voices:
                voice = "nova"

            response = self.client.audio.speech.create(
                model=self.settings.tts_model,
                voice=voice,
                input=text,
                speed=speed,
                response_format="mp3"
            )

            # Get audio bytes
            audio_data = response.content

            return audio_data

        except Exception as e:
            logger.error(f"TTS failed: {e}")
            raise


# Singleton instance
_openai_service: Optional[OpenAIService] = None


def get_openai_service() -> OpenAIService:
    """Get or create OpenAI service singleton."""
    global _openai_service
    if _openai_service is None:
        _openai_service = OpenAIService()
    return _openai_service

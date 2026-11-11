import sys
from openai import OpenAI
from pathlib import Path
import os

# Load API key from .env
from dotenv import load_dotenv
load_dotenv(r"C:\projects\GitHub\takeoff-reader-ai-private\app\engine\.env")

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

audio_path = sys.argv[1]
output_name = sys.argv[2] if len(sys.argv) > 2 else "transcript"

print(f"Transcribing: {audio_path}")

with open(audio_path, "rb") as f:
    result = client.audio.transcriptions.create(
        model="whisper-1",
        file=f,
        response_format="verbose_json",
        timestamp_granularities=["segment"]
    )

output_path = Path(audio_path).parent / f"{output_name}.txt"
with open(output_path, "w", encoding="utf-8") as f:
    for seg in result.segments:
        f.write(f"[{seg.start:.1f}] {seg.text}\n")

print(f"Done! Saved to: {output_path}")

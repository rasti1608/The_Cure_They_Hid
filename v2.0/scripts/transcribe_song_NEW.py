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
language = sys.argv[3] if len(sys.argv) > 3 else None
prompt_file = sys.argv[4] if len(sys.argv) > 4 else None

print(f"Transcribing: {audio_path}")
if language:
    print(f"Language: {language}")

kwargs = dict(
    model="whisper-1",
    file=open(audio_path, "rb"),
    response_format="verbose_json",
    timestamp_granularities=["segment"]
)
if language:
    kwargs["language"] = language

# Load prompt from file or use direct string
if prompt_file:
    if os.path.exists(prompt_file):
        with open(prompt_file, "r", encoding="utf-8") as pf:
            kwargs["prompt"] = pf.read()[:500]
        print(f"Prompt loaded from: {prompt_file}")
    else:
        kwargs["prompt"] = prompt_file
        print(f"Prompt: {prompt_file[:80]}...")

result = client.audio.transcriptions.create(**kwargs)

output_path = Path(audio_path).parent / f"{output_name}.txt"
with open(output_path, "w", encoding="utf-8") as f:
    for seg in result.segments:
        f.write(f"[{seg.start:.1f}] {seg.text}\n")

print(f"Done! Saved to: {output_path}")

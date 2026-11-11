#!/usr/bin/env python3
"""
analyze_song.py - Audio energy/tempo/beat analysis for music video planning.
Outputs a timeline of musical characteristics to help match visuals to feel.

Usage:
    python analyze_song.py "path/to/song.mp3" "output_name"

Output goes to same folder as the MP3: output_name.txt

Requires: pip install librosa numpy
"""

import sys
import os
import numpy as np
import librosa

def analyze_song(audio_path, output_name):
    output_dir = os.path.dirname(audio_path)
    output_path = os.path.join(output_dir, f"{output_name}.txt")

    print(f"Loading: {audio_path}")
    y, sr = librosa.load(audio_path, sr=22050)
    duration = librosa.get_duration(y=y, sr=sr)
    print(f"Duration: {duration:.1f}s ({duration/60:.1f} min)")

    # Overall tempo
    tempo, beat_frames = librosa.beat.beat_track(y=y, sr=sr)
    if hasattr(tempo, '__len__'):
        tempo = tempo[0]
    beat_times = librosa.frames_to_time(beat_frames, sr=sr)
    print(f"Estimated BPM: {tempo:.1f}")

    # RMS energy in 1-second windows
    hop_length = 512
    rms = librosa.feature.rms(y=y, hop_length=hop_length)[0]
    rms_times = librosa.frames_to_time(np.arange(len(rms)), sr=sr, hop_length=hop_length)

    # Spectral centroid (brightness)
    cent = librosa.feature.spectral_centroid(y=y, sr=sr, hop_length=hop_length)[0]

    # Onset strength (percussive hits)
    onset_env = librosa.onset.onset_strength(y=y, sr=sr, hop_length=hop_length)

    # Normalize everything to 0-100 scale for readability
    rms_norm = (rms / (rms.max() + 1e-10)) * 100
    cent_norm = (cent / (cent.max() + 1e-10)) * 100
    onset_norm = (onset_env / (onset_env.max() + 1e-10)) * 100

    # Build 2-second segment summaries
    segment_duration = 2.0
    num_segments = int(np.ceil(duration / segment_duration))

    lines = []
    lines.append("=" * 70)
    lines.append(f"AUDIO ANALYSIS: {os.path.basename(audio_path)}")
    lines.append(f"Duration: {duration:.1f}s | BPM: {tempo:.1f}")
    lines.append(f"Total beats detected: {len(beat_times)}")
    lines.append("=" * 70)
    lines.append("")
    lines.append("LEGEND:")
    lines.append("  Energy  = Overall loudness (0=silent, 100=loudest)")
    lines.append("  Bright  = Tonal brightness (0=dark/bassy, 100=bright/sharp)")
    lines.append("  Attack  = Percussive intensity (0=smooth, 100=hardest hits)")
    lines.append("  Beats   = Number of beats in this segment")
    lines.append("  Feel    = Interpreted mood suggestion for video")
    lines.append("")
    lines.append("-" * 70)
    lines.append(f"{'Time':>8}  {'Energy':>6}  {'Bright':>6}  {'Attack':>6}  {'Beats':>5}  Feel")
    lines.append("-" * 70)

    for i in range(num_segments):
        t_start = i * segment_duration
        t_end = min((i + 1) * segment_duration, duration)

        # Get frames for this time window
        mask = (rms_times >= t_start) & (rms_times < t_end)
        if not mask.any():
            continue

        avg_energy = np.mean(rms_norm[mask])
        avg_bright = np.mean(cent_norm[mask])
        avg_attack = np.mean(onset_norm[mask])

        # Count beats in window
        beats_in = np.sum((beat_times >= t_start) & (beat_times < t_end))

        # Interpret feel
        if avg_energy < 15:
            feel = "SILENCE/AMBIENT"
        elif avg_energy < 30:
            feel = "quiet, atmospheric"
        elif avg_energy < 50:
            feel = "moderate, building"
        elif avg_energy < 70:
            feel = "strong, driving"
        else:
            feel = "INTENSE, PEAK"

        if avg_attack > 70 and avg_energy > 50:
            feel += " + hard hits"
        if avg_bright > 70:
            feel += " + bright/sharp"
        if avg_bright < 25 and avg_energy > 20:
            feel += " + dark/heavy"

        minutes = int(t_start // 60)
        seconds = t_start % 60
        time_str = f"{minutes}:{seconds:05.2f}"

        lines.append(f"{time_str:>8}  {avg_energy:>5.0f}%  {avg_bright:>5.0f}%  {avg_attack:>5.0f}%  {beats_in:>4.0f}   {feel}")

    # Beat drop detection - find biggest energy jumps
    lines.append("")
    lines.append("=" * 70)
    lines.append("NOTABLE MOMENTS (biggest energy changes)")
    lines.append("=" * 70)

    # Calculate energy changes between segments
    seg_energies = []
    for i in range(num_segments):
        t_start = i * segment_duration
        t_end = min((i + 1) * segment_duration, duration)
        mask = (rms_times >= t_start) & (rms_times < t_end)
        if mask.any():
            seg_energies.append((t_start, np.mean(rms_norm[mask])))

    for i in range(1, len(seg_energies)):
        diff = seg_energies[i][1] - seg_energies[i - 1][1]
        t = seg_energies[i][0]
        minutes = int(t // 60)
        seconds = t % 60
        if diff > 15:
            lines.append(f"  {minutes}:{seconds:05.2f}  ▲ ENERGY SPIKE (+{diff:.0f}%) — beat drop / intensity jump")
        elif diff < -15:
            lines.append(f"  {minutes}:{seconds:05.2f}  ▼ ENERGY DROP ({diff:.0f}%) — breakdown / quiet section")

    lines.append("")
    lines.append("=" * 70)
    lines.append("BEAT TIMESTAMPS (every beat)")
    lines.append("=" * 70)
    for bt in beat_times:
        m = int(bt // 60)
        s = bt % 60
        lines.append(f"  {m}:{s:05.2f}")

    output_text = "\n".join(lines)

    with open(output_path, "w", encoding="utf-8") as f:
        f.write(output_text)

    print(f"\nAnalysis saved to: {output_path}")
    print(f"\nQuick summary:")
    print(f"  BPM: {tempo:.1f}")
    print(f"  Duration: {duration:.1f}s")
    print(f"  Beats: {len(beat_times)}")
    print(f"  Segments: {num_segments}")


if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python analyze_song.py \"path/to/song.mp3\" \"output_name\"")
        sys.exit(1)

    analyze_song(sys.argv[1], sys.argv[2])

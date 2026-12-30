# `openva-pp/recordings` — Planned Recording Slots

Drop the six MP4 recordings into this directory using the exact filenames below, then set the matching `data-video="./recordings/<file>.mp4"` attribute in `../index.html` (or mount dynamically via `window.openVAVideos({...})`).

| Slot (`data-slot`) | Target Filename | Focus & Shooting Checklist |
|---|---|---|
| `hero-third-person` | `hero_full_duplex.mp4` | Unedited over-the-shoulder recording of live full-duplex dialogue (listening, speaking, barge-in) on 1×RTX 4090 **with live `nvidia-smi` VRAM (9.79 GB full / 2.89 GB renderer) and 25.0 fps overlay visible on screen**. |
| `live-listening` | `live_listening.mp4` | Continuous user speech while the avatar responds with natural blinks, micro-nods, and closed-mouth stability (RGLA, `0.00 s` false mouth open). |
| `live-bargein` | `live_bargein.mp4` | Mid-sentence interruption triggering immediate stop (`1.1 ms` engine stop, `0.40 s` half-cosine fade tail, `1.19 s` E2E response, zero echo triggers). |
| `live-custom` | `live_custom.mp4` | Zero-shot onboarding from a single frontal portrait image + short voice reference (MeanVC 2, no retraining). |
| `live-endurance` | `live_efficiency.mp4` | Single-GPU resource & real-time telemetry showcase: live `nvidia-smi` + FPS / latency overlay across a 3-minute multi-turn session on 1×RTX 4090 (`≤12 GB`, `0.03 s` Render TTFF, `1.19 s` E2E, `25.0 fps`, `0.0 ms` drift, `0` stalls). |
| `paper-walkthrough` | `paper_walkthrough.mp4` | Narrated ~5-minute paper walkthrough matching the four chapter markers (`00:00` Motivation, `01:20` RGLA training, `03:10` 12 GB runtime, `04:40` Benchmarks). |

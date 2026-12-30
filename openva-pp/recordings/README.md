# `openva-pp/recordings` — 6 Reserved Recording Slots (`SLOT 01` – `SLOT 06`)

All six empty recording slots on [`openva-pp/index.html`](../index.html) map **1-to-1** to the filenames below.
Once an MP4 is ready, drop it into this folder (`openva-pp/recordings/<filename>.mp4`) and set `data-video="./recordings/<filename>.mp4"` on the matching `[data-slot="..."]` element (or call `window.openVAVideos({...})`).

| Slot # | `data-slot` | Target File (`openva-pp/`) | Focus & Shooting Checklist |
|---|---|---|---|
| **SLOT 01** | `hero-third-person` | `recordings/hero_full_duplex.mp4` | **Flagship third-person full-duplex + live telemetry** (45–60 s, 1080p): unedited over-the-shoulder desk-camera shot showing live listening, speaking, and barge-in on 1×RTX 4090 with real-time `nvidia-smi` (≤12 GB: 9.79 GB full / 2.89 GB renderer) & 25.0 fps overlay visible on screen. |
| **SLOT 02** | `live-listening` | `recordings/live_listening.mp4` | **Active listening (RGLA)** (30–60 s): continuous user speech while the avatar responds with natural blinks, micro-nods, and closed-mouth stability (`0.00 s` false mouth open, 12,288-param listening-only gate). |
| **SLOT 03** | `live-bargein` | `recordings/live_bargein.mp4` | **Graceful barge-in** (2–3 turns): user interrupts mid-sentence; immediate engine stop (`1.1 ms`), smooth `0.40 s` half-cosine fade tail, seamless return to listening, `1.19 s` E2E response, `0` echo triggers. |
| **SLOT 04** | `live-custom` | `recordings/live_custom.mp4` | **Zero-shot avatar & voice customization**: upload 1 frontal portrait + 1 short voice clip (MeanVC 2, no retraining) and immediately launch customized full-duplex dialogue. |
| **SLOT 05** | `live-endurance` | `recordings/live_efficiency.mp4` | **Single-GPU efficiency, real-time & 3-min endurance**: live `nvidia-smi` (`9.79 GB` full / `2.89 GB` renderer vs. `47–154 GB` multi-GPU DiTs) + live `25.0 fps` & latency HUD (`0.03 s` TTFF / `1.19 s` E2E) alongside a continuous **180 s** multi-turn session (`0.0 ms` drift, `0` stalls). |
| **SLOT 06** | `paper-walkthrough` | `recordings/paper_walkthrough.mp4` | **Paper walkthrough video (~5 min)**: narrated slide + demo presentation synced to the 4 webpage chapter markers (`00:00` Motivation, `01:20` RGLA training, `03:10` 12 GB runtime, `04:40` 18-baseline benchmarks & ablations). |

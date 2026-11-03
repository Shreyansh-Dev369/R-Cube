---
name: hyperframes-video-engineering
description: "Programmatic video engineering using HyperFrames: rendering HTML/CSS/GSAP timelines into deterministic broadcast-quality MP4 videos. Scene composition, audio/visual synchronization, and automated video pipelines."
---

# HyperFrames Video Engineering

Complete guide for turning HTML, CSS, web media, and GSAP timelines into deterministic MP4 videos using HyperFrames.

## When to Use
Activate this skill when:
- Creating programmatic product launch films, video explainers, animated charts, and social media clips from web technologies.
- Rendering deterministic videos frame-by-frame without recording artifacts or frame drops.
- Synchronizing motion graphics with voiceover audio tracks and SFX.
- Building reusable video templates that can be automated via CLI or API.

## Core Render Contract
1. **Paused Timelines**: Every composition registers its paused GSAP timeline:
   ```html
   <script>
     const tl = gsap.timeline({ paused: true });
     tl.from("#headline", { y: 40, opacity: 0, duration: 0.8 });
     window.__timelines["scene-1"] = tl;
   </script>
   ```
2. **Deterministic Time**: Never use `Date.now()`, `Math.random()` (without seed), `setInterval`, or `repeat: -1`. Everything visible is a strict mathematical function of timeline time.
3. **Clip Timing**: Every timed element has `class="clip"`, `data-start`, and `data-duration` in seconds:
   ```html
   <div class="clip" data-start="0.5" data-duration="3.0">...</div>
   ```
4. **Audio Track Integration**: Music, voice, and SFX are placed in an `<audio id="...">` element with precise timestamps.

Read [hyperframes-spec.md](references/hyperframes-spec.md) and [render-pipeline.md](references/render-pipeline.md).

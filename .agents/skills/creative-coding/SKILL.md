---
name: creative-coding
description: "Creative coding, procedural graphics, HTML5 Canvas 2D, particle systems, generative art, and physics-based interactive canvases."
---

# Creative Coding

Production-grade creative coding using the HTML5 Canvas 2D API, generative algorithms, physics springs, particle systems, and mathematical art.

## When to Use
Activate this skill when:
- Building interactive particle backgrounds, ambient noise, or generative canvases.
- Visualizing audio, mathematical structures, or algorithmic art.
- Creating playful cursor interaction physics and spring forces.
- Developing custom data visualizations beyond standard chart libraries.

## Golden Rules of 2D Canvas Performance
1. **Device Pixel Ratio Scaling**: Always adjust canvas dimensions for Retina screens to keep linework crisp:
   ```ts
   const dpr = Math.min(window.devicePixelRatio || 1, 2);
   canvas.width = rect.width * dpr;
   canvas.height = rect.height * dpr;
   ctx.scale(dpr, dpr);
   ```
2. **Batch Draw Calls**: Avoid switching `ctx.fillStyle` or `ctx.strokeStyle` for every single particle. Sort particles by color and draw in batch with a single `beginPath()` and `fill()`.
3. **Delta Time Physics**: Integrate positions with elapsed delta time (`dt`) to ensure constant simulation speed regardless of monitor refresh rate (60Hz vs 144Hz).

Read [particles-engine.md](references/particles-engine.md) and [canvas-math.md](references/canvas-math.md).

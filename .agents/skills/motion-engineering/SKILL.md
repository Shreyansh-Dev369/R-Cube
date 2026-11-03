---
name: motion-engineering
description: "Foundational web motion theory, animation physics, choreographic timing, spatial continuity, easing mathematics, and 60/120fps rendering pipelines. Bridges creative motion design with production-grade engineering."
---

# Motion Engineering

Engineering foundation for production-grade web motion, kinetic interaction, choreographic timing, spring physics, and high-frequency rendering performance.

## Core Rules of Motion Engineering
1. **Never Animate Layout Properties**: NEVER animate `width`, `height`, `top`, `left`, `margin`, or `padding` directly. Doing so triggers browser layout reflows and drops frames. Always animate composite-only properties: `transform` (`translateX`, `translateY`, `scale`, `rotate`) and `opacity`.
2. **Physical Realism via Springs**: Avoid mechanical linear or standard cubic-bezier curves for user interactions. Use damped springs (`stiffness: 300, damping: 30`) that preserve momentum and feel organic.
3. **Choreographed Staggering**: When revealing lists or grids, stagger children by 40–80ms. Never reveal everything at once (chaotic) or stagger too slowly (>150ms per item feels sluggish).
4. **Direct Interaction Feedback**: Interactive elements (buttons, cards, links) must react in <100ms. Hover should be subtle (scale 1.02, y: -2px); active/tap should be snappy (scale 0.98).
5. **Universal Accessibility**: Always respect `prefers-reduced-motion`. In reduced-motion mode, replace physical movements with instant or subtle crossfades.

Read [physics-and-easing.md](references/physics-and-easing.md) and [orchestration.md](references/orchestration.md).

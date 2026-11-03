---
name: interactive-svg-animation
description: "Vector animation engineering: SVG path drawing, morphing, iconography micro-interactions, responsive SVG viewBox architecture, and animated branding elements."
---

# Interactive SVG Animation

Technical standards for engineering responsive, resolution-independent vector animations, animated iconography, stroke drawing, and path morphing.

## When to Use
Activate this skill when:
- Creating line-drawing animations (signatures, architectural schematics, technical diagrams).
- Building micro-interactive icons (hamburger-to-cross, play-to-pause).
- Morphing complex vector paths smoothly between states.
- Designing responsive, scalable SVG illustrations.

## Core Techniques
1. **Stroke Drawing Physics**:
   ```css
   .drawn-path {
     stroke-dasharray: 1000;
     stroke-dashoffset: 1000;
     animation: draw 1.8s cubic-bezier(0.65, 0, 0.35, 1) forwards;
   }
   @keyframes draw {
     to { stroke-dashoffset: 0; }
   }
   ```
   In Motion/React:
   ```tsx
   <motion.path
     d="M 10, 80 Q 95, 10 180, 80"
     initial={{ pathLength: 0 }}
     animate={{ pathLength: 1 }}
     transition={{ duration: 1.5, ease: "easeInOut" }}
   />
   ```
2. **ViewBox Discipline**: Always define a clean `viewBox="0 0 W H"` and remove hardcoded `width` and `height` attributes so the vector scales fluidly with CSS.

Read [path-drawing.md](references/path-drawing.md) and [morphing-recipes.md](references/morphing-recipes.md).

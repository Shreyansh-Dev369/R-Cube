---
name: gsap-animation-engineering
description: "Advanced GreenSock Animation Platform (GSAP) engineering: timelines, ScrollTrigger, Flip plugin, SplitText, Observer, matchMedia, and React integration via useGSAP."
---

# GSAP Animation Engineering

Professional guide for engineering complex, high-performance web animations using GreenSock Animation Platform (GSAP 3+).

## When to Use
Activate this skill when:
- Choreographing multi-stage timeline sequences with millisecond precision.
- Building scroll-driven scrub animations, pinned sections, and narrative page transitions.
- Morphing layouts dynamically with the GSAP Flip plugin.
- Animating SVG paths, strokes, and geometric morphs with MorphSVG / DrawSVG.
- Integrating GSAP safely into React/Next.js lifecycles using `@gsap/react`.

## Core Best Practices
1. **React Integration with `useGSAP`**:
   Always use the official `useGSAP` hook from `@gsap/react`. It guarantees complete cleanup on component unmount and eliminates memory leaks and zombie tweens:
   ```tsx
   import { useGSAP } from "@gsap/react";
   import gsap from "gsap";
   import { ScrollTrigger } from "gsap/ScrollTrigger";

   gsap.registerPlugin(ScrollTrigger, useGSAP);

   useGSAP(() => {
     gsap.from(".hero-line", { y: 60, opacity: 0, stagger: 0.1, duration: 1, ease: "power3.out" });
   }, { scope: containerRef, dependencies: [] });
   ```
2. **Scoping**: Always provide a `scope` ref to `useGSAP` to avoid global selector collisions.
3. **Responsive Animation with `gsap.matchMedia()`**:
   Never assume desktop viewport dimensions. Isolate desktop timeline choreography from mobile simplifications:
   ```ts
   const mm = gsap.matchMedia();
   mm.add("(min-width: 1024px)", () => {
     // Desktop complex pinned narrative
   });
   mm.add("(max-width: 1023px)", () => {
     // Mobile performant stacked animation
   });
   ```

Read [timeline-patterns.md](references/timeline-patterns.md) and [scrolltrigger-recipes.md](references/scrolltrigger-recipes.md).

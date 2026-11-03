---
name: scroll-experience-design
description: "Designing and implementing immersive scroll-driven web experiences: smooth scrolling with Lenis, parallax layers, horizontal-to-vertical storytelling, pinned narrative sections, progress indicators, and mobile scroll choreography."
---

# Scroll Experience Design

Creative and technical guidance for crafting scroll-driven web experiences that feel cinematic, buttery smooth, and responsive across input devices.

## When to Use
Activate this skill when:
- Implementing smooth inertial scrolling with Lenis.
- Building scroll-tied storytelling (pinned product tours, narrative showcases).
- Synchronizing scroll progress with WebGL scenes or GSAP ScrollTrigger.
- Creating horizontal scroll galleries and parallax depth layers.
- Handling touch device scroll acceleration vs desktop wheel input.

## Architecture
1. **Lenis Setup & GSAP Sync**:
   ```ts
   import Lenis from "lenis";
   import gsap from "gsap";
   import { ScrollTrigger } from "gsap/ScrollTrigger";

   const lenis = new Lenis({
     duration: 1.2,
     easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
     smoothWheel: true
   });

   lenis.on("scroll", ScrollTrigger.update);

   gsap.ticker.add((time) => {
     lenis.raf(time * 1000);
   });
   gsap.ticker.lagSmoothing(0);
   ```
2. **The Golden Rule of Parallax**: Parallax should never be disorienting or break readable line bounds. Cap background translation speed to 0.15–0.35x of scroll speed; never move body text faster than native scroll.
3. **Scroll Hijacking Ban**: Never trap the user in infinite or unbreakable scroll loops. Pinned sections must have clear scroll distance exit bounds and allow quick exit on mobile.

Read [lenis-integration.md](references/lenis-integration.md) and [scroll-storytelling.md](references/scroll-storytelling.md).

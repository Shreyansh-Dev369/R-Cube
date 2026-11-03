# GSAP Timeline Patterns

## 1. Master Timeline Orchestration
```ts
function createHeroTimeline() {
  const tl = gsap.timeline({ defaults: { ease: "power4.out", duration: 1.2 } });
  tl.from(".bg-grid", { opacity: 0, scale: 1.05, duration: 1.6 })
    .from(".hero-title .word", { yPercent: 120, stagger: 0.08 }, "-=1.2")
    .from(".hero-description", { opacity: 0, y: 24, duration: 0.8 }, "-=0.8")
    .from(".hero-cta", { opacity: 0, scale: 0.95, duration: 0.6 }, "-=0.6");
  return tl;
}
```

## 2. GSAP Flip Layout Morphing
```ts
import { Flip } from "gsap/Flip";
gsap.registerPlugin(Flip);

function switchLayout(container: HTMLElement, updateDomFn: () => void) {
  const state = Flip.getState(container.querySelectorAll(".card"));
  updateDomFn();
  Flip.from(state, {
    duration: 0.7,
    ease: "power3.inOut",
    stagger: 0.04,
    absolute: true
  });
}
```
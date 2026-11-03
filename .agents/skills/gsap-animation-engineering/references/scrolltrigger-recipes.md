# ScrollTrigger Recipes & Scrub Patterns

## Pinned Horizontal Scroll Section
```ts
const container = document.querySelector(".horizontal-track");
const sections = gsap.utils.toArray<HTMLElement>(".panel");

gsap.to(sections, {
  xPercent: -100 * (sections.length - 1),
  ease: "none",
  scrollTrigger: {
    trigger: ".horizontal-wrapper",
    pin: true,
    scrub: 1,
    snap: 1 / (sections.length - 1),
    end: () => "+=" + container.offsetWidth
  }
});
```
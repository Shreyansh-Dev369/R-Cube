# Icon Morphing & Vector State Transitions

1. **Point-Count Matching**: For smooth morphing without artifacts, source and destination SVG paths should share equal vertex counts or use libraries like Flubber or GSAP MorphSVG that automatically interpolate unequal point distributions.
2. **Accessibility**: Every animated SVG that conveys meaning must include a `<title>` element and appropriate ARIA attributes (`role="img"`, `aria-labelledby="icon-title"`). Purely decorative SVGs must have `aria-hidden="true"`.
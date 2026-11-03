---
name: responsive-web-engineering
description: "Multi-device layout engineering across mobile, foldables, tablets, ultrawides, and retina displays. Modern CSS container queries, subgrid, fluid typography with clamp(), and responsive touch/pointer handling."
---

# Responsive Web Engineering

Modern multi-device layout engineering that guarantees visual integrity across phones, tablets, foldables, laptops, and ultrawide 4K monitors.

## Modern Responsive Principles
1. **Container Queries over Media Queries**: Use `@container` for modular components that adapt based on the size of their direct container rather than global window width:
   ```css
   .card-container { container-type: inline-size; }
   @container (min-width: 480px) {
     .card { display: grid; grid-template-columns: 1fr 2fr; }
   }
   ```
2. **Fluid Typography with `clamp()`**: Eliminate abrupt font jumps at arbitrary breakpoints. Calculate smooth linear interpolations:
   ```css
   font-size: clamp(2rem, 1.2rem + 3vw, 4.5rem);
   ```
3. **CSS Subgrid for Alignment Harmony**: Use `grid-template-rows: subgrid` across grid cards so headers, descriptions, and action buttons align horizontally across columns regardless of content length variations.
4. **Zero Horizontal Overflow**: Always enforce zero horizontal scrollbar on mobile (`overflow-x: clip` on root, never unconstrained fixed px widths).

Read [container-queries.md](references/container-queries.md) and [fluid-scales.md](references/fluid-scales.md).

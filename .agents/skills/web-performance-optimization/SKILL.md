---
name: web-performance-optimization
description: "Deep web performance engineering: Core Web Vitals (LCP, INP, CLS), bundle size reduction, font loading strategies, image optimization (AVIF/WebP), critical CSS, and main-thread execution optimization."
---

# Web Performance Optimization

Principal engineering framework for maximizing Core Web Vitals, slashing bundle sizes, eliminating main-thread contention, and achieving 100/100 Lighthouse performance.

## Core Web Vitals Targets
- **LCP (Largest Contentful Paint)**: < 1.2s (Fast) | < 2.5s (Acceptable)
- **INP (Interaction to Next Paint)**: < 100ms (Fast) | < 200ms (Acceptable)
- **CLS (Cumulative Layout Shift)**: < 0.05 (Fast) | < 0.1 (Acceptable)

## Mandatory Performance Optimizations
1. **LCP Hero Image Optimization**:
   - Add `fetchpriority="high"` and `loading="eager"` to the hero image.
   - Preload candidate in `<head>` with `<link rel="preload" as="image" href="..." fetchpriority="high">`.
   - Serve modern AVIF/WebP formats with responsive `srcset`.
2. **CLS Elimination**:
   - Always declare explicit `width` and `height` or CSS `aspect-ratio` on images and video containers.
   - Reserve skeleton slots for dynamically injected client content or ads.
   - Use `font-display: swap` with `size-adjust` fallback metrics to prevent layout shifts on font load.
3. **INP Reduction**:
   - Break CPU-heavy tasks (>50ms) into discrete micro-tasks using `scheduler.yield()` or `setTimeout`.
   - Debounce expensive search filtering and transition state updates using React 19 `useTransition`.

Read [core-web-vitals.md](references/core-web-vitals.md) and [bundle-optimization.md](references/bundle-optimization.md).

---
name: browser-compatibility
description: "Cross-browser compatibility engineering: Chromium, WebKit (Safari iOS/macOS), and Gecko (Firefox). Progressive enhancement, vendor prefixing, polyfills, Safari-specific quirks, and CSS fallback strategies."
---

# Browser Compatibility

Engineering guide for ensuring flawless execution across Chromium (Chrome, Edge, Brave), WebKit (Safari iOS/macOS), and Gecko (Firefox).

## When to Use
Activate this skill when:
- Fixing visual or interaction bugs that occur exclusively in Safari or Firefox.
- Ensuring dynamic viewport heights (`100dvh`) work across mobile address bars.
- Managing backdrop blur, 3D CSS transforms, and subpixel rendering quirks in WebKit.
- Implementing progressive enhancement fallbacks for modern CSS and Web APIs.

## Top Cross-Browser Quirks & Fixes
1. **Mobile Viewport Height (100vh vs 100dvh)**:
   Never use pure `height: 100vh` on mobile pages. The mobile URL bar causes content clipping. Always use:
   ```css
   min-height: 100dvh; /* Dynamic viewport height */
   ```
2. **WebKit Backdrop-Filter Artifacts**:
   Safari requires explicit vendor prefix and `-webkit-backface-visibility: hidden` to prevent blur flickering:
   ```css
   -webkit-backdrop-filter: blur(12px);
   backdrop-filter: blur(12px);
   -webkit-backface-visibility: hidden;
   transform: translateZ(0);
   ```
3. **Date Parsing Normalization**:
   Safari fails on non-ISO date strings like `new Date("2026-11-02 12:00:00")`. Always use strict ISO 8601 strings: `"2026-11-02T12:00:00Z"`.

Read [safari-quirks.md](references/safari-quirks.md) and [progressive-enhancement.md](references/progressive-enhancement.md).

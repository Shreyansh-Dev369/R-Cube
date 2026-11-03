---
name: accessibility-engineering
description: "Digital accessibility (a11y) engineering complying with WCAG 2.2 Level AA/AAA: semantic HTML, ARIA patterns, keyboard focus navigation, screen reader compatibility, and motion accessibility."
---

# Accessibility Engineering

Engineering standards for building inclusive, universally accessible web interfaces compliant with WCAG 2.2 Level AA and AAA criteria.

## When to Use
Activate this skill when:
- Implementing keyboard navigation, focus management, or modal focus traps.
- Ensuring compliance with WCAG color contrast requirements (minimum 4.5:1 text, 3:1 UI controls).
- Adding ARIA attributes, live regions, and semantic screen reader cues.
- Implementing reduced-motion fallbacks for animations.
- Auditing web pages for accessibility defects.

## Core Accessibility Contracts
1. **Semantic HTML First**: Never use `<div onClick={...}>` for interactive controls. Use real native `<button>` or `<a>` elements. Native elements include keyboard activation (Enter/Space), focus management, and accessibility tree roles automatically.
2. **Focus Rings are Sacred**: NEVER write `outline: none` without providing a distinct, high-contrast replacement:
   ```css
   button:focus-visible {
     outline: 2px solid var(--accent-color);
     outline-offset: 2px;
   }
   ```
3. **Modal Focus Trap**: When a modal or drawer opens, focus must move into the dialog, stay trapped inside while tabbing, and return to the triggering button upon dismissal with `Escape`.
4. **Motion Safety**: Respect user system preferences:
   ```css
   @media (prefers-reduced-motion: reduce) {
     *, *::before, *::after {
       animation-duration: 0.01ms !important;
       transition-duration: 0.01ms !important;
     }
   }
   ```

Read [wcag-checklist.md](references/wcag-checklist.md) and [keyboard-patterns.md](references/keyboard-patterns.md).

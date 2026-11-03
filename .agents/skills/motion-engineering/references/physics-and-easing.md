# Physics Curves & Easing Guide

## Recommended Spring Configurations
- **Snappy UI Interaction (Buttons, Toggles, Dropdowns)**:
  `{ stiffness: 450, damping: 35, mass: 0.8 }` (settles in ~180ms, no overshoot)
- **Modal Dialog & Drawer Entrances**:
  `{ stiffness: 320, damping: 30, mass: 1 }` (smooth, confident deceleration)
- **Playful / Bouncy Elements (Badges, Notifications)**:
  `{ stiffness: 500, damping: 20, mass: 1 }` (delightful micro-bounce)
- **Smooth Page Transitions / Smooth Scroll**:
  `{ stiffness: 180, damping: 26, mass: 1.2 }` (graceful cinematic motion)

## Composite vs Reflow Matrix
- **Safe 60/120fps Properties**: `transform: translate3d(x, y, 0)`, `transform: scale()`, `transform: rotate()`, `opacity`.
- **Dangerous Layout Properties**: `width`, `height`, `left`, `top`, `margin`, `padding`, `border-width`.
---
name: framer-motion-expert
description: "Deep expertise in modern Motion (formerly Framer Motion) for React and JavaScript: motion components, layout animations, shared layout transitions, AnimatePresence, useScroll, useSpring, gestures, and bundle optimization via LazyMotion."
---

# Framer Motion Expert

Authoritative implementation guide for modern Motion (formerly Framer Motion) across React and TypeScript applications.

## Modern Import Conventions (Motion v11/v12/v14+)
- **React Components & Hooks**:
  ```tsx
  import { 
    motion, 
    AnimatePresence, 
    useScroll, 
    useTransform, 
    useSpring, 
    useMotionValue, 
    useMotionValueEvent, 
    useReducedMotion,
    type Variants 
  } from "motion/react";
  ```
- **Lightweight Bundle Optimization (LazyMotion)**:
  ```tsx
  import { LazyMotion, domAnimation, m } from "motion/react";
  // Drops bundle size from ~30kB to ~4kB!
  <LazyMotion features={domAnimation}>
    <m.div animate={{ opacity: 1 }} />
  </LazyMotion>
  ```
- **Vanilla DOM Automation**:
  ```ts
  import { animate, scroll, inView, stagger } from "motion";
  ```

## Canonical Patterns

### 1. Shared Layout Tab Indicator
```tsx
{tabs.map((tab) => (
  <button key={tab.id} onClick={() => setActive(tab.id)} className="relative px-4 py-2">
    <span className="relative z-10">{tab.label}</span>
    {active === tab.id && (
      <motion.div
        layoutId="active-indicator"
        className="absolute inset-0 bg-neutral-900 rounded-md"
        transition={{ type: "spring", stiffness: 380, damping: 30 }}
      />
    )}
  </button>
))}
```

### 2. Scroll-Driven Parallax Header
```tsx
const containerRef = useRef<HTMLDivElement>(null);
const { scrollYProgress } = useScroll({
  target: containerRef,
  offset: ["start start", "end start"]
});
const y = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
```

Read [api-handbook.md](references/api-handbook.md) and [recipes.md](references/recipes.md).

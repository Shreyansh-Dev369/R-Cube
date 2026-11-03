---
name: design-system-engineering
description: "Scalable design system architecture: semantic design tokens, component primitives, theme engines (dark/light/custom), variant management (CVA / Tailwind / CSS Modules), and Figma Code Connect synchronization."
---

# Design System Engineering

Engineering architecture for scalable, multi-brand, multi-theme design systems, token topologies, and headless component primitives.

## When to Use
Activate this skill when:
- Establishing a design token system (colors, typography, spacing, elevations).
- Building polymorphic atomic component libraries (Radix, React Aria, CVA).
- Implementing robust Dark Mode and multi-theme engines without layout flashes.
- Documenting component variant states and syncing with Figma.

## Three-Tier Token Architecture
1. **Tier 1: Global / Reference Tokens**: Raw hex values and measurements:
   `--color-slate-900: #0f172a;`
2. **Tier 2: Semantic / System Tokens**: Contextual purpose:
   `--color-surface-primary: var(--color-slate-900);`
   `--color-text-primary: var(--color-slate-50);`
3. **Tier 3: Component-Scoped Tokens**: Bounded overrides:
   `--btn-padding: 0.75rem 1.25rem;`

Read [token-architecture.md](references/token-architecture.md) and [cva-patterns.md](references/cva-patterns.md).

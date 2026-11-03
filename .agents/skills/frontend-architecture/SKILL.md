---
name: frontend-architecture
description: "Architectural design, module boundaries, state management, routing, component composition, server vs. client boundaries, and modern frontend stack orchestration for production web applications."
---

# Frontend Architecture

Principal Frontend Architect framework for engineering scalable, production-grade web applications with clean module boundaries, high-performance rendering pipelines, type-safe data flow, and minimal runtime overhead.

## When to Use
Activate this skill when:
- Designing a new web project structure or refactoring an existing frontend codebase.
- Establishing client vs. server component boundaries in Next.js, Remix, or Astro.
- Architecting state management across server cache, URL query parameters, and local component state.
- Defining component composition hierarchies, feature boundaries, and dependency flow.

## Architectural Principles
1. **Domain-Driven Feature Colocation**: Group files by feature domain rather than artificial technical types. A feature folder contains its components, API mutations, custom hooks, and domain types:
   ```text
   src/features/checkout/
   ├── api/          # Server actions, queries, mutations
   ├── components/   # Feature-specific components
   ├── hooks/        # Feature custom hooks
   └── types.ts      # Domain types
   ```
2. **Server-First by Default**: Push data fetching, transformations, and heavy business logic to the server. Send clean HTML and minimal JavaScript to the browser.
3. **Island & Hydration Isolation**: Use `"use client"` strictly at leaf nodes. Never wrap entire page layouts in client context providers when they can be pushed down to interactive leaves.
4. **Strict State Topology**:
   - **Server State**: Managed via TanStack Query, SWR, or Server Actions. Invalidate via tags/keys.
   - **URL State**: Filter, sort, pagination, and modal dialog state live in URL query parameters (`searchParams`).
   - **Global Client UI State**: Lightweight atomic stores (Zustand) for true application-wide UI states.
   - **Local State**: Native React `useState` / `useReducer` for component-bounded interaction.

See [patterns.md](references/patterns.md) and [boundaries.md](references/boundaries.md) for full architecture manuals.

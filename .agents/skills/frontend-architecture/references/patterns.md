# Modern Frontend Architecture Patterns

## 1. State Topology Matrix
- **Server Cache**: Use TanStack Query or native fetch cache. Invalidate on mutations via tags or keys.
- **URL State**: Keep filter, sort, pagination, and modal dialog state in URL query parameters (`searchParams`). This ensures shareability, browser back-button support, and SSR hydration compatibility.
- **Client Global State**: Use lightweight atomic stores (Zustand) only for app-wide UI state (sidebar open/close, audio player status, active canvas tools).
- **Local Component State**: Standard `useState` / `useReducer` for bounded user inputs and accordion toggles.

## 2. Server vs Client Boundaries in React 19 / Next.js
- Keep page components as async Server Components.
- Pass server-fetched data as serializable props to leaf Client Components.
- Pass Server Components as `children` into Client Components to avoid client bundle contamination.
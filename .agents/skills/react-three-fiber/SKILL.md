---
name: react-three-fiber
description: "Declarative 3D web development with React Three Fiber (R3F), Drei, and React Postprocessing. Connects React state, gestures, HTML overlays, and Fiber canvas lifecycle."
---

# React Three Fiber (R3F)

Expert guidance for engineering declarative, reactive 3D applications in React using `@react-three/fiber`, `@react-three/drei`, and `@react-three/postprocessing`.

## When to Use
Activate this skill when:
- Building reactive 3D components, interactive product showcases, and 3D hero sections.
- Managing 3D state using standard React hooks and context.
- Implementing camera controls, environment maps, and text in 3D with Drei.
- Overlaying interactive DOM UI onto 3D positions with `<Html>`.
- Adding cinematic post-processing effects (Bloom, Vignette, ChromaticAberration).

## Core Principles
1. **Delta Time in useFrame**: NEVER update positions by fixed constants. Always multiply by `delta` to ensure uniform speed on 60Hz, 120Hz, and 144Hz displays:
   ```tsx
   useFrame((state, delta) => {
     meshRef.current.rotation.y += delta * 0.5;
   });
   ```
2. **Zero React Rerenders in Render Loops**: Never call `useState` setter inside `useFrame`. Mutate Three.js object properties directly via refs.
3. **Suspense & Preloading**: Always wrap 3D asset loaders in `<Suspense fallback={<Loader />}>`. Preload models with `useGLTF.preload('/model.glb')`.

Read [r3f-patterns.md](references/r3f-patterns.md) and [drei-recipes.md](references/drei-recipes.md).

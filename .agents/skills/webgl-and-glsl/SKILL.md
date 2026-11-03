---
name: webgl-and-glsl
description: "Custom WebGL shaders and GLSL programming: vertex and fragment shaders, procedural noise, displacement mapping, custom post-processing, particle simulations, and GPU performance optimization."
---

# WebGL & GLSL Shaders

Deep technical guide for authoring custom GLSL vertex and fragment shaders in Three.js and raw WebGL.

## When to Use
Activate this skill when:
- Creating custom procedural backgrounds, liquid distortion, wave displacement, and grain textures.
- Building custom visual effects that standard Three.js materials cannot achieve.
- Writing custom post-processing passes.
- Building GPU-driven particle simulations.
- Optimizing shader calculations for mobile GPUs.

## Shader Architecture
- **Vertex Shader**: Computes vertex positions on screen (`gl_Position`), passes UV coordinates and normals to fragment shader via `varying`.
- **Fragment Shader**: Computes the color (`gl_FragColor` or `fragColor`) for every pixel/fragment on screen.
- **Uniforms**: Global variables passed from CPU to GPU (e.g., `uTime`, `uResolution`, `uMouse`).

Read [glsl-recipes.md](references/glsl-recipes.md) and [shader-math.md](references/shader-math.md).

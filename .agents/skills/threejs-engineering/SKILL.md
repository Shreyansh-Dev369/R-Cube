---
name: threejs-engineering
description: "Core Three.js WebGL scene architecture, rendering pipelines, scenegraph management, lights, materials, geometry instancing, GLTF/GLB asset optimization, raycasting, and postprocessing."
---

# Three.js Engineering

Professional WebGL engineering for high-performance 3D graphics on the web using Three.js.

## When to Use
Activate this skill when:
- Building vanilla Three.js scenes, custom render loops, and WebGL canvases.
- Optimizing 3D assets, DRACO/KTX2 texture pipelines, and memory lifecycles.
- Configuring physically-based rendering (PBR) materials, HDRI lighting, and shadow maps.
- Implementing geometry instancing (`InstancedMesh`) for rendering thousands of objects at 60fps.
- Managing disposal and avoiding GPU memory leaks.

## Core Best Practices
1. **DRACO & KTX2 Texture Optimization**: Never load raw, uncompressed 50MB GLTF files into a web browser. Compress geometries with DRACO mesh compression and compress textures with KTX2/Basis Universal. Target total 3D scene payload < 3MB.
2. **Instanced Rendering**: For repetitive elements (particles, forest, grid nodes), always use `InstancedMesh` to collapse draw calls from thousands down to 1.
3. **Strict Memory Cleanup**: WebGL objects are NOT garbage collected by JavaScript automatically. On unmount, traverse the scene and call `geometry.dispose()`, `material.dispose()`, and `texture.dispose()`.

Read [threejs-handbook.md](references/threejs-handbook.md) and [memory-cleanup.md](references/memory-cleanup.md).

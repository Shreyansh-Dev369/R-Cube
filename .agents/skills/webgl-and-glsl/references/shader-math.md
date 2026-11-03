# Shader Performance Checklist

1. **Avoid Branching**: Minimize `if/else` statements inside fragment shaders. Use `step()`, `smoothstep()`, and `mix()` instead.
2. **Precompute on CPU**: Never calculate static matrices or trigonometric constants repeatedly per-pixel on GPU. Calculate once on CPU and pass via uniform.
3. **Precision**: Use `precision mediump float;` on mobile platforms where 32-bit `highp` causes substantial battery and frame rate degradation.
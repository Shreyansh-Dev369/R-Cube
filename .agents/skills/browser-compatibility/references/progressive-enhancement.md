# Progressive Enhancement Guidelines

1. **CSS Feature Queries (`@supports`)**:
   ```css
   /* Fallback for browsers without container queries */
   .card-grid { display: grid; grid-template-columns: 1fr; }
   @media (min-width: 768px) { .card-grid { grid-template-columns: repeat(3, 1fr); } }

   /* Enhanced modern container query */
   @supports (container-type: inline-size) {
     .container { container-type: inline-size; }
   }
   ```
2. **WebGL Hardware Fallbacks**: If WebGL context creation fails (`gl === null`), gracefully degrade to a high-resolution static SVG or CSS radial illumination.
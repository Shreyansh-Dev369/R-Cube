# Mathematical Fluid Spacing & Typography

## Clamp Formula
```text
clamp(MIN_REM, CALC_FORMULA, MAX_REM)
Slope = (MAX_PX - MIN_PX) / (MAX_VIEWPORT - MIN_VIEWPORT)
Y-Intercept = MIN_PX - (Slope * MIN_VIEWPORT)
```
Example (H1: 32px at 375px viewport -> 64px at 1440px viewport):
`font-size: clamp(2rem, 1.3rem + 3vw, 4rem);`
`line-height: 1.15;`
`letter-spacing: -0.02em;`
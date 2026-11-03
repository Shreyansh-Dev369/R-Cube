# Dynamic Path Length Calculation in TypeScript

```ts
export function setupPathDrawing(pathElement: SVGPathElement) {
  const length = pathElement.getTotalLength();
  pathElement.style.strokeDasharray = String(length);
  pathElement.style.strokeDashoffset = String(length);
  pathElement.getBoundingClientRect(); // trigger layout reflow
  pathElement.style.transition = "stroke-dashoffset 1.6s cubic-bezier(0.16, 1, 0.3, 1)";
  pathElement.style.strokeDashoffset = "0";
}
```
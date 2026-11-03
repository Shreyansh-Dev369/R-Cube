# Deep Core Web Vitals Checklist

1. **LCP (Largest Contentful Paint)**:
   - Identify the LCP element (hero heading, hero image, or video poster).
   - Zero render-blocking JavaScript before the LCP element.
   - Inline critical font CSS and preconnect to external font origins.
2. **INP (Interaction to Next Paint)**:
   - Keep event handlers < 16ms.
   - Push heavy filtering to Web Workers if processing datasets > 1,000 items.
   - Use passive listeners for scroll/touch: `{ passive: true }`.
3. **CLS (Cumulative Layout Shift)**:
   - Never insert content above existing content without user initiation.
   - Use transform animations instead of animating height/top.
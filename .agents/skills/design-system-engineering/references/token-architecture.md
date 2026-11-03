# Semantic Token Architecture in Modern CSS

```css
:root {
  /* Surface */
  --surface-canvas: #ffffff;
  --surface-raised: #f8fafc;
  --surface-overlay: #ffffff;

  /* Text */
  --text-primary: #0f172a;
  --text-muted: #64748b;

  /* Borders & Rules */
  --border-subtle: rgba(15, 23, 42, 0.08);
  --border-prominent: rgba(15, 23, 42, 0.2);

  /* Brand Accent */
  --accent-base: #0f172a;
  --accent-contrast: #ffffff;
}

[data-theme="dark"] {
  --surface-canvas: #09090b;
  --surface-raised: #121215;
  --surface-overlay: #18181b;

  --text-primary: #f4f4f5;
  --text-muted: #a1a1aa;

  --border-subtle: rgba(255, 255, 255, 0.08);
  --border-prominent: rgba(255, 255, 255, 0.2);

  --accent-base: #fafafa;
  --accent-contrast: #09090b;
}
```
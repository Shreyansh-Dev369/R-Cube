# WCAG 2.2 AA Verification Checklist

1. **Perceivable**:
   - Text contrast ratio is at least 4.5:1 against its background (3:1 for large text >= 24px or bold >= 18px).
   - Non-text UI controls and active border boundaries have at least 3:1 contrast against adjacent colors.
   - All informative images have meaningful `alt` descriptions; decorative images have `alt=""` or `aria-hidden="true"`.
2. **Operable**:
   - All interactive controls are fully navigable and activatable with the Keyboard alone.
   - No keyboard traps.
   - Touch targets are at least 44x44px with adequate spacing.
3. **Understandable**:
   - Form inputs have associated visible `<label for="...">` tags.
   - Form error messages are explicitly linked to inputs via `aria-describedby`.
4. **Robust**:
   - Valid HTML, unique element IDs, appropriate ARIA roles.
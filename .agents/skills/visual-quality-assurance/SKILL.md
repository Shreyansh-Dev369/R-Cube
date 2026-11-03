---
name: visual-quality-assurance
description: "Rigorous pre-ship visual QA inspection workflow: multi-breakpoint layout verification, alignment audits, contrast checking, overflow detection, interaction state verification, and visual defect elimination."
---

# Visual Quality Assurance (VQA)

Methodical, rigorous visual quality assurance runbook for auditing and verifying web interfaces before delivery.

## When to Use
Activate this skill when:
- Performing pre-delivery audits on frontend pages.
- Checking layouts across responsive viewports.
- Verifying alignment, optical balance, and spacing consistency.
- Inspecting hover, focus, active, loading, empty, and error states.

## The 10-Point Pre-Ship Inspection
1. **Multi-Breakpoint Viewport Check**:
   - Mobile: 375px (iPhone mini/SE)
   - Mobile Plus: 414px / 430px (iPhone Pro Max)
   - Tablet Portrait: 768px (iPad)
   - Tablet Landscape / Small Laptop: 1024px
   - Standard Desktop: 1440px
   - Ultrawide: 1920px+
2. **Zero Horizontal Overflow**: Ensure no horizontal scrollbars appear on any mobile viewport.
3. **State Completeness**: Verify all 7 component states:
   - Default, Hover, Focus-Visible, Active/Pressed, Disabled, Loading/Skeleton, Empty/Error.
4. **Console & Network Cleanliness**: Verify zero uncaught JavaScript errors, zero 404 network asset failures, and zero unhandled promise rejections.

Read [qa-checklist.md](references/qa-checklist.md) and [stress-testing.md](references/stress-testing.md).

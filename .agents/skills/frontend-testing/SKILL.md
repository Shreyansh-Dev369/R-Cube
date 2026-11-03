---
name: frontend-testing
description: "Automated testing for web frontends: component testing (React Testing Library/Vitest), visual regression testing, end-to-end user flows (Playwright), and interaction contract verification."
---

# Frontend Testing

Engineering methodology for building resilient, comprehensive automated test suites for frontend web applications.

## When to Use
Activate this skill when:
- Writing component integration tests with Vitest and React Testing Library.
- Building end-to-end user journey tests with Playwright.
- Setting up visual regression snapshot testing.
- Verifying form submissions, authentication flows, and error boundaries.

## Testing Philosophy
1. **Test User Behavior, Not Implementation Details**: Query elements by accessible role (`getByRole('button', { name: /submit/i })`), placeholder, or text content rather than fragile CSS class selectors.
2. **Hermetic Test Isolation**: Each test runs in an independent browser context or clean DOM state with no leaky global variables.
3. **Mocking Network Boundaries**: Mock external API calls at the network layer (via MSW - Mock Service Worker) rather than mocking internal component hooks.

Read [playwright-handbook.md](references/playwright-handbook.md) and [test-patterns.md](references/test-patterns.md).

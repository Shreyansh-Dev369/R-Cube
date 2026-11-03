# Boundary Isolation & Dependency Inversion

1. Never import server-only packages (database drivers, file system modules, private API keys) into client-facing modules.
2. Use barrel files (`index.ts`) with caution to avoid breaking tree-shaking.
3. Enforce strict boundary rules preventing cross-feature horizontal imports without going through a shared public interface.
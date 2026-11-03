# Bundle Size & Tree-Shaking Discipline

1. **Audit Imports**: Import directly from submodules rather than monolithic barrels:
   - `import debounce from 'lodash-es/debounce'` NOT `import { debounce } from 'lodash'`.
   - `import { ChevronRight } from 'lucide-react'` (ensure bundler supports tree-shaking).
2. **Lazy Load Non-Critical Components**:
   - Use dynamic imports (`next/dynamic` or React `lazy()`) for heavy modals, 3D canvases, syntax highlighters, and data charts.
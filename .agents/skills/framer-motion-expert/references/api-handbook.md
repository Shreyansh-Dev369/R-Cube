# Complete Motion API Handbook

## 1. Variants Pattern
```tsx
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 350, damping: 25 }
  }
};
```

## 2. AnimatePresence Rules
- Every direct child of `AnimatePresence` MUST have a unique, persistent `key`.
- If using `mode="wait"`, previous component fully animates out before next component animates in.
- For route transitions in Next.js, wrap the page component in `<AnimatePresence mode="wait">` using `pathname` as the key.
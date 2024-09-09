---
title: Javascript
parent: Coding Standards
---

# Javascript Coding Standards

These are some general rules across all rise `.ts` and `.tsx` files

### Typing

Always use interfaces when defining types

```tsx
interface MyType {
  myProp: string;
}
```

### Functions

Use arrow functions instead of `function` keyword

```tsx
const myFunction = () => {};
```

When defining prop types for a function do that in-line

```tsx
const myFunction = ({ myProp }: { myProp: string }) => {};
```

### Importing and Exporting

Use named exports instead of `default` export

```tsx
export { MyComponent };
```

Every folder should have an `index.ts` that exports all named exports from the listed files

```tsx
export * from "./myFile";
```

When importing files from other `libs` always use the typed path configured in the `tsconfig.base.json`

```tsx
import { MyComponent } from "@rise/feature";
```

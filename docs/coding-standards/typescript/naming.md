---
title: "Naming Conventions"
sidebar_position: 2
---

### Files

- `.tsx` file names should be in **title case** except in certain circumstances (hooks and files under the `app` folder for NextJS)
- `.ts` file names should be in **camel case**

### Components

- Components should be in **title case** and the exported component should have the same name as the file.
- Your main page component should have the `Page` suffix

### Types

- Types should be in **title case** and not include `Type` as a suffix

### Functions

- Function names should be in **camel case**
- All hook functions must have the `use` prefix
- Any function that is being passed to a native event handler should have the `handle` prefix

```tsx
const handleOnClick = () => {
  console.log("I was clicked");
};
<Button onClick={handleOnClick}>Click me</Button>;
```

### Variables and Props

- Boolean variables/props should start with `should`, `has`, or `is`
- Variable and prop names should be in **camel case**

### Constants

- Constant names should be in **screaming snake case**

### URLs

- All URL paths should be in **kebab case**
- All URL query parameters should be in **kebab case**

### JSON

- All JSON properties should be in **camel case**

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

### Handlers and Callbacks
- Prefer using references to functions in handlers/callbacks over arrow functions. Special exceptions for a `set` from `useState` and `trackAction` from our tracking utils.
- Any function that is being passed to an event handler should have the `handle` prefix
```tsx
const handleOnClick = () => {
  console.log("I was clicked");
};
<Button onClick={handleOnClick}>Click me</Button>;
```
- Any prop that is a callback should have the `on` prefix
```tsx
const MyComponent = ({onClick} : {onClick: () => void})
```

### State hooks

When creating a local state variable with [useState](https://react.dev/reference/react/useState), it must follow the React state naming convention where the unpacked variables must be the name of the stateful value and a `setX` function for setting that value.

```tsx
const [count, setCount] = useState(0);
```

- The setter function **must** match the name of the stateful variable prefixed with `set`

### Variables and Props

- Boolean variables/props should start with `should`, `has`, or `is`
- Variable and prop names should be in **camel case**

### Constants

- Constant names should be in **screaming snake case**

### URLs

- All URL paths should be in **kebab case**
- All URL query parameters should be in **camel case**

### JSON

- All JSON properties should be in **camel case**

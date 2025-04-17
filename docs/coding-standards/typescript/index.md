---
title: Typescript
---

# Typescript Coding Standards

These are some general rules across all Rise `.ts` and `.tsx` files

### Typing

Always use interfaces when defining types

```tsx
interface MyType {
  myProp: string;
}
```

Always use type when defining primitive types

```tsx
type FavoriteFood = 'Pizza' | 'Burger' | 'Pasta' | 'Taco' | 'Sushi';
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

### Components

Try and pull out any complex logic into seperate components in the same file.

:::warning

Be careful to not nest your component definitions!

This causes unintended side effects when the parent component re-renders because it will redefine all nested components causing them to lose state.

:::

Example of **incorrect** code

```tsx
const MyComponent = () => {
  return (
    <div>
      {shouldShow ? (
        <p>This is a crazy multi-line chunk of code</p>
      ) : (
        <p>This is a different crazy multi-line chunk of code</p>
      )}
    </div>
  );
};
```

Example of **correct** code

```tsx
const FirstBigComponent = () => <p>This is a crazy multi-line chunk of code</p>;
const SecondBigComponent = () => (
  <p>This is a different crazy multi-line chunk of code</p>
);

const MyComponent = () => {
  return (
    <div>{shouldShow ? <FirstBigComponent /> : <SecondBigComponent />}</div>
  );
};
```

Example of **incorrect** code

```tsx
const WelcomePage = () => {
  return (
    <div>
      {firstName === '' ? (
        <p>Hello!</p>
      ) : firstName.length > 10 ? (
        <p>Hello {firstName}! Your name is so long!</p>
      ) : (
        <p>Hello {firstName}!</p>
      )}
      <p>Have a great time on our site!</p>
    </div>
  );
};
```

Example of **correct** code

```tsx
const WelcomeComponent = () => {
  const welcomeMessage = 'Hello';
  if (firstName === '') {
    welcomeMessage += '!';
  } else {
    welcomeMessage += `${firstName}!`;
    if (firstName.length > 10) {
      welcomeMessage += ' Your name is so long!';
    }
  }
  return <p>{welcomeMessage}</p>;
};
const WelcomePage = () => {
  return (
    <div>
      <WelcomeComponent />
      <p>Have a great time on our site!</p>
    </div>
  );
};
```

### Props

Order props by level of requirement

1. Required
2. Optional
3. Optional with default value

```tsx
const MyComponent = ({
  requiredProp,
  optionalProp,
  optionalDefault = 'optional',
}: {
  requiredProp: string;
  optionalProp?: string;
  optionalDefault?: string;
}) => {};
```

When using boolean props with defaults the default should always be false.

```tsx
const MyComponent = ({ shouldHide = false }: { shouldHide?: boolean }) => {};

<MyComponent shouldHide />;
```

### Importing and Exporting

Use named barrel exports instead of `default` export

```tsx
export { MyComponent };
```

Every folder should have an `index.ts` that exports all named exports from the listed files

```tsx
export * from './myFile';
```

When importing files from other `libs` always use the typed path configured in the `tsconfig.base.json`

```tsx
import { MyComponent } from '@rise/feature';
```

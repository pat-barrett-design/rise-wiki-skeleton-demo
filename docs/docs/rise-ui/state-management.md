---
title: State Management
sidebar_position: 3
---

## Description

[Zustand](https://zustand.docs.pmnd.rs/getting-started/introduction) is our state management system. We use this to store state between related components.

## Usage Guidelines

We should only be using a store in **very** specific circumstances.

### When to use

- Keeping track of state over multiple components that will later be saved to a permanent location

### When not to use

- Sharing states between components that will **not** be saved permanently

## How to use

### Setting up your store

1. Import zustand and immer middleware

```tsx
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
```

2. Determine what your store should look like and create an interface

```tsx
interface MyStore {
  mySavedData: string;
  mySecondaryData: string;
  myStoreActions: MyStoreActions; // We will get to this in the next step
}
```

3. Determine what actions you will need to interact with your store and create an interface

```tsx
interface MyStoreActions {
  setMySavedData: (newSavedData: string) => void;
  setMySecondaryData: (newSecondaryData: string) => void;
}
```

4. Create the initial store

```tsx
const useMyStore = create<MyStore>()(
  immer((set) => ({
    mySavedData: undefined,
    mySecondaryData: undefined,
    myStoreActions: {
      setMySavedData: (newSavedData) =>
        set((state) => {
          state.mySavedData = newSavedData;
        }),
      setMySecondaryData: (newSecondaryData) =>
        set((state) => {
          state.mySecondaryData = newSecondaryData;
        }),
    },
  }))
);
```

5. Break your store up into individual slice hooks

```tsx
const useMySavedData = () => useMyStore((state) => state.mySavedData);
const useMySecondaryData = () => useMyStore((state) => state.mySecondaryData);
const useMyStoreActions = () => useMyStore((state) => state.myStoreActions);
```

6. Export your new slice hooks **not** the store hook

```tsx
export { useMySavedData, useMySecondaryData, useMyStoreActions };
```

### Using your store

Your store is accessed via the slice hooks you set up in the previous steps.

```tsx
const mySavedData = useMySavedData();
const { setMySavedData } = useMyStoreActions();

if (!mySavedData) {
  setMySavedData('new data!');
}
```

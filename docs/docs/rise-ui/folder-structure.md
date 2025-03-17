---
title: 'Folder Structure'
sidebar_position: 3
---

## Nx

Nx is our build system

### Our workspace structure

```
apps/                      <---- deployable artifact
  web/                     <---- Next.js app

libs/                      <---- contains logic and code
  features/                <---- app specific features
    email/
    ...

  shared/                  <---- shared features
    @ctct/                 <---- grouping folder
      data-query/          <---- data-query library
      ...
```

## Next.js

Next.js is our web development framework

![How route segments map to URL segments](https://nextjs.org/_next/image?url=https%3A%2F%2Fh8DxKfmAPhn8O0p3.public.blob.vercel-storage.com%2Fdocs%2Flight%2Froute-segments-to-path-segments.png&w=3840&q=75)

### Our app structure

```
app/
  layout.tsx              <---- global layout
  (app)/                  <---- route group
    layout.tsx            <---- route specific layout
    email/                <---- path folder
      page.tsx            <---- page to display
```

The above structure would create a page that shows up at `/email` you can learn more about Next.js routing [here](https://nextjs.org/docs/app/building-your-application/routing/route-groups).

## Feature package structure

Here is the proper structure when creating a new feature package in `lib/features`

```
[new-feature]/
  index.ts
  ...other config files
  src/
    shared/
      components/
      utils/
      types/
    [new-feature]/
      components/
      utils/
      types/
      store/
      [NewFeature]Page.tsx
```

**shared**

Folder that contains shared components/utils/types that multiple of your pages will need

**[new-feature]**
:::note

We are using **kebab-case** for folder names

:::
Folder that represents a page in your feature.

**components**

Contains any additional components your feature will need to render the main page component

**utils**

:::note

We are using **utils** instead of **helpers** for this folder name

:::
Contains any utility functions, constants, and `logger.ts`

**store**

Contains store information **only when needed** to learn more about how we are using stores click [here](./state-management)

**types**

Contains any types you need to share between files in your feature

**NewFeaturePage.tsx**

The main page component of your feature. If your feature is only a reusable component then you won't have this

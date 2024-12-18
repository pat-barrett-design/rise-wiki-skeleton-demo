---
title: 'Next.js'
sidebar_position: 1
---

# Next.js Practices

These are rules due to the nature of [Next.js](https://nextjs.org/) and server side rendering

### Client side rendering

We want to put off doing client side rendering as much as possible. This means `page.tsx` should practically **never** have `'use client'`

> Remember once `'use client'` is set on a component all child components and modules imported into it are considered part of the client bundle.

### Routing

#### Client Components

**Cases to use `<Link>`**

When moving between **internal** pages in **client components** the `<Link>` component from `next/link` is preferred. This component includes prefetching so pages will be ready to display as soon as they are navigated to.

1. Any **internal** link on the page

```tsx
<Link href="/my-path">Link to redirect</Link>
```

2. A button that is used **only** to redirect to **internal** links

```tsx
<Button asChild>
  <Link href="/my-path">Button to redirect</Link>
</Button>
```

**Cases to use `<a>`**

1. Any of the above `<Link>` cases but the link is **external**
2. If you are using special href syntax `tel:`, `mailto:`, `sms:`

**Cases to use `router.push()`**

1. A button that has to do some action before conditionally redirecting you

```tsx
const handleOnClick = () => {
  const isSuccess = submitForm();
  if (isSuccess) router.push('/my-success-page');
};
<Button onClick={handleOnClick}>Submit form</Button>;
```

#### Server Components

When moving between pages in **server components** always use `redirect`

```tsx
if (!features.canSeePage) {
  redirect('/not-found');
}
```

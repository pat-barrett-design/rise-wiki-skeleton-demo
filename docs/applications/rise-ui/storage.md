---
title: Storage
sidebar_position: 4
---

## Naming

We follow a simple naming convention for our web storage.

```
{feature}.{key(s)}
```

These can be further broken down as you see fit.

For example the contents of the table on the `/contacts` page is

```
contacts.table
```

while the table on the `/contacts/list` page is

```
contacts.list.table
```

## How to use

When using `localStorage` and `sessionStorage` in `rise-ui` the use of `window.localStorage` directly is banned. Instead you must use `safeLocalStorage` and `safeSessionStorage`. These are wrappers for the default web storage that handle errors around SSR and storage being full.

You can save your data either as a large JSON blob (ex. the contents of a zustand store) or save small pieces of data directly (ex. a boolean representing if the user has signed TOS)

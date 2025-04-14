---
title: Overview
sidebar_position: 1
---

<Summary>
  A Library of React components that encapsulate our design language in code.
</Summary>

The Rise design system is a collection of components that are the building blocks to **kickstart development** of your application interface, reducing development time and effort by providing the scaffolding and boilerplate that often comes with spinning up a new UI (think buttons, inputs, tables, etc).

The consistency that comes with using a common, shared set of UI components across our products helps to create a **solid, reliable user experience** for our customers. This includes a defined color palette, typography system, consistent sizing and spacing, and more. Our components are also built with accessibility in mind, incorporating keyboard and screen-reader friendly features.

To **provide maximum freedom and re-use**, these components are intentionally free of business logic. This separation of concerns allows for greater flexibility. Teams can easily wrap our core components in their own custom components, adding the specific business logic required for their application. (For example, you might use our core `Button` component and create a `SubmitButton` component within your application that handles form submission logic.) This approach allows teams to tailor the behavior of components to fit their specific needs without having to modify the core design system.

## Technical Details

Our components are built using [TypeScript](https://www.typescriptlang.org/), providing robust type safety. This helps prevent common errors during development and improves the developer experience, especially within TypeScript-aware IDEs.

We use [Tailwind CSS](https://tailwindcss.com/) for styling. You'll see that all of our tailwind classes are prefixed with `r-` to avoid any potential namespace collisions with your own application's CSS.

## What Next?

To get started on using the library, check out our comprehensive [component docs](../components/), which includes **API references and usage guidelines**. Head over to our Storybook to find examples of our [components in action](https://rise-storybook.qa.rise.ctct.io/?path=/docs/components-accordion--docs).

Need to **tweak component styling** beyond what we provide via props? See our guide to [Theming](./theming) for information on customizations, overrides, and other styling options.

For more information on **accessibility and why it's important**, [see this document](../resources/accessibility).

Want to **contribute**? Take a look at our [contribution guidelines](https://github.roving.com/rise/rise-ui/blob/main/CONTRIBUTING.md) to familiarize yourself with our processes and standards. Then take a peak at our [source code](https://github.roving.com/rise/rise-ui/tree/main/libs/shared/@ctct/ui-core).

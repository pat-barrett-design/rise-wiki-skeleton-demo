---
title: Overview
sidebar_position: 1
---

<Summary>
  A library of React components that encapsulate our design language in code.
</Summary>

The Rise design system is a collection of components that helps teams **kickstart UI development**. It reduces development time and effort by providing the scaffolding and boilerplate that often come with building common interface patterns (think buttons, inputs, and tables).

The consistency that comes with using a common, shared set of UI components across our products helps to create a **solid, reliable user experience** for our customers. This includes a defined color palette, typography system, consistent sizing and spacing, and more. Our components are also built with accessibility in mind, incorporating keyboard and screen-reader friendly features.

To **provide maximum flexibility and reuse**, these components are intentionally free of business logic. Teams can wrap core components in their own custom components to add application-specific behavior. For example, you might use our core `Button` component and create a `SubmitButton` in your application that handles form submission logic. This separation of concerns lets teams tailor behavior without modifying the core design system.

## Technical Details

Our components are built using [TypeScript](https://www.typescriptlang.org/), providing robust type safety. This helps prevent common errors during development and improves the developer experience, especially within TypeScript-aware IDEs.

We use [Tailwind CSS](https://tailwindcss.com/) for styling. Our Tailwind classes are prefixed with `r-` to avoid namespace collisions with your application's CSS.

### Library Packages

Rise is published as two libraries:

- `@ctct/ui-core`: foundational building blocks (tokens, primitives, and broadly reusable components).
- `@ctct/ui-extended`: higher-level and more specialized components built for richer product use cases.

Many `ui-extended` components build on top of `ui-core`, so most teams start with `ui-core` and adopt `ui-extended` as needed.

Teams are encouraged to create application-specific components by composing `ui-core` building blocks in feature code (for example, custom form sections, list items, or page-specific cards).

A component is usually a good candidate to move from feature code into `ui-extended` when it:

- solves a shared problem across multiple products or teams,
- has a stable API and clear accessibility expectations,
- benefits from centralized maintenance and documentation.

## What Next?

To get started with the library, check out our comprehensive [component docs](../components/), including **API references and usage guidelines**. You can also browse [components in Storybook](https://rise-storybook.qa.rise.ctct.io/).

Need to **tweak component styling** beyond what we provide via props? See [Theming](./theming) for customization, overrides, and other styling options.

For more information on **accessibility and why it matters**, [see this document](../resources/accessibility).

## Contribute or Request Work

Want to **contribute** to Rise directly? Review our [contribution guidelines](https://github.roving.com/rise/rise-ui/blob/main/libs/shared/%40ctct/ui-core/CONTRIBUTING.md) to familiarize yourself with our standards and workflow. Then explore the source code for [ui-core](https://github.roving.com/rise/rise-ui/tree/main/libs/shared/@ctct/ui-core) and [ui-extended](https://github.roving.com/rise/rise-ui/tree/main/libs/shared/@ctct/ui-extended).

Need new design system work from the core team (for example, a new component, enhancement, or support request)? Submit a request through the [CPD Jira intake form](https://ctct.atlassian.net/jira/software/c/projects/CPD/form/12534).

For ongoing collaboration and design references:

- Join the [Design System Slack channel](https://constantcontact.enterprise.slack.com/archives/C08PR69N1HV).
- Browse the [Rise Design System Figma library](https://www.figma.com/design/sQTQoPOMEnfWOJbJgEhkgv/Rise-Design-System?m=auto).

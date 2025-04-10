---
title: FEKit to Rise Conversion Guide
sidebar_position: 1
---

This guide is intended as an example of what to expect when transitioning FEKit code to Rise. To set the foundation, FEKit is a Design system that includes a comprehensive set of standards, documentation, re-usable components and more importantly design principles that dictated its limitations. Unlike FEKit, Rise is an utility-first framework that provides low-level utility classes to style your elements. It also contains a flexible Design System that combines a re-usable set of components using the utility framework.

## FEKit

The FEKit Design System, aka DOG (Design Obedience Guardrails) is opinionated as implied by the nickname, but also from the configuration-based style approach. It was specifically designed to set up the guardrails/business logic of each component. The component features are controlled via props, and the props set up the styling classes behind the scenes. In theory, a developer never needs to write component styling.

Note: FEKit's styling was loosely Bootstrap based.

## Rise

By design, Rise is not opinionated from its composition based approach and provides the simple scaffolding without business logic. Each component only has the minimal component specific styling but nothing else. Rise is based on [Tailwind CSS](https://tailwindcss.com/)'s utility class based system.

You'll have to familiarize yourself with TailwindCSS when contributing to the Rise ecosystem. To avoid any potential namespace collisions with your own application's CSS, you'll need to prefix tailwind classes with `r-`.

## How do I convert a FEKit component to Rise?

Moving to Rise is an opportunity to critically evaluate our user experience and ensure that we are only including what is necessary for our users. Moving from FEKit to Rise represents more than just rebuilding a user interface, it is a rethink of how we build our product top to bottom. By the nature of the differences in API between FEKit and Rise, a refactor is required.

Let's use the Alert component as an example. FEKit's version contains [12 props](https://github.roving.com/pages/ES/ctct-ui-react/history/8.64.1/index.html#!/Alert):
<BulletedList
items={['message', 'actions', 'backgroundImage', 'data-qe-id', 'glyph', 'glyphSize', 'heading', 'kind', 'onDismiss', 'size', 'style', 'variant']} />
vs Rise's that only contains [5 props](https://github.roving.com/pages/rise/rise-wiki/design-system/components/alert):

<BulletedList
items={['color', 'variant', 'layout', 'onClose', 'style' ]} />
plus [6 sub components](https://github.roving.com/pages/rise/rise-wiki/design-system/components/alert#subcomponents):
<BulletedList
items={['AlertIcon', 'AlertContent', 'AlertBody', 'AlertDescription', 'AlertTitle', 'AlertAction' ]} />

As noted from the above differences, most of Rise components use sub components instead of props to control the data, hence the drastic difference in main component props. Having less props improves predicatability and cognitive load (both designers and developers will understand what's available and how to use it). It also will make it easier to update, refactor, reduces technical debt and improves performance.

By having a mix of a utiliy-based approach with a Design System we can strike a balance between the two, not too rigid without adding unnecessary complexity while providing essential props to each components.

A scaffoling comparison would look something like this:

### FEKit's configuration-based approach:

```tsx
<Alert
  kind="info"
  heading="We've just released a new feature"
  message="Esse elit ex id aliquip ipsum mollit aliqua esse. Excepteur aliqua enim pariatur commodo proident anim et ipsum eu pariatur in sunt. Amet cupidatat duis qui nulla."
/>
```

### vs. Rise's composition-based approach:

```tsx
<Alert color="primary">
  <AlertIcon>
    <AlertCircleIcon className="r-h-5 r-w-5" />
  </AlertIcon>
  <AlertContent>
    <AlertBody>
      <AlertTitle>We've just released a new feature</AlertTitle>
      <AlertDescription>
        Esse elit ex id aliquip ipsum mollit aliqua esse. Excepteur aliqua enim
        pariatur commodo proident anim et ipsum eu pariatur in sunt. Amet
        cupidatat duis qui nulla.
      </AlertDescription>
    </AlertBody>
  </AlertContent>
</Alert>
```

In the FEKit example, the `kind` sets the icon, icon size, icon position and color tone of the alert. The `heading` prop sets it in first position above the `message` text.

In the Rise example, you'll need to pass the specific icon for the alert variant, in this case the `<AlertIcon />`. Meaning you can have any icon with any variant. You will also need to pass an icon size, and the other FEKit props translated to their new Rise [sub component](../components/alert#subcomponents) equivalents, e.g.: FEKit's `message` prop equals Rise's `<AlertDescription>`. The `<Alert />` color prop sets the color tone and some default padding, but otherwise the user needs to build it using sub components as needed.

<table>
<tr><th>FEKit's prop</th><th>Rise's (sub-)component</th></tr>
<tr><td width="50%">`<Alert kind="info" ...>`</td><td>`<Alert color="primary"><AlertIcon><AlertCircleIcon className="r-h-5 r-w-5" /></AlertIcon>...</Alert>`</td></tr>
<tr><td>`<Alert heading="some heading" ...>`</td><td>Inside of **AlertContent -> AlertBody**:<br />`<AlertTitle>some heading</AlertTitle>`</td></tr>
<tr><td>`<Alert message="some message" ...>`</td><td>Inside of **AlertContent -> AlertBody**:<br />`<AlertDescription>some message</AlertDescription>`</td></tr>
</table>

Not every component would have a direct prop to sub-component conversion like this example, but in theory, you should be able to build just about anything in Rise.

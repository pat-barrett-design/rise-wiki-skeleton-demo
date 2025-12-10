---
title: Display Modes
---

<Summary>PWA display mode styles</Summary>

## What are display modes in PWA?

Display modes define the window experience for your Progressive Web App (PWA). They determine how your app appears when installed and launched from the system, controlling whether browser UI elements are visible and how much screen space is available for your content.

The main display modes are:

- **Fullscreen**: Immersive experience with 100% of the screen (hides status bar and navigation bar)
- **Standalone**: App-like experience without browser navigation UI, but may include browser-controlled menus
- **Minimal UI**: Minimal browser interface with basic navigation controls (back button, reload, etc.)
- **Browser**: Default fallback mode that displays the PWA in a browser tab

If a particular display mode isn't supported, the browser will fall back to the next available mode in the chain: fullscreen → standalone → minimal-ui → browser.

For more details, see the [web.dev guide on PWA display modes](https://web.dev/learn/pwa/app-design#media_queries).

## Variants
<BulletedList
  items={[
    '**r-standalone:** When app is installed and running in standalone mode',
    '**r-fullscreen:** When app is in fullscreen mode',
    '**r-minimal-ui:** When app is running in a browser tab',
    '**r-browser:** When app is running in a browser tab',
  ]}
/>
## Usage Guidelines

export const dos = [
  'Use **r-standalone** when you need to adjust layouts or spacing for installed PWA mode, where there\'s no browser chrome and more screen space is available.',
  'Use **r-fullscreen** when you need to style for fullscreen mode, where the app takes up the entire screen.',
  'Use **r-minimal-ui** when you need to account for minimal browser UI elements that may be visible.',
  'Use **r-browser** when you need to style specifically for the browser tab experience, accounting for browser chrome and navigation elements.',
  'Use display mode variants to optimize UI elements (like headers, navigation, or spacing) based on available screen.',
  'Use display mode variants when you need to hide or show elements that are only relevant in specific display contexts.',
];

export const donts = [
  'Don\'t use display mode variants for responsive breakpoints—use standard Tailwind breakpoints (sm:, md:, lg:, etc.) instead.',
  'Don\'t use display mode variants for device-specific styling—use device detection or media queries for that purpose.',
  'Don\'t use display mode variants when the same styles work consistently across all display modes.',
  'Don\'t use **r-minimal-ui** and **r-browser** interchangeably—they represent different PWA display states.',
];

<Guidelines dos={dos} donts={donts} />

### Usage

As we use Tailwind CSS, display mode variants can be utilized in your styles by prefixing your utility classes with the display mode variant name followed by a colon.

```html
<!-- Hide installation prompt when app is in standalone mode -->
<div class="r-block r-standalone:r-hidden">
  <button>Install App</button>
</div>

<!-- Adjust padding for standalone mode where more space is available -->
<header class="r-p-4 r-standalone:r-p-6">
  <h1>App Title</h1>
</header>

<!-- Show back button only in minimal-ui mode -->
<button class="r-hidden r-minimal-ui:r-block">
  Back
</button>

<!-- Optimize layout for fullscreen mode -->
<div class="r-max-w-4xl r-fullscreen:r-max-w-full">
  <main>Content</main>
</div>

<!-- Different spacing for browser vs standalone -->
<div class="r-mt-4 r-browser:r-mt-8 r-standalone:r-mt-2">
  <section>Content section</section>
</div>
```


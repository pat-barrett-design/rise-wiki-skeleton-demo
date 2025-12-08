---
title: Overview
---

The Rise banner system provides a unified way to display global alerts to users.

Banners are categorized by priority:
1. **System**
2. **Account**
3. **Promo**
<br/>

Promo banners are defined in Statsig, account banners are defined in code, and system banners are defined in the `system > system_message` application setting.

If there is a banner in a higher category, then it will show instead of **any** banner in a lower priority (ex: if there is an account banner triggered to display then it will always display instead of a promo banner).
> The only exception to this are account banners that are allowed to show alongside a system banner, in which case two banners can show--the system banner and one account banner.

## Interface/typing
The core `Banner` type allows for configuring text, icon, dismiss behavior, color, layout, and a button. There are defaults for almost everything, only `id` and either `header` or `text` are required for promo banners, account banners only additionally require `icon`.
```typescript
id: string;
header: LanguageObject;
text: LanguageObject;
icon: IconName; // defaults to 'GemIcon' for promo banners
dismissible?: 'temporarily' | 'session' | 'never'; // defaults to 'temporarily'
color?: AlertColor; // defaults to 'primary' for account banners, 'accent' for promo banners
layout?: 'inline' | 'stacked'; // defaults to 'inline'
button?: BannerButton;
```

### LanguageObject (header/text)
To allow for future multi-language requirements, text fields require an object with locales and their respective strings. For now we can just define `"en"` as the only locale.
```
{
  "en": "this is the text that will be displayed"
}
```

### Dismiss types
1. `temporarily`: will show again on navigating to another page
2. `session`: will hide for the rest of the session, but show if the tab is closed/reopened
3. `never`: will not have the ability to dismiss

### Color
Color is a string of any of the options for [Alert's color prop](https://github.roving.com/pages/rise/rise-wiki/design-system/components/alert#props)

### Layout
The `layout` prop of the [Alert component](https://github.roving.com/pages/rise/rise-wiki/design-system/components/alert#props)

### Button
```typescript
{
  text: LanguageObject;
  href: string; // can accept topLocations (ex: 'plansAndPricing')
  color?: ButtonColor; // see Button color prop
  variant?: 'link' | 'filled' | 'outline' | 'transparent'; // see Button variant prop
  size?: ButtonSize; // see Button size prop
}
```
Most of the Button values directly pass through to the [Button component props](https://github.roving.com/pages/rise/rise-wiki/design-system/components/button#props)

The `href` accepts absolute and relative URLs, but will also translate strings corresponding to a top location into the corresponding URL.

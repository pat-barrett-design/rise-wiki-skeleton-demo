---
title: Adding a New Page
sidebar_position: 3
---

# Adding a New Page to Rise

This guide will walk you through the process of adding a new page to Rise. You'll need to make changes in both the `rise-ui` and `app-gateway` repositories.

## Frontend (rise-ui)

### 1. Create the Page File

Create a new directory and page file in `apps/web/app/(app)/(nav)/` for pages that should appear in the main navigation, or `apps/web/app/(app)/(no-nav)/` for pages that should not appear in navigation:

```tsx
// apps/web/app/(app)/(nav)/your-feature/page.tsx
import { YourFeaturePage } from '../../../../components';

const Page = () => {
  return (
    <div data-pagename="Your Feature" className="r-h-full">
      <YourFeaturePage />
    </div>
  );
};

export default Page;
```

This will create a page on the route `/your-feature` based on the folder name you defined.

Note: During development, before making the necessary updates to app gateway, you will only be able to view this page by visiting `/_rise/your-feature`, a special L1-only redirect.

### 2. Create the Page Component

Create a new directory in `apps/web/components/` for your page components:

```tsx
// apps/web/components/YourFeature/YourFeaturePage.tsx
import { Heading } from '@ctct/ui-core';
// Import other components as needed

const YourFeaturePage = () => {
  return (
    <div className="r-px-0 r-py-5 sm:r-px-12 sm:r-py-10 r-flex r-flex-col r-min-h-0 r-h-full r-gap-5">
      <div className="r-w-full r-flex r-flex-col">
        <Heading level="h5" className="r-pb-6 r-px-4">
          Your Feature Title
        </Heading>
        {/* Add your page sections here */}
      </div>
    </div>
  );
};

export { YourFeaturePage };
```

### 3. Create Component Index File

Create an index file to export your components:

```tsx
// apps/web/components/YourFeature/index.ts
export * from './YourFeaturePage';
```

### 4. Update Main Components Index

Add your new component to the main components index:

```tsx
// apps/web/components/index.ts
export * from './YourFeature';
```

### 5. Add E2E Tests

Create a new test file in `apps/rise-ui-e2e/integration/your-feature/`:

```tsx
// apps/rise-ui-e2e/integration/your-feature/yourfeature.spec.ts
import { expect, test } from '@playwright/test';

test.describe('your feature page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/your-feature');
  });

  test('displays the page title', async ({ page }) => {
    const title = page.getByRole('heading', { name: 'Your Feature Title' });
    await expect(title).toBeVisible();
  });

  // Add more tests for your page components
});
```

### 6. Update Navigation (if needed)

If your page is in the `(nav)` directory and needs to be accessible from navigation, update the navigation links:

```tsx
// libs/legacy-page/src/components/sitenav/links.ts
{
  label: 'Your Feature Label',
  href: `/your-feature`,
  icon: 'YourIcon' as const,
  shouldRender: () => true,
}
```

## Backend (app-gateway)

When adding a new page to Rise, you need to configure the app-gateway to properly handle the new routes. Follow these steps:

### 1. Configure SSO Filter Bypass

In `src/main/java/com/constantcontact/appgateway/config/WebConfiguration.java`:

i. Add your new path to the `SSO_FILTER_BYPASS_PATHS` array:

```java
private static final String[] SSO_FILTER_BYPASS_PATHS = {
    // ... existing paths ...
    "/your-feature/**"  // Add your new path here
};
```

ii. Add your new path to the filter registration:

```java
filterRegistrationBean.addUrlPatterns("/your-feature/*");
```

### 2. Configure Rise Interceptor

In `src/main/java/com/constantcontact/appgateway/interceptors/RiseInterceptor.java`:

Add your new path to the `RISE_MWEB_PATH_PATTERN` array:

```java
private static final String[] RISE_MWEB_PATH_PATTERN = {
    // ... existing paths ...
    "/your-feature/**"  // Add your new path here
};
```

## Key Points to Remember

### Frontend

- Follow the existing component structure in `apps/web/components/`
- Add appropriate e2e tests in the corresponding feature directory under `apps/rise-ui-e2e/integration/`
- Use the `data-pagename` attribute for analytics tracking

### Backend

- Always use `/**` for path patterns in arrays to match all subpaths
- Use `/*` for filter registration patterns
- Make sure to add the path in both the SSO filter bypass and Rise interceptor configurations
- Test the new routes to ensure they work correctly in both authenticated and unauthenticated states

## Testing

Follow the instructions in the app-gateway readme to test the route. Make sure to:

1. Test the page in both authenticated and unauthenticated states
2. Verify that the SSO filter bypass works correctly
3. Confirm that the Rise interceptor properly handles the new route
4. Run the e2e tests to ensure the page works as expected

## Deployment

After implementing your changes:

- Deploy app-gateway changes first, as they are required for the new routes to work

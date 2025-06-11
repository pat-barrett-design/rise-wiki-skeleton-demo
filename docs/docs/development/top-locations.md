---
title: Top Locations
sidebar_position: 4
---

# TopLocations

## Overview
Top locations is a centralized URL management system in the Rise UI application. It provides a single source of truth for feature and section URLs across the application, making it easier to maintain and update paths without modifying multiple components.

## Technical Details

### Type definition
```typescript
type TopLocations = Record<string, string>;
```
TopLocations is a TypeScript type that represents a mapping of location keys to their corresponding URLs.

### Data source
TopLocations data is fetched from a CDN endpoint:
```
${process.env.NEXT_PUBLIC_URL_DISTUI_ROSTER}/topLocations.js
```

The data is cached for 10 minutes to optimize performance and reduce server load.

## Usage

### Accessing top locations
Components can access toplocations using the `useListDistuiTopLocations` hook:

```typescript
import { useListDistuiTopLocations } from '@ctct/data-query';

const MyComponent = () => {
  const { data: topLocations } = useListDistuiTopLocations();
  
  return (
    <a href={topLocations?.createNewsletter}>
      Create Newsletter
    </a>
  );
};
```

### Common Use Cases

1. **Navigation**
   - Global navigation links
   - Feature access control
   - Section routing

2. **Feature Access**
   - SMS features
   - Automations
   - Surveys
   - Partner features

## Available Locations

Here are some of the commonly used toplocations:

| Key | Description |
|-----|-------------|
| `createNewsletter` | URL for creating newsletters |
| `createSocialPost` | URL for creating social posts |
| `createEventMarketingV2` | URL for creating events |
| `contactsUnsubscribe` | URL for managing unsubscribed contacts |
| `partnersTemplatePicker` | URL for the template picker |
| `smsHubPage` | URL for SMS features |
| `surveyHubPage` | URL for surveys |
| `brandkitPage` | URL for brand kit management |
| `integrations` | URL for integrations page |
| `contactsGrowthCenter` | URL for the contacts growth center |

## Best Practices

1. **Always use the hook**
   - Use `useListDistuiTopLocations` instead of hardcoding URLs
   - This ensures URLs are always up to date

2. **Handle loading states**
   - The hook returns data that might be undefined initially
   - Always check for the existence of the required URL before using it

3. **Error handling**
   - Implement proper error handling when toplocations are not available
   - Provide fallback behavior when needed

## Example Implementation

```typescript
import { useListDistuiTopLocations } from '@ctct/data-query';
import { Button } from '@ctct/ui-core';
import { trackAction } from '@ctct/rise';

const QuickActionButton = () => {
  const { data: topLocations } = useListDistuiTopLocations();

  const handleClick = () => {
    trackAction('Click', 'Quick action button');
  };

  return (
    <Button 
      variant="filled" 
      onClick={handleClick}
      disabled={!topLocations?.createNewsletter}
    >
      <a href={topLocations?.createNewsletter}>
        Create Newsletter
      </a>
    </Button>
  );
};
```

## Troubleshooting

If you encounter issues with toplocations:

1. Check if the CDN endpoint is accessible
2. Verify that the required location key exists in the toplocations data
3. Ensure the component is properly handling loading and error states
4. Check the network tab in browser dev tools for any failed requests to the toplocations endpoint
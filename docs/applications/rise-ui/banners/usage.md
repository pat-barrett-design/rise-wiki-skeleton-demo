---
title: Usage
---
## Statsig (promo) banners

Statsig banners are managed via the Statsig [Promo Banner Config](https://console.statsig.com/3Typ1PnhGx94KaGhU6T9Bb/dynamic_configs/promo_banner_config). This allows for targeting users with data available in Statsig and updating banner config without code changes/deploys.

### Setup/Configuration

1. Add a new rule in [Promo Banner Config](https://console.statsig.com/3Typ1PnhGx94KaGhU6T9Bb/dynamic_configs/promo_banner_config) in Statsig
2. Set the criteria for which users should see the banner and set the Split% to 100% `variant`
    - The environments field should be set to exclude production until it's ready to roll out to customers
3. Decide if you want a simple config or if you want to run an experiment. Follow the examples below
    - Simple configs only allow for one variant and no tracking within Statsig
    - Experiments allow for multiple variants and tracking within Statsig

### Simple Config
Set the `variant` return JSON to the desired banner, ex:
```json
{
  "banner": {
    "id": "promo-summer-2025",
    "text": { "en": "Get **50% off** your next month with code **SUMMER25**!" },
    "button": {
      "text": { "en": "Claim offer" },
      "href": "/pages/myaccount/base/purchase/plans-and-pricing?promoCode=SUMMER25",
      "variant": "outline"
    }
  }
}
```
:::warning
Use relative URLs paths for `href` so they will work properly in all environments. Ex: `/pages/myaccount/base/purchase/plans-and-pricing`
:::

### Experiment

To use an experiment for a promo banner, create an experiment in Statsig using the `promo_banner` template:

![Statsig: experiment template](/img/rise-ui/banner-experiment.png)

Set the value of `banner` under the test variant to the desired banner config--the template provides an outline config to get you started.

![Statsig: experiment template parameters](/img/rise-ui/banner-experiment-params.png)

Then set the `variant` JSON to the experiment ID:
```json
{
  "experiment": "banner_summer_promo"
}
```

---

## Account Banners

Account banners are defined in code and triggered by specific logic (e.g., payment failed, trial expired).

### Implementation

1.  Navigate to `libs/features/banners/src/banners/`.
2.  Create a new file (e.g., `myNewBanner.ts`) exporting a `BannerDefinition`.
3.  Import the banner in `priority.ts` and set the priority in the priority array.

### Example

```typescript
const AccountCancelled: BannerDefinition = {
  id: 'account-cancelled',
  header: { en: `We're sorry, but your subscription has been cancelled.` },
  text: {
    en: `You no longer have access to some features. Please go to [account settings](plansAndPricing) and make a payment to continue using Constant Contact.`,
  },
  shouldShow: async (queryClient: QueryClient, accountId: number) => {
    const plan = await queryClient.fetchQuery(
      query.accounts.plan._ctx.retrieve({
        accountId,
      })
    );
    return plan.status === 'C';
  },
  shouldShowAlongsideSystemMessageBanners: true,
  icon: 'AlertCircleIcon',
  dismissible: 'session',
  color: 'warning',
  layout: 'inline',
  button: {
    text: { en: 'My Account' },
    href: 'plansAndPricing',
    color: 'primary',
  },
};
```

## Testing
For Statsig-powered banners, you can test by setting an override in Statsig for an account (or cookie override)


For account banners, you can force one to appear (bypassing `shouldShow` checks) by adding the `showBanner` query parameter to the URL, ex: `?showBanner=list-review`

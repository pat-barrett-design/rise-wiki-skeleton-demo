---
title: Troubleshooting
---

<Summary>A troubleshooting guide to help you get unstuck with local development</Summary>

## Cert issues
:::info
When running the rise-ui for the first time, if you're using Chrome, you need to enable `Local Network Access` permission in order for the cert to load.
:::

### You already have a valid cert, but a blank page is loading instead.
If you get a `NET::ERR_CERT_DATE_INVALID` error, it means your browser can't verify the website's security certificate because the certificate's dates are invalid.

In this case, you can force a new cert generation by running in the terminal:

```bash
node -e "import('@expo/devcert').then(module => module.uninstall())"
```

This will remove the old cert. After that, you can run `npm run dev` again and go through the same process to generate the new one. This process only needs to be done once.
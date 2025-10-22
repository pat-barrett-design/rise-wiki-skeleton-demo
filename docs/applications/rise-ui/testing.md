---
title: 'Testing'
sidebar_position: 3
---

## Unit testing

We use [vitest](https://vitest.dev/) and [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) for our unit tests.

### Running tests

To run the full suite of tests in watch mode

```
npm run test:unit
```

To run an individual test

```
npm run test:unit -- --run "{testname}.test.tsx"
```

### Using the testing playground

React Testing Library comes with a built in playground that helps you take some of the guess work out of writing unit tests.

To access the playground add this line of code after you have rendered your component.

```jsx
screen.logTestingPlaygroundURL();
```

This will log a URL to the console that you can paste in your browser to see what HTML is currently rendered - remember this is just a unit test so styling doesn't matter.

![Testing playground](/img/rise-ui/testing/testing-playground.png)

Once in the testing playground you are able to click on the elements to produce locators. You can also use the **Query** textbox to try out your own locators.

:::info

- `screen.logTestingPlaygroundURL()` prints what the page looks like at that exact moment. If you have code that clicks something and you want to see what happens after the click you need to move your log below the click.
- If you keep the testing playground open and paste a new URL it sometimes doesn't refresh the rendered content - be sure to always close out of the page before opening a new one.
  :::

## Integration testing

We use [Playwright](https://playwright.dev/) for our integration tests. See the [README.md](https://github.roving.com/rise/rise-ui/blob/main/apps/playwright/README.md) for information on how to install and run. See the [Work Agreement](https://docs.google.com/document/d/1OYemD3uXSf2AEl1x6hOvc0EIMyksL8fIpYNIRsiupWo/edit) for guidelines and best practices.

### Testing local changes

- Run `npm run dev` as usual and copy the service override URL.
- Add the following to the `test.beforeAll` method at the top of your test file, preferably after any other setup but before other `$page.goto` methods:

```
await $page.goto(<static override URL>)
```

- Remember to remove this workaround before commiting your code.

### Debugging

Adding `await $page.pause();` to a test will pause execution and open an inspector which allows you to inspect selectors or perform manual steps while paused.

![Playwright inspector](/img/rise-ui/testing/playwright-inspector.png)

### Using UI mode

Playwright offers a [UI mode](https://playwright.dev/docs/test-ui-mode) that allows you to explore, run, and debug tests in watch mode.

To start UI mode you have to run

```
npm run test:integration -- --ui
```

This will launch a Playwright app on your desktop.

![Playwright key](/img/rise-ui/testing/playwright-key.png)

At first it will sit in the loading state for a while. This happens as the app builds in the background. If you want to follow along you can click the console button at the top of the sidebar.

![Playwright loading](/img/rise-ui/testing/loading-ui.png)

Once it has finished you will see all the tests listed in the testing sidebar. Here you can filter tests and run them.

You can watch the test run on the right hand side of the screen. Once it has finished you will see the timeline on the top. You can scrub through that to see different points during the test.

Playwright also offers the locator tool. Here you can select elements on the screen to get the locator for them. You can also use the **Locator** text box to try out your own.

:::info
When updating Playwright tests the tests will update automatically but any changes to the code/mock server will not. In that case you will need to click the refresh button.
:::

### playwright-ui-automation

Many tests use helpers from the `@ctct/playwright-ui-automation` package. See the [Github Repository](https://github.roving.com/NPM/playwright-ui-automation/tree/master) for more information on how to use these methods.

## rise-ui-e2e

:::warning
These tests (found in the [apps/rise-ui-e2e folder](https://github.roving.com/rise/rise-ui/tree/main/apps/rise-ui-e2e)) predate our current [Playwright](https://playwright.dev/) integration tests. Please see [Integration testing](#integration-testing) for any new tests.
:::

### Running tests

To run the full suite of tests

```
npm run test:integration
```

To run an individual test

```
npm run test:integration -- {testname}
```

### Debugging

Because these tests also use Playwright, you can use the same techniques found in the [Integration testing](#integration-testing) section.

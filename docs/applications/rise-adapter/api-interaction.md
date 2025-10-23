---
title: Interacting with the API
sidebar_position: 5
---

When developing the Rise Adapter, it can be extremely useful to make requests to the service directly. What follows are instructions on how to do just that.

## Headers

To make requests to the adapter, you'll need to supply the correct headers, as described below.

| Header | Description |
|---|---|
| `X-Account-Id` | The ID of the account you wish to authenticate as. This ID can be found in the CMT under the name "Site Owner UID", or by opening the developer console and running `await DistUI.account.getAccountId()` |
| `X-User-Id` | This ID can be found by logging in to the Rise UI, opening the developer console, and running `await DistUI.account.getUserId()` |
| `X-Partner-Id` | Generally only required for requests made to endpoints under `/v2/partners`. You can generally use the default value of `-1` or open the developer console and run `await DistUI.account.getPartnerId()` |

## Postman

While you could just use `curl` to make your API requests to the adapter, [Postman](https://www.postman.com/downloads/) is a very useful tool for interacting with the API. The following contains instruction on getting Postman setup for use with the adapter.

### Importing the Adapter API

After downloading Postman, you can follow the [instruction to import Swagger APIs into Postman](https://learning.postman.com/docs/getting-started/importing-and-exporting/importing-from-swagger/) to get the adapter's API imported into Postman. The OpenAPI spec for the adapter running in QA can be found here: https://rise.qa.rise.ctct.io/v2/docs/openapi

### Configuring Variables

Once imported, there's a few things you'll want to configure. First, navigate to the root of the newly imported adapter API in Postman, and click on the `Variables` tab.

![Rise Adapter: Postman Variables](/img/rise-adapter/postman-variables.png)

Here, you can fill in the base URL that the adapter you'd like to interact with can be reached at. The variable name is `baseUrl`, and in the case of adapters being run locally, the value will be `localhost:8080`.

### Creating Preset Headers

As mentioned above, the API requires certain headers to be set for requests to work. To make setting these headers easier, we can create preset headers that can be added to requests with click.

First, navigate to an API endpoint in the sidebar, and open the `Headers` tab.

![Rise Adapter: Postman Headers](/img/rise-adapter/postman-headers.png)

Once there, click on the `Presets` dropdown, and click `Manage Presets`.

![Rise Adapter: Postman Headers Presets Dropdown](/img/rise-adapter/postman-headers-presets-dropdown.png)

From here, click `Add Header Preset`. This will open a menu where you can create and name a new set of headers, which you can fill out with the `X-Account-Id`, `X-User-Id`, and (if applicable) `X-Partner-Id` headers.

Now when you click the `Presets` dropdown on any endpoint in the API, you'll see the preset headers you just created as an option. Clicking on it will add these headers to the request.

### Making a Request

Bringing it all together, let's make a request to `GET /v2/accounts`. First, navigate to `GET /v2/accounts` in the sidebar.

![Rise Adapter: Postman Request Params](/img/rise-adapter/postman-request-params.png)

Next navigate to the `Headers` tab, click the `Presets` dropdown, and click on your preset headers.

![Rise Adapter: Postman Request Headers](/img/rise-adapter/postman-request-headers.png)

Since `/v2/accounts` require no parameters to be set, we are now ready to make our request. Click the `Send` button, and you should see your response appear in the `Response` panel.

![Rise Adapter: Postman Request Response](/img/rise-adapter/postman-request-response.png)

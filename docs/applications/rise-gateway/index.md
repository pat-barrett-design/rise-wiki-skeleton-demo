---
title: Rise Gateway
sidebar_class_name: hidden
pagination_next: null
pagination_prev: null
---

The Rise Gateway provides an access point for Constant Contact services.
It is a simple reverse-proxy using [Nginx](https://nginx.org/)

## Best practices

Keep the logic on the Gateway as simple as possible, it only needs to secure and route HTTP requests
to the appropriate private services. It can decorate the request, but it's important to avoid adding
multiple conditionals or complex formatting because it's not meant to be used in that way. It's
preferable to address any feature or issue in a target service rather than adding logic to the Gateway.

We **must** keep the gateway stateless for effortless dynamic scaling.
Speed is critical in the gateway as it serves every request in Rise. It is critical that all request 
processing is synchronous with no blocking operations on the path.

## Formatting

We do not enforce a certain format or run a linter to the configuration file but these are some implicit rules to follow:

- 2 space indenting
- Brackets are required and the closing one should be on a new line
- **Always** test your changes locally and deploy to a Dev namespace in a cluster. 

## Templating

We use `envsubst` to add some flexibility to our conf file. So we can inject environment variables.
But you need to make sure to use the vars in the `Dockerfile` that will be built and deployed.

## Custom module

We've created a custom module to process all requests with the exact same steps in: `proxy_base.conf`
> You can use environment variables on it as well

## Logging

We use JSON logs in all Rise services and the Gateway is no exception.
You can disable them by adding to your directives:
```
  access_log off;
  log_not_found off;
```

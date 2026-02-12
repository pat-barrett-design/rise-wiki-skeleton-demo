---
title: Troubleshooting Guides
sidebar_class_name: hidden
pagination_next: null
pagination_prev: null
---

# Rise - Troubleshooting guide

:::info
Oh no, something went wrong! You are in the right place this is a guide to help understand and resolve issues.
:::

:::danger
If there is an active issue, jump to the [Querying in Grafana](#querying-in-grafana) section to help diagnose the issue. In particular, the [Saved Queries](#saved-queries) and [Query How-Tos](#query-how-tos) sections are especially helpful for quickly diagnosing issues.
:::

### Purpose

This document outlines some important troubleshooting steps to follow in case of a failure or alert from any of the the Rise components. For more detailed information about the application, see the application pages below

- [Rise UI](../applications/rise-ui)
- [Rise Adapter](../applications/rise-adapter)
- [Rise Gateway](../applications/rise-gateway)


### Scope

The scope involves any Rise specific kubernetes clusters and rise deployable components listed below.

- Kubernetes Clusters
- [rise-ui](https://ctct.atlassian.net/compass/component/a27b56f6-8727-4c3c-b165-68c391e54b37)
- [rise-adapter](https://ctct.atlassian.net/compass/component/217efd0-e84a-4e2d-8af8-1ba91afb6180)
- [rise-gateway](https://ctct.atlassian.net/compass/component/8b350f5e-6126-4a38-abe0-52ae9ead4df0)

### Architecture Overview

![Architecture](/img/overview/rise-architecture.png)

### Standard Expected Behavior

This section describes the standard expected behavior at various levels of the application as listed below.

#### Functional Expectations

Functional expectation describes the high level functional behavior of the application to make sure the application is functioning as deployed.

- All `/v2` APIs are routed through rise-giteway
- `Basic` auth is used between `app-gateway` and `rise-gateway` and uses `X-Account-Id`, `X-User-Id`, `X-Partner-Id`  headers in the request to set the AccountId, UserId and PartnerId respectively
- An `X-CSRF-Token` is used with API requests to prevent cross site request forgery.

#### Configuration Expectations

This section desribes the feature switches or other config related information that is mandatory for the app to function.

#### Logging & Monitoring

For details on logging, see the [monitoring guide](../docs/observability). A table of quick links is provided below

| Item | Details |
| ---- | ------- |
| [Grafana](https://grafana.prod.rise.ctct.io/) | This is the set of Grafana dashboards for monitoring. |
| [ArgoCD](https://argocd.prod.rise.ctct.io/applications) | Access to all of the ArgoCD applications. Search for the desired application to see the status. See the [deploy instructions](../docs/deploying#production) for full details. |
| [Jenkins](https://jenkins.prod.tools.ctct.io/job/rise/job/rise-deploy) | Deploy a new application to the Rise production setup. |

#### Restart Expectations/System Alerts

- [Request time over 1 minute](https://grafana.prod.rise.ctct.io/alerting/grafana/ae09ozkra4j5sf/view?returnTo=%2Falerting%2Flist)
- [Rise Gateway - 25 errors over five minutes](https://grafana.prod.rise.ctct.io/alerting/grafana/ee09nfxcd21a8e/view?returnTo=%2Falerting%2Flist)
- [Rise Adapter - 25 errors over five minutes](https://grafana.prod.rise.ctct.io/alerting/grafana/ee09n28f9dudcf/view?returnTo=%2Falerting%2Flist)
- [Rise UI - 25 errors over five minutes](https://grafana.prod.rise.ctct.io/alerting/grafana/be09nozhjs8aoa/view?returnTo=%2Falerting%2Flist)
- [IO wait time over 5 seconds](https://grafana.prod.rise.ctct.io/alerting/grafana/de09o4kro8o3kd/view?returnTo=%2Falerting%2Flist)
- [CPU wait time over 10 seconds](https://grafana.prod.rise.ctct.io/alerting/grafana/de09mnukcphc0e/view?returnTo=%2Falerting%2Flist)

### Incident Management System ([xMatters](https://constantcontact.hosted.xmatters.com/xmatters/ui/HomePagePlace:home))

_Document SLA's based on severity and workflows of xMatters._

### Post-Incident Review/FAQ

_Document incidents after they occur to improve future responses._

## Table Schemas

### OTEL Logs

Table name: `otel_logs`

| column | type | description |
| ------ | ---- | ----------- |
| Timestamp | `DateTime64` | Primary event timestamp to nanosecond precision in UTC |
| TimestampTime | `DateTime` | Time that the event was recevied by Clickhouse in UTC |
| TraceId | `String` | Unique identifier of request |
| SpanId | `String` | Unique identifier of an operation within a request |
| TraceFlags | `UInt8` | Unused |
| SeverityText | `String` | One of INFO, WARN, ERROR, FATAL |
| SeverityNumber | `UInt8` | Value between 0 and 256 indicating the severity level, the higher the number, the more severe |
| ServiceName | `String` | Name of the service in question |
| Body | `String` | JSON log body general format is listed below |
| ResourceSchemaUrl | `String` | |
| ResourceAttributes | `Map<String, String>` | |
| ScopeSchemaUrl | `String` | |
| ScopeName | `String` | |
| ScopeVersion | `String` | |
| ScopeAttributes | `Map<String, String>` | |
| LogAttributes | `Map<String, String>` | |

### OTEL Traces

Table name: `otel_traces`

| column | type | description |
| ------ | ---- | ----------- |
| Timestamp | `DateTime64` | Primary event timestamp to nanosecond precision in UTC |
| TraceId | `String` | Unique identifier of request |
| SpanId | `String` | Unique identifier of an operation within a request |
| ParentSpanId | `String` | Parent span identifier |
| TraceState | `String` | |
| SpanName | `String` | |
| SpanKind | `String` | |
| ServiceName | `String` | Name of the service in question |
| ResourceAttributes | `Map<String, String>` | |
| ScopeName | `String` | |
| ScopeVersion | `String` | |
| SpanAttributes | `Map<String, String>` | |
| Duration | `UInt64` | Number of nanoseconds in the current span |
| StatusCode | `String` | |
| StatusMessage | `String` | |

### Log Attributes

#### Rise UI

| Key | Description | Example |
| --- | ----------- | ------- |
| `accountId` | Account identifier | `1103963303741` |
| `gitCommit` | Git commit hash | `none` |
| `partnerId` | Partner identifier | `1125444580237` |
| `userId` | User identifier | `a2bb1815-dcfb-4c05-8502-ddf074e25c8d` |

#### Rise Adapter

| Key | Description | Example |
| --- | ----------- | ------- |
| `accountId` | Account identifier | `1142285267451` |
| `component` | Component name | `com.ctct.rise.middleware.pre.RequestLogFilter` |
| `log.file.path` | Path to log file | `/var/log/pods/rise_rise-adapter-a-5985b8dc8-h262s_ad4dce5a-3ea8-4d8a-87b2-39ec48dfd62b/rise-adapter/0.log` |
| `log.iostream` | Log stream type | `stdout` |
| `logtag` | Log tag | `F` |
| `method` | HTTP method | `GET` |
| `time` | Timestamp | `2025-11-27T19:29:16.002913815Z` |
| `url` | Request URL | `/v2/accounts/1142285267451/settings/campaigns/enable_mcf_switcher` |

#### Rise Gateway

| Key | Description | Example |
| --- | ----------- | ------- |
| `accountId` | Account identifier | `1142178712546` |
| `component` | Component name | `gateway` |
| `log.file.path` | Path to log file | `/var/log/pods/rise_rise-gateway-a-67d7996676-rmqcw_64771610-f2e9-4041-992c-1a9104a5ff83/rise-gateway/0.log` |
| `log.iostream` | Log stream type | `stdout` |
| `logtag` | Log tag | `F` |
| `method` | HTTP method | `GET` |
| `partnerId` | Partner identifier | `1011321587023` |
| `statusCode` | HTTP status code | `200` |
| `time` | Timestamp | `2025-11-27T19:31:10.003090959Z` |
| `url` | Request URL | `rise-gateway-a/v2/partners/1011321587023/properties` |
| `userId` | User identifier | `` |

### Span Attributes

#### Rise UI

| Key | Description | Example |
| --- | ----------- | ------- |
| `http.client.name` | HTTP client name | `fetch` |
| `http.host` | HTTP host | `rise-gateway-a` |
| `http.request.method` | HTTP request method | `GET` |
| `http.response_content_length_uncompressed` | Uncompressed response content length | `21` |
| `http.response_time` | HTTP response time | `36` |
| `http.response.status_code` | HTTP response status code | `404` |
| `net.peer.port` | Network peer port | `` |
| `operation.name` | Operation name | `fetch.GET` |
| `resource.name` | Resource name | `http://rise-gateway-a/v2/accounts/1139469588019/settings/rise/home.should_see_vertical_dash_split` |
| `server.address` | Server domain name | `rise-gateway-a` |
| `url.full` | Full HTTP URL | `http://rise-gateway-a/v2/accounts/1139469588019/settings/rise/home.should_see_vertical_dash_split` |
| `url.scheme` | HTTP scheme | `http` |

#### Rise Adapter

| Key | Description | Example |
| --- | ----------- | ------- |
| `client.address` | Client IP address | `10.20.188.138` |
| `code.function` | Code function name | `getIntegrationStats` |
| `code.namespace` | Code namespace | `com.ctct.rise.api.resource.Integrations.IntegrationsResource` |
| `error.type` | Error type | `500` |
| `http.request.method` | HTTP request method | `GET` |
| `http.response.body.size` | HTTP response body size | `43` |
| `http.response.status_code` | HTTP response status code | `500` |
| `http.route` | HTTP route | `/v2/integrations/{accountId}/stats` |
| `server.address` | Server address | `rise-adapter-a.rise.svc.cluster.local` |
| `server.port` | Server port | `8080` |
| `url.path` | URL path | `/v2/integrations/1104150309060/stats` |
| `url.query` | URL query string | `startAt=2025-10-28T19:39:22.934Z&endAt=2025-11-27T19:39:22.934Z` |
| `url.scheme` | URL scheme | `https` |
| `user_agent.original` | Original user agent | `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1.1 Safari/605.1.15` |

#### Rise Gateway

| Key | Description | Example |
| --- | ----------- | ------- |
| `http.flavor` | HTTP version | `1.1` |
| `http.request_content_length` | HTTP request content length | `0` |
| `http.request.method` | HTTP request method | `GET` |
| `http.response_content_length` | HTTP response content length | `43` |
| `http.response.status_code` | HTTP response status code | `500` |
| `http.route` | HTTP route | `/v2/` |
| `http.user_agent` | HTTP user agent | `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1.1 Safari/605.1.15` |
| `net.host.name` | Network host name | `rise-gateway` |
| `net.host.port` | Network host port | `8080` |
| `net.sock.peer.addr` | Network socket peer address | `10.224.25.138` |
| `net.sock.peer.port` | Network socket peer port | `43676` |
| `url.path` | URL path | `/v2/integrations/1104150309060/stats?startAt=2025-10-28T19%3A39%3A22.934Z&endAt=2025-11-27T19%3A39%3A22.934Z` |
| `url.scheme` | HTTP scheme | `http` |


## Querying in Grafana

If there is an active production issue, open [Grafana](https://grafana.prod.rise.ctct.io/) and start looking at the main dashboards. Start a new [query on the explore tab](https://grafana.prod.rise.ctct.io/explore). From here, you can start off with a saved queries by clicking `Replace with saved query` in the upper-right of the query panel, or begin writing your own query from scratch.

There are some general "best practices" to follow when crafting your own query:

1. Always have a condition based on timestamps. Clickhouse is a timeseries database and if you omit a time condition, you will be punished.
2. Always include a limit for your query (`LIMIT 1000` is a good default). Otherwise, your query will likely return an unreasonable number of rows.
3. When writing these kinds of queries, use `=` over `LIKE` whenever possible, it will be much faster because it avoids a full text scan.
4. Add as many extra filter criteria with `=` as possible to limit data before getting to a `LIKE` expression.

### Saved Queries

We have a library of useful saved queries in Grafana that can be invaluable in quickly digging into an ongoing issue. These saved queries should be your go-to option when troubleshooting, at least as a jumping off point for your query. You can even star queries that you find particularly useful to make them easier to find in the future.

Below is a list of common saved queries along with a brief description of the query and what it's useful for. This list is not exhaustive.

| Saved Query Name | Description |
| ---------------- | ----------- |
| All Logs | Lists the most recent logs from all services in the Rise ecosystem. Useful as a starting point for more tailored querying. |
| All Traces | Lists the most recent traces from all services in the Rise ecosystem. Useful as a starting point for more tailored querying. |
| Error Traces | Lists the most recent errored traces from all services in the Rise ecosystem. Useful as a starting point when diagnosing an things like an increased number of errored requests. |
| \<Service Name> Logs | Lists the most recent logs for a specific service. If no such query exists for the service you're looking for, you can easily modify one of these queries to work for your service by changing the `ServiceName = ...` statement. |
| \<Service Name> Traces | Lists the most recent logs for a specific service. If no such query exists for the service you're looking for, you can easily modify one of these queries to work for your service by changing the `ServiceName = ...` statement. |
| \<Service Name> Error Traces | Lists the most recent errored traces for a specific service. Useful when diagnosing an increase in errored requests for a specific service. If no such query exists for the service you're looking for, you can easily modify one of these queries to work for your service by changing the `ServiceName = ...` statement. |
| Rise Adapter Client Errors by Service Domain | Lists the number of errored requests made by the Rise Adapter, grouped by the domain name that the requests were made to. Extremely useful for diagnosing issues in the Rise Adapter which are caused by underlying service failures. |

### Query How-Tos

| How do I ...? | Query Change | Notes |
| ------------- | ------------ | ----- |
| Filter results to a specific service | Add `ServiceName = '<service>'` to `WHERE` clause | |
| Filter trace results to errored spans | Add `StatusCode = 'Error'` to `WHERE` clause  | |
| Find the HTTP response status code of a span | Add `SpanAttributes['http.response.status_code'] as http_status_code` to `SELECT` clause | |
| Find the HTTP request method of a span | Add `SpanAttributes['http.request.method'] as http_method` to `SELECT` clause | |
| Filter trace results to spans representing a service handling an incoming request | Add `SpanKind = 'Server'` to `WHERE` clause  | A span with `SpanKind = 'Server'` is called a server span. |
| Filter trace results to spans representing a service sending an outgoing request | Add `SpanKind = 'Client'` to `WHERE` clause  | A span with `SpanKind = 'Client'` is called a client span. |
| Find the request URL path for a span representing an incoming request | Add `SpanAttributes['url.path'] as url_path` to `SELECT` clause for the full path, and/or add `SpanAttributes['http.route'] as http_route` for the route that the request is being run against. | The SpanAttributes `url.path` and `http.route` are only set for incoming requests (i.e. for server spans). See [Semantic Conventions for HTTP spans](https://opentelemetry.io/docs/specs/semconv/http/http-spans/) for a full breakdown of the differences between server and client HTTP spans. |
| Find the request URL for a span representing an outgoing request | Add `SpanAttributes['url.full'] as url_full` to `SELECT` clause | The SpanAttribute `url.full` is only set for outgoing requests (i.e. for client spans). See [Semantic Conventions for HTTP spans](https://opentelemetry.io/docs/specs/semconv/http/http-spans/) for a full breakdown of the differences between server and client HTTP spans. |

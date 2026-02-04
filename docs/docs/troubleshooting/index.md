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
If there is an active issue, jump to the [quick queries](#quick-queries) section to help diagnose the issue.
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


## Quick queries

If there is an active production issue, open [Grafana](https://grafana.prod.rise.ctct.io/) and start looking at the main dashboards. Start a new [query on the explore tab](https://grafana.prod.rise.ctct.io/explore)


There are some general "best practices" to follow when crafting your own query

1. Always have a condition based on timestamps. Clickhouse is a timeseries database and if you omit a time condition, you will be punished.
2. When writing these kinds of queries, use `=` over `LIKE` whenever possible, it will be much faster because it avoids a full text scan.
3. Add as many extra filter criteria with `=` as possible to limit data before getting to a `LIKE` expression.

### Get summary of errors

To get counts of users and accounts impacted by an issue, you can run the following query in the **Table** query type mode.

```sql
SELECT
  count(*) as Total,
  count(distinct LogAttributes['accountId']) as UniqueAccounts,
  count(distinct LogAttributes['partnerId']) as UniquePartners,
  count(distinct LogAttributes['userId']) as UniqueUsers 
  FROM "observability"."otel_logs" 
  WHERE (Timestamp >= $__fromTime AND Timestamp <= $__toTime)
  AND lower(SeverityText) = 'error'
```

### Search errors from a service

Use the **Logs** query type in the explore tab and run the following query, substituting in the search for the body text.

```sql
SELECT
  Timestamp,
  Body,
  SeverityText
FROM "observability"."otel_logs"
WHERE
  (Timestamp >= $__fromTime AND Timestamp <= $__toTime)
  AND ServiceName = 'rise-adapter'
  AND lower(SeverityText) = 'error'
  AND Body like '%SEARCH TEXT%'
ORDER BY Timestamp ASC LIMIT 1000
```

### Searching for errors from a specific account

Use the **Logs** query type in the explore tab and run the following query, substituting in the search for the body text.

```sql
SELECT
  Timestamp,
  Body,
  SeverityText
FROM "observability"."otel_logs"
WHERE
  (Timestamp >= $__fromTime AND Timestamp <= $__toTime)
  AND lower(SeverityText) = 'error'
  LogAttributes['accountId'] = '1142285267451'
ORDER BY Timestamp ASC LIMIT 1000
```

### Visualizing errors by URL

Use the **Time Series** query type and run the following to see a visual of the error per different http route

```sql
SELECT
  toStartOfInterval(Timestamp, INTERVAL 1 minute) AS time,
  SpanAttributes['http.route'] as route,
  count(*) as "#"
FROM "observability"."otel_traces"
WHERE
  (time >= $__fromTime AND time <= $__toTime)
  AND StatusCode = 'STATUS_CODE_ERROR'
GROUP BY time, route
ORDER BY time ASC LIMIT 1000
```

### Visualizing a single route

Use the **Time Series** query type and run the following to see a visual of the error per different http route

```sql
SELECT
  toStartOfInterval(Timestamp, INTERVAL 1 minute) AS time,
  SpanAttributes['http.route'] as route,
  COUNT(*) as "#"
FROM "observability"."otel_traces"
WHERE
  (time >= $__fromTime AND time <= $__toTime)
  AND route like '/v2/contacts%'
GROUP BY time, route
ORDER BY time ASC
```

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

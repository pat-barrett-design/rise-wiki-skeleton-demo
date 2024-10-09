---
title: Troubleshooting Guides
sidebar_class_name: hidden
pagination_next: null
pagination_prev: null
---

# Rise - Troubleshooting guide


### Purpose

The purpose of the document is to provide guidelines for identifying and resolving production issues.


### Scope

The scope involves any rise specific kubernetes clusters and rise deployable components listed below.

**1. Kubernetes Clusters**\
**2. [Rise-ui](https://ctct.atlassian.net/compass/component/a27b56f6-8727-4c3c-b165-68c391e54b37)**\
**3. [Rise-adapter](https://ctct.atlassian.net/compass/component/217efd0-e84a-4e2d-8af8-1ba91afb6180)**\
**4. [Rise-gateway](https://ctct.atlassian.net/compass/component/8b350f5e-6126-4a38-abe0-52ae9ead4df0)**
 
### Architecture Overview

![Architecture](/img/troubleshooting/rise_architecture.png)


### Standard Expected Behavior
This section describes the standard expected behavior at various levels of the application as listed below.

#### 1. Functional Expectations
Functional expectation describes the high level functional behavior of the application to make sure the application is functioning as deployed.

* All v2 apis are routed through rise-giteway
* ```Basic``` auth is used between ```app-gateway``` and ```rise-gateway``` and uses ```X-Account-Id,  
   X-User-Id``` headers in the request to set the AccountId & UserId respectively
* Mobile view for /home page loads without any issues

#### 2. Configuration Expectations
    This section desribes the feature switches or other config related information that is mandatory for the app to function.

To enable rise through app-gateway use the below feature switch.

```js
    window.DistUI.accountSettings.createAccountSetting('app-gateway', 'enable_rise_routing', true);
```   

    To enable the mobile web use the below feature switch.

```js
    window.DistUI.accountSettings.createAccountSetting('app-gateway', 'enable_mobile_web_redirect_new_accounts', true);
```

#### 3. Logging & Monitoring

**1. [Grafana Dashboard](http://rise-grafana.prod.rise.ctct.io/dashboards)**\
**2. [Rise UI](http://rise-grafana.prod.rise.ctct.io/dashboards)**\
**3. [Rise Adapter](http://rise-grafana.prod.rise.ctct.io/dashboards)**\
**4. [Rise Gateway](http://rise-grafana.prod.rise.ctct.io/dashboards)**

#### 4. HealthCheck URI

Rise UI - ```<host>/api/healthz```\
Rise Gateway - ```<host>/_/healthz ```

#### 5. Restart Expectations/System Alerts

[Request time over 1 minute](https://rise-grafana.prod.rise.ctct.io/alerting/grafana/ae09ozkra4j5sf/view?returnTo=%2Falerting%2Flist)

[Rise Gateway - 25 errors over five minutes](https://rise-grafana.prod.rise.ctct.io/alerting/grafana/ee09nfxcd21a8e/view?returnTo=%2Falerting%2Flist)

[Rise Adapter - 25 errors over five minutes](https://rise-grafana.prod.rise.ctct.io/alerting/grafana/ee09n28f9dudcf/view?returnTo=%2Falerting%2Flist)

[Rise UI - 25 errors over five minutes](https://rise-grafana.prod.rise.ctct.io/alerting/grafana/be09nozhjs8aoa/view?returnTo=%2Falerting%2Flist)

[IO wait time over 5 seconds](https://rise-grafana.prod.rise.ctct.io/alerting/grafana/de09o4kro8o3kd/view?returnTo=%2Falerting%2Flist)

[CPU wait time over 10 seconds](https://rise-grafana.prod.rise.ctct.io/alerting/grafana/de09mnukcphc0e/view?returnTo=%2Falerting%2Flist)

### Incident Management System ([xMatters](https://constantcontact.hosted.xmatters.com/xmatters/ui/HomePagePlace:home))

*Document SLA's based on severity and workflows of xMatters.*

### Post-Incident Review/FAQ

*Document incidents after they occur to improve future responses.*


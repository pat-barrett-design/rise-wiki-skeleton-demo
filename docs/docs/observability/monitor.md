---
title: Monitor
sidebar_position: 1
---

### QA

:::tip
Follow along in the [#rise-alerts-qa](https://constantcontact.enterprise.slack.com/archives/C07RC8GUGUE) channel for any runtime alerts.
:::

https://grafana.qa.rise.ctct.io

### Stage

:::tip
Follow along in [#rise-alerts-stage](https://constantcontact.enterprise.slack.com/archives/C08QRJK9BDW) channel for any runtime alerts.
:::

https://grafana.stage.rise.ctct.io

### Production

:::tip
Follow along in the [#rise-alerts-prod](https://constantcontact.enterprise.slack.com/archives/C07QJ4G78EL) channel for any runtime alerts.
:::

https://grafana.prod.rise.ctct.io

## Dashboards

We created various Dashboards to simplify monitoring the state of the services.

![Grafana Dashboards](/img/observability/grafana-index.png)

Select the appropriate dashboard
![Rise Gateway Dashboard](/img/observability/rise-gateway.png)

If you click on the selected `View trace` button a new tab will be open for you to debug further.

## Custom Querying

You can make your queries by using the UI but don't forget that Clickhouse in the end is just a Database and you can use it's query language (Identical to SQL) to write complex queries to view in line or create dashboards/alerts with them.

![Query Example](/img/observability/query-example.png)

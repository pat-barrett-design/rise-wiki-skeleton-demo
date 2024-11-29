---
title: Monitoring
sidebar_position: 2
---

Rise uses [Grafana](https://grafana.com/) to power monitoring dashboards for observing the operational health of its system. These dashboards are backed by a [ClickHouse](https://clickhouse.com/) database that is populated from [OpenTelemetry](https://opentelemetry.io/) collectors on each of the core services.

## Dashboards

### QA

:::tip
Follow along in the [#rise-alerts-qa](https://constantcontact.enterprise.slack.com/archives/C07RC8GUGUE) channel for any runtime alerts.
:::

The Rise Gateway has a [main dashboard](https://rise-grafana.qa.qed.ctct.io/d/bdzotdhq4j8xsb/rise-gateway) for observing traffic in QA.

![Rise monitoring: rise-gateway in QA](/img/rise-gateway/grafana-dashboard.png)

:::note
For access to the QA Grafana instance, you can use the shared admin username and password below:

- Username: `admin`
- Password: `3LvkPw23lHT7Atv6CXRgMt7wruMUk4hSdPTWTyj6`
:::

### Stage

:::warning
There is currently no stage environment configured for Rise. This is a work in progress. Check back later for updates.
:::

### Production

:::tip
Follow along in the [#rise-alerts-prod](https://constantcontact.enterprise.slack.com/archives/C07QJ4G78EL) channel for any runtime alerts.
:::

The Rise Gateway has a [main dashboard](https://rise-grafana.prod.rise.ctct.io/d/bdzotdhq4j8xsb/rise-gateway) for observing traffic in QA.

![Rise monitoring: rise-gateway in QA](/img/rise-gateway/grafana-dashboard.png)

:::note
For access to the production Grafana instance, you can use the shared admin username and password below:

- Username: `admin`
- Password: `AuYr0R9zVybcqj8X58GVjfZKsnreaOrDTWQw0fRL`
:::

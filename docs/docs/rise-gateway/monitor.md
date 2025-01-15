---
title: Monitoring
sidebar_position: 2
---

Rise uses [Grafana](https://grafana.com/) to power monitoring dashboards for observing the operational health of its system. These dashboards are backed by a [ClickHouse](https://clickhouse.com/) database that is populated from [OpenTelemetry](https://opentelemetry.io/) collectors on each of the core services.

> For more information, see [Observability Docs](../observability/monitor)

## Dashboards

### QA

The Rise Gateway has a [main dashboard](https://rise-grafana.qa.qed.ctct.io/d/bdzotdhq4j8xsb/rise-gateway) for observing traffic in QA.

![Rise monitoring: rise-gateway in QA](/img/rise-gateway/grafana-dashboard.png)

### Stage

:::warning
There is currently no stage environment configured for Rise. This is a work in progress. Check back later for updates.
:::

### Production

The Rise Gateway has a [main dashboard](https://rise-grafana.prod.rise.ctct.io/d/bdzotdhq4j8xsb/rise-gateway) for observing traffic in QA.

![Rise monitoring: rise-gateway in QA](/img/rise-gateway/grafana-dashboard.png)

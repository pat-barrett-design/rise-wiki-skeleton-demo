---
title: Monitoring
sidebar_position: 2
---

Rise uses [Grafana](https://grafana.com/) to power monitoring dashboards for observing the operational health of its system. These dashboards are backed by a [ClickHouse](https://clickhouse.com/) database that is populated from [OpenTelemetry](https://opentelemetry.io/) collectors on each of the core services.

> For more information, see [Observability Docs](../../docs/observability/monitor)

## Dashboards

![Rise monitoring: rise-ui dashboard](/img/rise-ui/grafana-dashboard.png)

### QA

The Rise UI has a [main dashboard](https://grafana.qa.rise.ctct.io/d/rise-ui-dashboard/rise-ui?orgId=1&from=now-1h&to=now&timezone=browser) for observing traffic in QA.

### Stage

The Rise UI has a [main dashboard](https://grafana.stage.rise.ctct.io/d/rise-ui-dashboard/rise-ui?orgId=1&from=now-1h&to=now&timezone=browser) for observing traffic in Stage.

### Production

The Rise UI has a [main dashboard](https://grafana.prod.rise.ctct.io/d/rise-ui-dashboard/rise-ui?orgId=1&from=now-1h&to=now&timezone=browser) for observing traffic in production.

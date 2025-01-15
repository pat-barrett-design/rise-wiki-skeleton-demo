---
title: Observability
sidebar_class_name: hidden
pagination_next: null
pagination_prev: null
---

"Observability" refers to the ability to understand and analyze a system's internal state by examining its external outputs, essentially allowing developers to monitor and diagnose issues within a system by looking at the data it generates, like logs, metrics, and traces

## Technology

![General Diagram](/img/observability/observability.jpg)

> [Edit in Draw.io](https://drive.google.com/file/d/1jffOCHsFPf65PZgOcFhjOJqL-uZI_xj5/view?usp=sharing)

### Collection

[OpenTelemetry](https://opentelemetry.io/docs/what-is-opentelemetry/) is our framework because it satisfies the following two key principles:

- You own the data that you generate. There’s no vendor lock-in.
- You only have to learn a single set of APIs and conventions.

### Storage

[Clickhouse](https://clickhouse.com/docs/en/observability) as our Observability store its ability to quickly aggregate, analyze, and search through vast amounts of data from diverse sources. This centralization streamlines troubleshooting, making it easier to pinpoint the root causes of service disruptions.

### Visualization

[Grafana](https://grafana.com/docs/grafana/latest/introduction/) allows you to query, visualize, alert on, and understand your metrics no matter where they are stored. Grafana provides you with tools to turn your data into insightful graphs and visualizations.

## Instrumentation

To make a system observable, it must be *instrumented*. That is, the code must emit traces, metrics, or logs. The instrumented data must then be sent to an observability backend.

Luckily by using Otel all of our Service Frameworks offer a module, to simplify this process.

- [NextJs](https://nextjs.org/docs/app/building-your-application/optimizing/open-telemetry)
- [Nginx](https://docs.nginx.com/nginx/admin-guide/dynamic-modules/opentelemetry/)
- [Quarkus](https://quarkus.io/guides/opentelemetry)

> Metrics are only being sent for the rise-adapter using [micrometer](https://quarkus.io/guides/telemetry-micrometer) dependency.

> Logs main source it's Kubernetes File Logs, which means that a Collector instance is running on each Cluster's node and reading, parsing and exporting log entries for the 3 services.

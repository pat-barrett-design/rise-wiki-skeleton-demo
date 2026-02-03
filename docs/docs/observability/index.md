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

To make a system observable, it must be _instrumented_. That is, the code must emit traces, metrics, or logs. The instrumented data must then be sent to an observability backend.

Luckily by using Otel all of our Service Frameworks offer a module, to simplify this process.

- [NextJs](https://nextjs.org/docs/app/building-your-application/optimizing/open-telemetry)
- [Nginx](https://docs.nginx.com/nginx/admin-guide/dynamic-modules/opentelemetry/)
- [Quarkus](https://quarkus.io/guides/opentelemetry)

> Metrics are only being sent for the rise-adapter using [micrometer](https://quarkus.io/guides/telemetry-micrometer) dependency.

> Logs main source it's Kubernetes File Logs, which means that a Collector instance is running on each Cluster's node and reading, parsing and exporting log entries for the 3 services.

## Adding Dashboards and Alerts to Grafana

Our dashboards and alerts in Grafana are managed in the [argo-registry repository](https://github.roving.com/rise/argo-registry). For documentation on adding new dashboard and alerts, see the [observability README in argo-registry](https://github.roving.com/rise/argo-registry/blob/main/infra-core-services/default-values/observability/README.md).

## Span Attribute Normalization

By default, the instrumentation in the Rise Adapter, Rise Gateway, and Rise UI each emit spans with their own attribute names. For example, the span attribute for recording the server's domain name is `server.address` in the Adapter, `net.peer.name` in the UI, and `net.host.name` in the Gateway. In order to make querying these spans based on their attributes easier, we'd ideally like these span attributes to be uniform.

To achieve this, we make use of the [OpenTelemetry Collector](https://opentelemetry.io/docs/collector/). Specifically, we use the [attributes processor](https://github.com/open-telemetry/opentelemetry-collector-contrib/blob/main/processor/attributesprocessor/README.md) to rename span attributes such that all Rise services use common span attributes. For the new span attribute names, we try to follow the [semantic conventions for HTTP spans](https://opentelemetry.io/docs/specs/semconv/http/http-spans/) as closely as we can.

To see a complete list of which spans are renamed, see the [configuration for `attributes/span_attribute_normalization` in `argo-registry`](https://github.roving.com/rise/argo-registry/blob/main/infra-core-services/default-values/observability/otelc.yaml).

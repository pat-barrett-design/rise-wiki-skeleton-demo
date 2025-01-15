---
title: Configuration
sidebar_position: 2
---

Same as in the rest of the applications, Observability tools are managed with ArgoCD.
You can find it on this [Repository](https://github.roving.com/rise/argo-registry)

The manifests for the different environments live in separate directories, when a change is needed don't forget to make the update for all environments.

### Manifests

All the tools were installed using an Official Helm Chart

- [Grafana](https://github.com/grafana/helm-charts/tree/main/charts/grafana)
- [Clickhouse](https://github.com/bitnami/charts/tree/main/bitnami/clickhouse/)
- [OTel Collector](https://github.com/open-telemetry/opentelemetry-helm-charts/tree/main/charts/opentelemetry-collector)

Configuration examples can also be found on those repositories.
However we tried to keep customization at minimum so the functionality is not affected.

### Deployment

To the time of writing this document automatic synchornization is not enabled.
Changes have to be manually applied, tested and only then pushed for review.

```sh
kubectl apply -f ./QED-EKS/qa/manifests/apps/rise-monitoring-clickhouse.yaml -n argocd
```

> Note: Production should only be updated after the corresponding review and approval.

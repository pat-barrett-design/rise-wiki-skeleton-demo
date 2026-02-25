# Infrastructure Overview

This section documents the infrastructure repositories and their relationships, covering how our CI/CD, GitOps, and infrastructure-as-code systems work together.

## Quick Links

- [Repository Relationships](./repository-relationships.md) - How infrastructure repos interact
- [Change Propagation](./change-propagation.md) - How changes flow through the system
- [Common Operations](./common-operations.md) - Frequently performed tasks

## Infrastructure Repositories

Our infrastructure is managed through several specialized repositories:

### Core Infrastructure

- **terraform** - Infrastructure as Code using Terraform and Atlantis
- **argo-registry** - GitOps configuration for internal tools (ArgoCD, Jenkins, Grafana, etc.)
- **rise-k8s** - GitOps configuration for business services

### CI/CD

- **jenkins-seed-jobs** - Defines all Jenkins pipeline jobs
- **jenkins-library** - Shared pipeline functions and utilities
- **docker-images** - Custom Docker images for CI/CD

### Supporting

- **cloudflare-k8s** - Cloudflare Tunnel Helm chart for ingress

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        Developer Workflow                        │
└───────────┬─────────────────────────────────────────────────────┘
            │
            ▼
┌───────────────────────┐        ┌────────────────────────────────┐
│   jenkins-seed-jobs   │───────▶│      jenkins-library           │
│  (Pipeline Definitions)│        │   (Shared Functions)           │
└───────────┬───────────┘        └────────────────────────────────┘
            │
            │ On commit to main
            ▼
┌───────────────────────┐        ┌────────────────────────────────┐
│   Jenkins (per env)   │───────▶│      docker-images             │
│  (Runs seed job)      │        │  (Custom CI Images)            │
└───────────┬───────────┘        └────────────────────────────────┘
            │
            │ Creates/updates jobs
            ▼
┌───────────────────────┐        ┌────────────────────────────────┐
│    Service Builds     │───────▶│        rise-k8s                │
│  (Build artifacts)    │        │  (Service Deployments)         │
└───────────────────────┘        └───────────┬────────────────────┘
                                              │
                                              ▼
┌───────────────────────┐        ┌────────────────────────────────┐
│     argo-registry     │───────▶│         ArgoCD                 │
│ (Tool Deployments)    │        │   (Deploys Everything)         │
└───────────┬───────────┘        └────────────────────────────────┘
            │
            │ Creates root apps
            └───────────────────▶ (rise-services ArgoCD apps)

┌───────────────────────┐
│      terraform        │
│  (Infrastructure)     │◀───── Atlantis (deployed by ArgoCD)
└───────────────────────┘
            │
            ▼
┌───────────────────────┐
│   cloudflare-k8s      │
│  (Ingress/Tunnels)    │
└───────────────────────┘
```

## Key Concepts

### GitOps Pattern

We use a GitOps approach where Git is the single source of truth:

- **argo-registry**: Manages internal tools (Jenkins, ArgoCD, Grafana)
- **rise-k8s**: Manages business services (rise-ui, rise-adapter, etc.)
- ArgoCD continuously syncs the desired state from Git to Kubernetes

### CI/CD Pipeline

Jenkins pipelines are defined in code and automatically deployed:

1. **jenkins-seed-jobs** defines all pipeline jobs
2. On commit to main, the seed job runs on each Jenkins instance
3. Jobs are created/updated (but never removed automatically)
4. Pipelines use shared functions from **jenkins-library**

### Infrastructure as Code

Terraform manages AWS and Azure resources with Atlantis workflow:

1. Create PR with Terraform changes
2. **Wait** for Atlantis to run `plan`
3. Comment `atlantis apply` on the PR
4. **Wait** for Atlantis to complete `apply`
5. Merge the PR (only after both plan and apply succeed)

## Environment Structure

### Environments

- **QA**: Development and testing environment
- **Stage**: Pre-production environment
- **Prod**: Production environment

### Cluster Types

Each environment has two types of clusters:

- **Tools Cluster**: Runs Jenkins, ArgoCD, Grafana, etc.
- **Rise Cluster**: Runs business services (rise-ui, rise-adapter, etc.)

Example clusters:
- `eks-qa-tools` / `eks-qa-rise`
- `eks-stage-tools` / `eks-stage-rise`
- `eks-prod-tools` / `eks-prod-rise`

## Getting Started

New to our infrastructure? Start here:

1. Read [Repository Relationships](./repository-relationships.md) to understand how repos connect
2. Review [Change Propagation](./change-propagation.md) to see how changes flow
3. Check [Common Operations](./common-operations.md) for step-by-step guides

## Additional Resources

- [Atlantis Documentation](https://www.runatlantis.io/docs/)
- [ArgoCD Documentation](https://argo-cd.readthedocs.io/)
- [Jenkins Documentation](https://www.jenkins.io/doc/)

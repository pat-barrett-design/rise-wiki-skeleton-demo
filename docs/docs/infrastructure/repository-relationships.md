# Repository Relationships

This page documents the relationships between infrastructure repositories, their purposes, key files, and lifecycles.

## Repository Overview

### [terraform](https://github.roving.com/rise/terraform)

**Purpose**: Infrastructure as Code for AWS and Azure resources using Terraform with Atlantis-based workflow.

**Key Files/Directories**:
- `atlantis/` - Atlantis Dockerfile, Helm chart, and configuration
  - `atlantis/helm/qed.yaml` - Atlantis Helm values for QA environment
- `common/` - Shared configuration files and templates
  - `common/terragrunt/` - Terragrunt configuration templates
- `modules/` - Reusable Terraform modules (EKS, VPC, etc.)
- `terraform/` - Actual Terraform projects organized by provider/account/region
  - Example: `terraform/aws/381491917101/us-east-1/EKS-QA/`
  - Example: `terraform/azuread/prod/initial/test-app/group-aws-sso-developers/`

**Lifecycle**:
1. Create feature branch from appropriate environment branch (`qa`, `stage`, `prod`)
2. Make infrastructure changes
3. Push branch and open PR
4. **Wait** for Atlantis to run `plan` (automatic on PR creation)
5. Review plan output in PR comments
6. Comment `atlantis apply` on the PR
7. **Wait** for Atlantis to complete `apply`
8. Merge PR (only after both plan and apply succeed)

**Critical**: Feature branches ALWAYS target `qa` first. Changes are promoted qa → stage → prod.

**Atlantis Deployment**: Atlantis itself is deployed by ArgoCD. Configuration is in `atlantis.yaml` (location varies by environment). For lifecycle questions, contact @dboulas.

**Related Repos**:
- Deployed by: `argo-registry` (ArgoCD deploys Atlantis)
- Creates infrastructure for: All other repositories

---

### [jenkins-seed-jobs](https://github.roving.com/rise/jenkins-seed-jobs)

**Purpose**: Contains the definition of all Jenkins pipelines using Jenkins Job DSL (Configuration as Code).

**Key Files/Directories**:
- `build-pipelines/` - Multibranch build jobs for Rise services
- `deploy-pipelines/` - Deployment orchestration (standard, canary, emergency restore)
- `release-pipelines/` - Release tagging and artifact publishing
- `tests-pipelines/` - Test execution pipelines
- `infra-pipelines/` - Infrastructure maintenance jobs
- `jenkinsfiles/` - Actual pipeline implementations referenced by DSL jobs

**Lifecycle**:
1. Make changes to pipeline definitions (`.groovy` files)
2. Commit and push to `main` branch
3. The `Jenkins Seed Job` automatically runs on each Jenkins instance
4. New jobs are created/updated (existing jobs are NOT removed automatically)
5. Changes take effect immediately on the next job run

**Important Notes**:
- Each environment (QA, Stage, Prod) has its own Jenkins instance
- The seed job must be created manually after Jenkins installation
- Jobs are updated but never automatically removed (must be deleted manually)
- Changes to `main` branch are immediately picked up by all Jenkins instances

**Related Repos**:
- Uses functions from: `jenkins-library` (shared pipeline logic)
- May reference: `docker-images` (custom CI images)
- Monitors repos like: `rise-k8s` (for deployment triggers)

---

### [jenkins-library](https://github.roving.com/rise/jenkins-library)

**Purpose**: Shared library of generic functions and utilities to standardize CI/CD operations and reduce duplication in Jenkinsfiles.

**Key Files/Directories**:
- `vars/` - Pipeline function definitions
  - `argocd.groovy` - ArgoCD operations
  - `docker.groovy` - Docker build/push operations
  - `git.groovy` - Git operations
  - `github.groovy` - GitHub API interactions
  - `grafana.groovy` - Grafana monitoring
  - `helm.groovy` - Helm chart operations
  - `kubectl.groovy` - Kubernetes operations
  - `utils.groovy` - Utility functions

**Lifecycle**:
1. Make changes to library functions in `vars/`
2. Commit and push to `main` branch
3. Changes are available IMMEDIATELY to all pipelines
4. Pipelines automatically use the latest version from `main` (unless pinned to a specific version)

**Important Notes**:
- The library is loaded implicitly by all Jenkins pipelines (configured globally)
- Changes affect ALL pipelines immediately (be careful with breaking changes)
- "Jenkins is a big world" - this library helps standardize and simplify it

**Related Repos**:
- Used by: `jenkins-seed-jobs` (pipeline definitions)
- Interacts with: `argo-registry`, `rise-k8s` (for deployments)
- May use: `docker-images` (when building with custom images)

---

### [rise-k8s](https://github.roving.com/rise/rise-k8s)

**Purpose**: GitOps repository for business services. Contains ArgoCD application manifests and Helm values for deploying Rise services.

**Key Files/Directories**:
- `qa/`, `stage/`, `prod/` - Environment-specific configurations
  - `qa/rise/` - QA environment business services
    - `rise-ui.yaml` - Rise UI ArgoCD application manifest
    - `rise-adapter.yaml` - Rise Adapter ArgoCD application manifest
    - `rise-gateway.yaml` - Rise Gateway ArgoCD application manifest
  - `stage/versions.yaml` - Version tracking for stage deployments
- Branch structure:
  - `main` - Current deployed state across all environments
  - `auto-release` - Automated deployment flow tracking

**Lifecycle**:
1. **Main branch** tracks what needs to be deployed on clusters (source of truth)
2. **Auto-release branch** tracks automated deployment flow: Auto-release → Stage → (Prod)
3. Service builds update manifests in this repo (image tags, versions)
4. ArgoCD watches this repo and syncs changes to clusters
5. Changes are typically made via automated pipelines, not manual edits

**Important Notes**:
- Two separate branch flows exist for different purposes
- This is the GitOps source of truth for business services
- ArgoCD continuously syncs from this repo to Kubernetes clusters

**Related Repos**:
- Root ArgoCD applications created in: `argo-registry`
- Watched by: ArgoCD (deployed via `argo-registry`)
- Updated by: Jenkins pipelines (from `jenkins-seed-jobs`)
- Example: `rise-daily-stage-deploy` pipeline monitors `stage/versions.yaml`

---

### [argo-registry](https://github.roving.com/rise/argo-registry)

**Purpose**: GitOps repository for internal tools (Infrastructure, CI/CD, AI tools, Observability). Creates and manages the root ArgoCD applications for `rise-k8s`.

**Key Files/Directories**:
- `infra-core-services/` - Main Helm chart (app-of-apps generator)
  - `templates/` - ArgoCD project/application templates
  - `default-values/` - Default values organized by module
    - `infrastructure/` - Core cluster services (ArgoCD, Istio, etc.)
    - `observability/` - Monitoring and logging (Grafana, Prometheus)
    - `ci-cd/` - Development tools (Jenkins, Docker registry)
    - `ai-tools/` - AI services (n8n, open-webui, litellm)
  - `values-*.yaml` - Configuration files for different modules
- `clusters/` - Cluster-specific master applications
  - `eks-qa-tools.yaml` - QA tools cluster configuration
  - `eks-qa-rise.yaml` - QA rise cluster configuration
  - Similar files for stage and prod
- `scripts/` - Automation scripts
  - `update-cluster-app.sh` - Update master app revision
  - `grafana-cleanup.sh` - Audit and clean Grafana resources
- `Jenkinsfile` - Main pipeline (validation and deployment)
- `Jenkinsfile-release` - Release pipeline (versioning and updates)

**Lifecycle**:
1. Make changes to service configurations or add new services
2. Commit and push to `main` branch
3. CI/CD pipeline validates changes (linting, Helm template test)
4. ArgoCD automatically syncs changes to clusters
5. For major updates, create releases using the release pipeline

**Important Notes**:
- Uses app-of-apps pattern for managing many applications
- Creates the root ArgoCD applications for business services (`rise-services` apps)
- Separate from `rise-k8s` because different lifecycles (infrastructure vs. services)

**Relationship to rise-k8s**:
- The root ArgoCD applications for `rise-k8s` (`$project-services` apps) are created HERE
- Example: The `eks-qa-rise` master app creates the ArgoCD application that monitors `rise-k8s/qa/rise/`
- Why separate? Different lifecycles - infrastructure tools change less frequently than services

**Related Repos**:
- Deploys: ArgoCD, Jenkins, Grafana, Atlantis, etc.
- Creates root apps for: `rise-k8s` (business services)
- May reference: `cloudflare-k8s` (for ingress configuration)

---

### [docker-images](https://github.roving.com/rise/docker-images)

**Purpose**: Custom Docker images built for CI/CD pipelines. Houses the Dockerfiles and build scripts for Jenkins agents and other CI tooling.

**Key Files/Directories**:
- `base-image/` - Base image used by other images
  - `Tag` - Version file for base image
- `rise-ci/` - Main CI image for Rise service builds
- `rise-playwright/` - Playwright testing image
- `rise-site-scraping/` - Web scraping utilities
- `static-agent/` - Jenkins static agent image
- `global-versions` - Global version tracking
- `Jenkinsfile` - Build pipeline for images

**Lifecycle**:
1. Make changes to Dockerfile or build scripts
2. Bump the `Tag` file in the changed image directory
3. If `base-image/Tag` is bumped, also bump `Tag` for all images using that base
4. Commit changes (tag bumps + content changes in same commit)
5. Build pipeline creates new images with updated tags
6. **Update Jenkins agent configuration** to use the new image tag

**Important Notes**:
- Almost unused currently - mostly using generic images from last year
- When you change a CI image, you MUST update the relative Jenkins agent configuration
- Versioning rules are strict - see README for details
- Changes don't automatically propagate to Jenkins - manual update required

**Related Repos**:
- Used by: `jenkins-seed-jobs` (Jenkins agents use these images)
- Built by: Jenkins pipelines
- Versioning coordinated with: Jenkins agent configurations

---

### [cloudflare-k8s](https://github.roving.com/rise/cloudflare-k8s)

**Purpose**: Helm chart for deploying Cloudflare Tunnels to Kubernetes. Provides secure ingress without firewall changes.

**Key Files/Directories**:
- `templates/` - Helm templates for Cloudflare Tunnel deployment
- `values-*.yaml` - Environment-specific configurations
  - `values-qa.yaml` - QA environment tunnel config
  - `values-prod.yaml` - Production environment tunnel config
- `Chart.yaml` - Helm chart metadata

**Lifecycle**:
1. Changes are ONLY made when a new requirement appears
2. Make the change (update templates or values)
3. Bump the chart version in `Chart.yaml`
4. Commit and push
5. Deploy updated chart to environments as needed

**Important Notes**:
- Classic "make a change → bump the version" flow
- Very stable - rarely changes
- Uses External Secrets Operator to inject Cloudflare credentials from Akeyless

**Related Repos**:
- Deployed via: `argo-registry` (as part of infrastructure services)
- Provides ingress for: Services in `rise-k8s` and tools in `argo-registry`

---

## Frequently Asked Questions

### What is Atlantis?

[Atlantis](https://www.runatlantis.io/) is a tool for automating Terraform workflows via pull requests. Instead of running `terraform plan` and `terraform apply` locally, Atlantis runs them automatically in response to PR events on the `terraform` repository.

**Why we use it**:
- **Safety**: Plans and applies run in a controlled environment, not on developer laptops
- **Visibility**: Plan output is posted as PR comments so the whole team can review infrastructure changes
- **Locking**: Prevents concurrent applies to the same Terraform state, avoiding conflicts
- **Audit trail**: All infrastructure changes are tied to PRs with full history

**How it works**:
1. You open a PR against the `terraform` repo
2. Atlantis automatically runs `terraform plan` and posts the output as a PR comment
3. After reviewing the plan, you comment `atlantis apply` on the PR
4. Atlantis runs `terraform apply` and posts the result
5. You merge the PR only after apply succeeds

Atlantis itself is deployed on our Kubernetes clusters via ArgoCD (from the `argo-registry` repository).

### Where is the Atlantis config?

**Answer**: Atlantis configuration is in the `terraform` repository:
- Configuration: `atlantis/helm/qed.yaml` (and similar files for other environments)
- The `repoConfig` section defines workflows, pre-workflow hooks, and allowed overrides
- Atlantis itself is deployed by ArgoCD from the `argo-registry` repository

### Do Jenkins pipelines inherit changes immediately?

**Yes**, with different mechanisms:

1. **jenkins-seed-jobs**: On commits to `main`, the Jenkins Seed Job runs automatically on each Jenkins instance, creating/updating jobs immediately
2. **jenkins-library**: Changes to `main` are available immediately to all pipelines (library is loaded implicitly)
3. **docker-images**: Changes require rebuilding images AND updating Jenkins agent configs manually

### What's the difference between jenkins-seed-jobs and jenkins-library?

**jenkins-seed-jobs**: Defines WHICH jobs exist and their configuration (job structure, triggers, parameters)

**jenkins-library**: Provides reusable FUNCTIONS that jobs use (Docker build, ArgoCD operations, Git operations)

Think of it as:
- jenkins-seed-jobs = "The job blueprint"
- jenkins-library = "The toolkit the job uses"

### What's special about rise-k8s?

**rise-k8s** has two important branches with different purposes:

1. **main branch**: The source of truth for what's deployed across all environments
   - Contains manifests for qa/, stage/, prod/
   - ArgoCD syncs from this branch

2. **auto-release branch**: Tracks the automated deployment flow
   - Changes flow: Auto-release → Stage → (Prod)
   - Used for automated promotion pipelines

### How do argo-registry and rise-k8s interact?

**argo-registry** creates the ROOT ArgoCD applications for **rise-k8s**:

1. argo-registry defines master apps (e.g., `clusters/eks-qa-rise.yaml`)
2. This master app generates ArgoCD application(s) that point to rise-k8s
3. Those generated apps (called `$project-services`) watch rise-k8s for service manifests
4. ArgoCD then deploys services based on manifests in rise-k8s

**Why separate repos?**
- Different lifecycles
- Infrastructure tools (argo-registry) change less frequently
- Service deployments (rise-k8s) change constantly

### How do docker-images changes get into Jenkins?

**Manual process required**:

1. Update Dockerfile and bump `Tag` in docker-images repo
2. Commit and push (triggers image build)
3. Wait for Jenkins to build the new image
4. **Manually update Jenkins agent configuration** to use the new image tag
5. New builds will use the updated image

This is intentional - image updates shouldn't automatically affect running jobs without review.

### Does cloudflare-k8s have its own deploy lifecycle?

**Yes, simple change-bump-version flow**:

1. Make required change (new tunnel, updated config, etc.)
2. Bump version in `Chart.yaml`
3. Commit and push
4. Deploy via ArgoCD (usually via argo-registry)

Changes are infrequent - this repo is very stable.

## Cross-Repository Examples

### Example 1: Adding a new Jenkins pipeline

**Repos involved**: jenkins-seed-jobs, jenkins-library

1. **jenkins-seed-jobs**: Create new `.groovy` file defining the job
   ```groovy
   // deploy-pipelines/my-new-deploy.groovy
   pipelineJob('deploy/my-new-deploy') {
     definition {
       cpsScm {
         scm {
           git {
             remote {
               url('https://github.roving.com/rise/jenkins-seed-jobs')
             }
             branches('main')
           }
         }
         scriptPath('jenkinsfiles/my_new_deploy.groovy')
       }
     }
   }
   ```

2. **jenkins-seed-jobs**: Create the actual pipeline logic
   ```groovy
   // jenkinsfiles/my_new_deploy.groovy
   @Library('jenkins-library') _

   pipeline {
     stages {
       stage('Deploy') {
         steps {
           script {
             argocd.getAppStatus(appName: 'my-app')
           }
         }
       }
     }
   }
   ```

3. Commit both files to `main`
4. Jenkins Seed Job automatically runs
5. New job appears in Jenkins

### Example 2: Deploying a new tool to the cluster

**Repos involved**: argo-registry

1. Add default values: `argo-registry/infra-core-services/default-values/ci-cd/my-tool.yaml`
2. Add application definition to `values-ci-cd.yaml`:
   ```yaml
   applications:
     my-tool:
       enabled: true
       repoURL: https://charts.example.com
       chartName: my-tool
       appRevision: "1.0.0"
       project: ci-cd
       destinationNamespace: tools
       defaultHelmValuesFiles:
         - default-values/ci-cd/my-tool.yaml
   ```
3. Commit and push to `main`
4. ArgoCD automatically syncs and deploys the new tool

### Example 3: Promoting a Terraform change through environments

**Repos involved**: terraform

1. Start on qa branch:
   ```bash
   git checkout qa && git pull origin qa
   ```
2. Make infrastructure changes, commit, and push
3. Create PR targeting `qa`
4. Wait for Atlantis plan
5. Comment `atlantis apply`
6. Wait for Atlantis apply to complete
7. Merge PR

8. Promote to stage:
   ```bash
   git checkout stage && git pull origin stage
   git checkout -b promote-to-stage
   git cherry-pick <commit-hash>
   git push -u origin promote-to-stage
   ```
9. Create PR targeting `stage`
10. Repeat Atlantis workflow (plan, apply, merge)

11. Promote to prod (same as stage)

## Visualization: Service Deployment Flow

```
┌─────────────────┐
│  Developer      │
│  commits code   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  GitHub PR      │
│  triggers       │
└────────┬────────┘
         │
         ▼
┌─────────────────────────────┐
│  Jenkins Pipeline           │
│  (defined in               │
│   jenkins-seed-jobs)        │
└────────┬────────────────────┘
         │
         │ Uses functions from
         ▼
┌─────────────────────────────┐
│  jenkins-library            │
│  (docker.build, helm.push)  │
└────────┬────────────────────┘
         │
         │ May use images from
         ▼
┌─────────────────────────────┐
│  docker-images              │
│  (custom CI images)         │
└────────┬────────────────────┘
         │
         │ Updates manifests in
         ▼
┌─────────────────────────────┐
│  rise-k8s                   │
│  (update image tags)        │
└────────┬────────────────────┘
         │
         │ ArgoCD watches
         ▼
┌─────────────────────────────┐
│  ArgoCD                     │
│  (deployed via             │
│   argo-registry)            │
└────────┬────────────────────┘
         │
         │ Syncs to
         ▼
┌─────────────────────────────┐
│  Kubernetes Cluster         │
│  (runs the service)         │
└─────────────────────────────┘
```

## Additional Resources

- [Change Propagation](./change-propagation.md) - Detailed change flow scenarios
- [Common Operations](./common-operations.md) - Step-by-step guides for common tasks
- Individual repository README files for repo-specific details

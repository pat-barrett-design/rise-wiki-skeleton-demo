# Common Operations

Step-by-step guides for frequently performed infrastructure tasks.

## Table of Contents

- [Adding AWS SSO Developers](#adding-aws-sso-developers)
- [Creating a New Jenkins Pipeline](#creating-a-new-jenkins-pipeline)
- [Adding a New Tool to the Cluster](#adding-a-new-tool-to-the-cluster)
- [Updating a Service Deployment](#updating-a-service-deployment)
- [Creating Infrastructure with Terraform](#creating-infrastructure-with-terraform)
- [Updating a CI Docker Image](#updating-a-ci-docker-image)
- [Adding a Cloudflare Tunnel](#adding-a-cloudflare-tunnel)
- [Troubleshooting ArgoCD Sync Issues](#troubleshooting-argocd-sync-issues)

---

## Adding AWS SSO Developers

**Goal**: Grant a developer access to Jenkins, ArgoCD, and Grafana across all environments.

**File**: `terraform/azuread/prod/initial/test-app/group-aws-sso-developers/users.tf`

**Process**:

```bash
# 1. Checkout qa branch
cd terraform
git checkout qa
git pull origin qa

# 2. Edit users.tf - add email(s) alphabetically under "# Rise developers" section
# Example:
#   "jane.doe@constantcontact.com",
#   "john.smith@constantcontact.com",  # <- Add here

# 3. Commit and push directly to qa
git add terraform/azuread/prod/initial/test-app/group-aws-sso-developers/users.tf
git commit -m "chore: Add Jane Doe to AWS SSO developers"
git push origin qa

# 4. Switch to prod and create branch
git checkout prod
git pull origin prod
git checkout -b add-jane-doe-sso

# 5. Cherry-pick the commit from qa
git cherry-pick <commit-hash-from-qa>

# 6. Push the branch
git push -u origin add-jane-doe-sso

# 7. Create PR targeting prod
gh pr create --title "Add Jane Doe to AWS SSO developers" \
  --body "Grants access to Jenkins, ArgoCD, and Grafana" \
  --base prod

# 8. ⏰ WAIT for Atlantis plan to complete (check PR for plan output)

# 9. Comment on the PR
# In GitHub PR, add comment: atlantis apply

# 10. ⏰ WAIT for Atlantis apply to complete (check PR for apply output)

# 11. Merge locally (DO NOT use GitHub merge button)
git checkout prod
git merge add-jane-doe-sso
git push origin prod

# 12. Cleanup branch
git branch -d add-jane-doe-sso
git push origin --delete add-jane-doe-sso
```

**Access Granted**:
- Jenkins: https://jenkins.qa.tools.ctct.io/ (and stage, prod)
- ArgoCD: https://argocd.qa.rise.ctct.io/ (and stage, prod)
- Grafana: https://grafana.qa.rise.ctct.io/ (and stage, prod)

**Important Notes**:
- NEVER merge before both Atlantis plan AND apply succeed
- ALWAYS merge locally with git, not via GitHub UI
- Changes apply to ALL environments (QA, Stage, Prod)

---

## Creating a New Jenkins Pipeline

**Goal**: Add a new CI/CD pipeline to Jenkins.

**Repos**: jenkins-seed-jobs, jenkins-library (if new functions needed)

**Process**:

```bash
# 1. Clone or update jenkins-seed-jobs
cd jenkins-seed-jobs
git checkout main
git pull origin main
git checkout -b add-my-pipeline

# 2. Create job definition
# Choose appropriate directory: build-pipelines/, deploy-pipelines/, etc.
cat > deploy-pipelines/my_new_deploy.groovy <<'EOF'
pipelineJob('deploy/my-new-deploy') {
  description('Deploy my new service')

  parameters {
    stringParam('ENVIRONMENT', 'qa', 'Environment to deploy to')
    stringParam('VERSION', '', 'Version to deploy')
  }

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

  triggers {
    githubPush()
  }
}
EOF

# 3. Create pipeline implementation
cat > jenkinsfiles/my_new_deploy.groovy <<'EOF'
@Library('jenkins-library') _

pipeline {
  agent any

  stages {
    stage('Validate') {
      steps {
        script {
          echo "Deploying version ${params.VERSION} to ${params.ENVIRONMENT}"
        }
      }
    }

    stage('Deploy') {
      steps {
        script {
          // Use jenkins-library functions
          def status = argocd.getAppStatus(
            appName: 'my-service',
            environment: params.ENVIRONMENT
          )
          echo "Current status: ${status.health}"
        }
      }
    }
  }

  post {
    success {
      echo 'Deployment successful!'
    }
    failure {
      echo 'Deployment failed!'
    }
  }
}
EOF

# 4. Commit and push
git add deploy-pipelines/my_new_deploy.groovy
git add jenkinsfiles/my_new_deploy.groovy
git commit -m "feat: Add my-new-deploy pipeline"
git push -u origin add-my-pipeline

# 5. Create PR
gh pr create --title "Add my-new-deploy pipeline" \
  --body "New deployment pipeline for my-service"

# 6. After PR approval, merge to main
# Jenkins Seed Job automatically runs (~1-2 minutes)

# 7. Verify job created in Jenkins
# Navigate to: https://jenkins.qa.tools.ctct.io/job/deploy/job/my-new-deploy/
```

**Notes**:
- Job appears on all Jenkins instances (QA, Stage, Prod)
- Use jenkins-library functions to avoid code duplication
- Test pipeline with manual run before using in automation

---

## Adding a New Tool to the Cluster

**Goal**: Deploy a new application (e.g., monitoring tool) to the cluster.

**Repo**: argo-registry

**Process**:

```bash
# 1. Clone or update argo-registry
cd argo-registry
git checkout main
git pull origin main
git checkout -b add-my-tool

# 2. Create default values file
# Choose directory based on tool type:
# - infrastructure/ (core services)
# - observability/ (monitoring/logging)
# - ci-cd/ (development tools)
# - ai-tools/ (AI services)

cat > infra-core-services/default-values/observability/my-tool.yaml <<'EOF'
# Default Helm values for my-tool
replicas: 2

resources:
  requests:
    memory: "256Mi"
    cpu: "100m"
  limits:
    memory: "512Mi"
    cpu: "500m"

service:
  type: ClusterIP
  port: 8080

ingress:
  enabled: true
  hosts:
    - host: my-tool.\{\{ .Values.global.environment.name \}\}.rise.ctct.io
EOF

# 3. Add application definition to appropriate values file
# Edit: infra-core-services/values-observability.yaml

cat >> infra-core-services/values-observability.yaml <<'EOF'

  my-tool:
    enabled: true
    # Helm chart details
    repoURL: https://charts.example.com
    chartName: my-tool
    appRevision: "1.0.0"
    # ArgoCD application details
    project: observability
    destinationCluster: in-cluster
    destinationNamespace: monitoring
    syncPolicy:
      automated:
        prune: true
        selfHeal: true
      syncOptions:
        - CreateNamespace=true
    # Helm values
    defaultHelmValuesFiles:
      - default-values/observability/my-tool.yaml
EOF

# 4. Test locally
cd infra-core-services
helm template test-release . \
  -f values.yaml \
  -f values-common.yaml \
  -f values-observability.yaml \
  -f values-common-qa.yaml \
  -f values-common-tools.yaml \
  > /tmp/test-output.yaml

# Review output
less /tmp/test-output.yaml

# 5. Commit and push
git add infra-core-services/default-values/observability/my-tool.yaml
git add infra-core-services/values-observability.yaml
git commit -m "feat: Add my-tool to observability stack"
git push -u origin add-my-tool

# 6. Create PR
gh pr create --title "Add my-tool to observability stack" \
  --body "Deploys my-tool for enhanced monitoring"

# 7. After PR approval, merge to main
# ArgoCD syncs automatically (~2-5 minutes)

# 8. Verify deployment in ArgoCD
# Navigate to: https://argocd.qa.rise.ctct.io/
# Look for application: my-tool
```

**Notes**:
- Tool deploys to QA tools cluster first
- Customize per environment using values-common-\{env\}.yaml
- Check ArgoCD UI for sync status and any errors

---

## Updating a Service Deployment

**Goal**: Deploy a new version of an existing service (e.g., rise-ui).

**Repo**: rise-k8s (typically automated via Jenkins)

**Manual Process** (for troubleshooting or special cases):

```bash
# 1. Clone or update rise-k8s
cd rise-k8s
git checkout main
git pull origin main
git checkout -b update-rise-ui-qa

# 2. Update the manifest
# Edit: qa/rise/rise-ui.yaml
# Change image tag to new version

# Example edit:
# spec:
#   source:
#     helm:
#       parameters:
#         - name: image.tag
#           value: "1.2.3"  # <- Update this

# 3. Commit and push
git add qa/rise/rise-ui.yaml
git commit -m "chore: Update rise-ui to v1.2.3 in QA"
git push -u origin update-rise-ui-qa

# 4. Create PR (optional for QA, recommended for Stage/Prod)
gh pr create --title "Update rise-ui to v1.2.3 in QA" \
  --body "Deploy new version with bug fixes"

# 5. Merge to main
# ArgoCD syncs automatically (~1-2 minutes)

# 6. Monitor deployment
# ArgoCD UI: https://argocd.qa.rise.ctct.io/applications/rise-ui
# Check pod status: kubectl get pods -n rise -l app=rise-ui
```

**Automated Process** (normal flow):

This is typically handled by Jenkins pipelines:
1. Build pipeline creates new Docker image
2. Pipeline updates rise-k8s manifest with new image tag
3. Commits and pushes to rise-k8s
4. ArgoCD automatically syncs

**Rollback**:

```bash
# Quick rollback - revert the commit
cd rise-k8s
git revert <commit-hash>
git push origin main

# Or use ArgoCD UI:
# 1. Go to application
# 2. Click "History and Rollback"
# 3. Select previous revision
# 4. Click "Rollback"
```

---

## Creating Infrastructure with Terraform

**Goal**: Create new AWS resources (e.g., RDS database, S3 bucket).

**Repo**: terraform

**Process**:

```bash
# 1. Checkout qa branch
cd terraform
git checkout qa
git pull origin qa
git checkout -b add-my-database

# 2. Navigate to appropriate directory
# Structure: terraform/{provider}/{account}/{region}/{project}/
cd terraform/aws/381491917101/us-east-1/

# 3. Create new directory for your resources (or use existing)
mkdir -p my-project
cd my-project

# 4. Create terragrunt.hcl (if new project)
ln -s ../../../../../common/terragrunt/default-include.hcl terragrunt.hcl

# 5. Create terraform files
cat > main.tf <<'EOF'
resource "aws_db_instance" "my_database" {
  identifier           = "my-db-qa"
  engine              = "postgres"
  engine_version      = "15.3"
  instance_class      = "db.t3.micro"
  allocated_storage   = 20
  db_name             = "myapp"
  username            = "admin"
  password            = var.db_password
  skip_final_snapshot = true

  tags = {
    Environment = "qa"
    ManagedBy   = "terraform"
  }
}

output "database_endpoint" {
  value = aws_db_instance.my_database.endpoint
}
EOF

cat > variables.tf <<'EOF'
variable "db_password" {
  description = "Database admin password"
  type        = string
  sensitive   = true
}
EOF

# 6. Commit and push
git add .
git commit -m "feat: Add RDS database for my-project in QA"
git push -u origin add-my-database

# 7. Create PR targeting qa
gh pr create --title "Add RDS database for my-project" \
  --body "Creates PostgreSQL database for my-project in QA" \
  --base qa

# 8. ⏰ WAIT for Atlantis plan to complete
# Check PR for plan output - review carefully!

# 9. If plan looks good, comment on PR
# Comment: atlantis apply

# 10. ⏰ WAIT for Atlantis apply to complete
# Check PR for apply output

# 11. Merge PR to qa
# Merge via GitHub UI or:
git checkout qa
git merge add-my-database
git push origin qa

# 12. Promote to stage (if needed)
git checkout stage
git pull origin stage
git checkout -b promote-my-database-stage
git cherry-pick <commit-hash>
git push -u origin promote-my-database-stage

# Create PR targeting stage, repeat Atlantis workflow
```

**Important**:
- ALWAYS review plan output before applying
- NEVER merge before apply succeeds
- Test in QA before promoting to Stage/Prod
- Document any manual steps (e.g., setting up secrets)

---

## Updating a CI Docker Image

**Goal**: Add a new tool to the CI environment (e.g., install jq).

**Repo**: docker-images

**Process**:

```bash
# 1. Clone or update docker-images
cd docker-images
git checkout main
git pull origin main
git checkout -b add-jq-to-ci

# 2. Update Dockerfile
# Edit: rise-ci/Dockerfile
# Add installation step:

# RUN apk add --no-cache jq

# 3. Bump version
# Edit: rise-ci/Tag
# Change: 1.2.3 -> 1.2.4

# 4. If base-image changed, update all dependent images
# Check which images use base-image
# Update their Tag files too

# 5. Commit both content and version
git add rise-ci/Dockerfile rise-ci/Tag
git commit -m "feat: Add jq to rise-ci image v1.2.4"
git push -u origin add-jq-to-ci

# 6. Create PR
gh pr create --title "Add jq to rise-ci image" \
  --body "Installs jq for JSON processing in CI"

# 7. Merge to main
# Jenkins automatically builds new image (~5-10 minutes)

# 8. ⏰ WAIT for image build to complete
# Check Jenkins: https://jenkins.qa.tools.ctct.io/job/infra/job/docker-images/

# 9. Update Jenkins agent configuration
cd ../jenkins-seed-jobs
git checkout -b update-ci-agent-image

# Edit agent configuration to use new tag
# Location depends on how agents are defined
# Example: build-pipelines/rise-ui-build.groovy

# Update image reference:
# agent {
#   kubernetes {
#     yaml """
#       spec:
#         containers:
#         - name: ci
#           image: artifactory.roving.com/docker-v2/rise-ci:1.2.4
#     """
#   }
# }

git add .
git commit -m "chore: Update CI agent to use rise-ci:1.2.4"
git push -u origin update-ci-agent-image

# Create PR, merge to main
# Jenkins Seed Job updates agent config (~1-2 minutes)
```

**Notes**:
- Image changes don't automatically update Jenkins
- Must update agent config after image is built
- Test new image before rolling out to all pipelines

---

## Adding a Cloudflare Tunnel

**Goal**: Create a new Cloudflare Tunnel for ingress.

**Repo**: cloudflare-k8s

**Process**:

```bash
# 1. Clone or update cloudflare-k8s
cd cloudflare-k8s
git checkout main
git pull origin main
git checkout -b add-new-tunnel

# 2. Create values file for new tunnel
cat > values-my-tunnel.yaml <<'EOF'
environment: qa
project: rise

tunnel:
  name: "rise-eks-qa-tunnel-2"

# Override defaults if needed
autoscaling:
  minReplicas: 2
  maxReplicas: 10
EOF

# 3. Bump chart version
# Edit: Chart.yaml
# Change version: 1.2.3 -> 1.2.4

# 4. Set up secret in Akeyless
# Path: /ctct/eng/qa/infra/rise/cloudflare-rise-eks-qa-tunnel-2
# Store Cloudflare tunnel token

# 5. Commit changes
git add values-my-tunnel.yaml Chart.yaml
git commit -m "feat: Add new tunnel rise-eks-qa-tunnel-2 v1.2.4"
git push -u origin add-new-tunnel

# 6. Create PR
gh pr create --title "Add new Cloudflare tunnel" \
  --body "Creates tunnel rise-eks-qa-tunnel-2 for additional capacity"

# 7. Merge to main

# 8. Deploy via argo-registry
cd ../argo-registry
git checkout -b add-cloudflare-tunnel

# Add tunnel to appropriate values file
# Edit: infra-core-services/values-infrastructure.yaml
# (or create new app definition)

git add infra-core-services/values-infrastructure.yaml
git commit -m "feat: Deploy cloudflare tunnel rise-eks-qa-tunnel-2"
git push -u origin add-cloudflare-tunnel

# Create PR, merge to main
# ArgoCD deploys tunnel automatically
```

**Verify**:
```bash
# Check pods
kubectl get pods -n cloudflare -l app.kubernetes.io/tunnel-name=rise-eks-qa-tunnel-2

# Check external secret
kubectl get externalsecret -n cloudflare

# Check logs
kubectl logs -n cloudflare -l app.kubernetes.io/tunnel-name=rise-eks-qa-tunnel-2
```

---

## Troubleshooting ArgoCD Sync Issues

### Issue: Application Won't Sync

**Symptoms**:
- ArgoCD shows "OutOfSync" status
- Sync operation fails
- Error messages in ArgoCD UI

**Troubleshooting Steps**:

```bash
# 1. Check application status
kubectl get application my-app -n argocd -o yaml

# 2. View detailed errors
kubectl describe application my-app -n argocd

# 3. Check ArgoCD logs
kubectl logs -n argocd deployment/argocd-application-controller | grep my-app

# 4. Validate manifest locally
cd rise-k8s  # or argo-registry
kubectl apply --dry-run=client -f path/to/manifest.yaml

# Or for Helm:
cd argo-registry/infra-core-services
helm template test . -f values.yaml -f values-observability.yaml

# 5. Check for syntax errors
yamllint path/to/manifest.yaml

# 6. Verify ArgoCD can reach the repository
kubectl exec -n argocd deployment/argocd-server -- \
  argocd repo list

# 7. Force refresh
kubectl exec -n argocd deployment/argocd-server -- \
  argocd app get my-app --refresh

# 8. Manual sync
kubectl exec -n argocd deployment/argocd-server -- \
  argocd app sync my-app --force
```

**Common Causes**:
1. **Invalid YAML**: Syntax errors in manifest
   - Fix: Validate with yamllint or kubectl --dry-run
2. **Missing dependencies**: Referenced resources don't exist
   - Fix: Check sync waves, ensure dependencies deploy first
3. **Resource conflicts**: Resource already exists with different owner
   - Fix: Check for duplicate resources, verify ownership
4. **Permission issues**: ArgoCD lacks RBAC permissions
   - Fix: Check ArgoCD project permissions
5. **Repository access**: Can't reach Git repo
   - Fix: Verify credentials, check network connectivity

### Issue: Slow Sync Times

**Symptoms**:
- Syncs take longer than expected
- Multiple retry attempts

**Troubleshooting**:

```bash
# 1. Check application health
kubectl get application my-app -n argocd -o jsonpath='{.status.health}'

# 2. Review sync operation
kubectl get application my-app -n argocd -o jsonpath='{.status.operationState}'

# 3. Check resource health
kubectl exec -n argocd deployment/argocd-server -- \
  argocd app get my-app --show-operation

# 4. Increase timeout if needed
# Edit application manifest:
spec:
  syncPolicy:
    syncOptions:
      - Timeout=600s  # Increase from default
```

### Issue: Application Stuck in Progressing

**Symptoms**:
- Health status stuck on "Progressing"
- Pods not becoming ready

**Troubleshooting**:

```bash
# 1. Check pod status
kubectl get pods -n my-namespace -l app=my-app

# 2. Check pod logs
kubectl logs -n my-namespace -l app=my-app --tail=100

# 3. Describe pods for events
kubectl describe pods -n my-namespace -l app=my-app

# 4. Check readiness/liveness probes
kubectl get pods -n my-namespace -l app=my-app -o jsonpath='{.items[0].spec.containers[0].readinessProbe}'

# 5. Manually test probe endpoint
kubectl port-forward -n my-namespace pod/my-app-xxx 8080:8080
curl http://localhost:8080/health  # or whatever probe path
```

## Additional Resources

- [Repository Relationships](./repository-relationships.md) - How repos interact
- [Change Propagation](./change-propagation.md) - How changes flow
- Individual repository README files
- [ArgoCD Troubleshooting](https://argo-cd.readthedocs.io/en/stable/operator-manual/troubleshooting/)
- [Atlantis Docs](https://www.runatlantis.io/docs/)

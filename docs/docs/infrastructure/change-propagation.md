# Change Propagation

This page documents how changes propagate through our infrastructure repositories and the timing of those changes. For details on each repository's purpose, key files, and lifecycle, see [Repository Relationships](./repository-relationships.md).

## Quick Reference

| Change Type | Propagation Time | Automatic? | Manual Steps Required |
|-------------|------------------|------------|----------------------|
| jenkins-library function | Immediate | Yes | None |
| jenkins-seed-jobs pipeline | Next seed job run (~minutes) | Yes | None |
| docker-images build | After rebuild + agent update | Partial | Update Jenkins agent config |
| rise-k8s manifest | ~1-3 minutes (ArgoCD sync) | Yes | None |
| argo-registry config | ~1-3 minutes (ArgoCD sync) | Yes | None |
| terraform resource | After apply completes | No | Run `atlantis apply` |
| cloudflare-k8s chart | After chart deployment | No | Deploy updated chart |

## Detailed Change Flows

### 1. Updating a Jenkins Pipeline

**Scenario**: You need to modify a deployment pipeline.

**Flow**:
```
jenkins-seed-jobs/deploy-pipelines/my-deploy.groovy (change)
  ↓ Commit to main
  ↓
GitHub webhook triggers Jenkins Seed Job (on each Jenkins instance)
  ↓ ~30 seconds
Jenkins job created/updated
  ↓ Immediate
Next pipeline run uses updated definition
```

**Timing**: Changes are live within 1-2 minutes of commit

**Notes**:
- Changes apply to ALL Jenkins instances (QA, Stage, Prod)
- Old jobs are updated, not replaced
- Removed job definitions don't delete existing jobs (manual cleanup required)

### 2. Updating a Shared Pipeline Function

**Scenario**: You need to improve a shared function like `docker.build()`.

**Flow**:
```
jenkins-library/vars/docker.groovy (change)
  ↓ Commit to main
  ↓
ALL Jenkins pipelines immediately have access
  ↓
Next pipeline run uses updated function
```

**Timing**: Immediate (next job run)

**Notes**:
- No deployment or restart required
- Changes affect ALL pipelines globally
- Test thoroughly before committing (impacts everything)

### 3. Updating a CI Docker Image

**Scenario**: You need to add a new tool to the CI environment.

**Flow**:
```
docker-images/rise-ci/Dockerfile (change)
+ docker-images/rise-ci/Tag (bump version)
  ↓ Commit and push
  ↓
Jenkins image build pipeline triggers
  ↓ ~5-10 minutes
New image built and pushed to registry
  ↓
🛑 MANUAL STEP REQUIRED: Update Jenkins agent configuration
  ↓
Update jenkins-seed-jobs with new image tag
  ↓ Jenkins Seed Job runs
  ↓
New jobs use updated image
```

**Timing**: 15-30 minutes (including manual steps)

**Manual Steps**:
1. Wait for image build to complete
2. Update Jenkins agent definition in jenkins-seed-jobs
3. Commit and push agent config change
4. Wait for seed job to update agents

**Why manual?**: Prevents automatic rollout of untested CI images

### 4. Deploying a Service Update

**Scenario**: New version of rise-ui needs to be deployed.

**Flow**:
```
Service build completes (rise-ui)
  ↓
Jenkins pipeline updates manifest
  ↓
rise-k8s/qa/rise/rise-ui.yaml (image tag updated)
  ↓ Commit and push
  ↓
ArgoCD detects change (~60 second poll interval)
  ↓
ArgoCD syncs new manifest to cluster
  ↓ ~1-2 minutes
Service deployed with new image
```

**Timing**: 2-5 minutes from commit

**Notes**:
- Service deployments should always be done via the [rise-deploy Jenkins job](https://jenkins.qa.tools.ctct.io/job/rise/job/rise-deploy/) — never deploy manually
- ArgoCD sync policy determines if automatic or manual sync
- Health checks must pass before deployment is complete
- Rollback is available via ArgoCD UI or CLI

### 5. Adding a New Tool to Infrastructure

**Scenario**: You need to add a new observability tool to the cluster.

**Flow**:
```
argo-registry/infra-core-services/default-values/observability/new-tool.yaml (create)
+ argo-registry/infra-core-services/values-observability.yaml (add app definition)
  ↓ Commit to main
  ↓
ArgoCD detects change (~60 second poll interval)
  ↓
ArgoCD creates new application
  ↓
New tool chart installed
  ↓ ~2-5 minutes
Tool running in cluster
```

**Timing**: 3-7 minutes from commit

**Notes**:
- Test locally with `helm template` before committing
- Consider environment-specific values (QA vs Prod)
- Check ArgoCD UI for sync status

### 6. Terraform Infrastructure Change

Terraform changes use [Atlantis](./repository-relationships.md#what-is-atlantis) for automated plan/apply workflows.

**Scenario**: You need to update an AWS resource.

**Flow**:
```
terraform/aws/.../main.tf (change)
  ↓ Commit to branch
  ↓
Create PR
  ↓
🛑 WAIT: Atlantis automatically runs 'plan'
  ↓ ~2-5 minutes
Review plan output in PR comments
  ↓
🛑 MANUAL: Comment 'atlantis apply' on PR
  ↓
🛑 WAIT: Atlantis runs 'apply'
  ↓ ~2-10 minutes (depends on resources)
Resources created/updated in AWS
  ↓
🛑 MANUAL: Merge PR (only after apply succeeds)
  ↓
Main branch updated
```

**Timing**: 10-30 minutes (includes wait times)

**Critical Steps**:
1. **Wait** for plan to complete before commenting
2. **Review** plan output carefully
3. **Comment** `atlantis apply` (case sensitive)
4. **Wait** for apply to complete
5. **Merge** only after apply succeeds

**Notes**:
- NEVER merge before both plan AND apply succeed
- Atlantis uses locks to prevent concurrent applies
- Plan output shows exactly what will change

### 7. Updating Cloudflare Tunnel Configuration

**Scenario**: You need to add a new tunnel or update configuration.

**Flow**:
```
cloudflare-k8s/values-qa.yaml (change)
+ cloudflare-k8s/Chart.yaml (bump version)
  ↓ Commit to main
  ↓
ArgoCD detects change
  ↓
ArgoCD syncs updated chart
  ↓ ~2-3 minutes
Cloudflare tunnel pods restart with new config
```

**Timing**: 3-5 minutes from commit

**Notes**:
- Version bump is required (not automatic)
- Old pods are terminated gracefully
- Minimal downtime due to rolling update

## Cross-Repository Change Flows

### Flow 1: New Feature Deployment (End-to-End)

**Scenario**: Deploy a new feature to production.

```
1. Developer commits code to rise-ui
   ↓
2. GitHub PR created
   ↓
3. Jenkins build pipeline runs (jenkins-seed-jobs definition)
   ↓ Uses jenkins-library functions
   ↓ May use docker-images for CI
   ↓
4. Build produces Docker image
   ↓
5. Image pushed to registry
   ↓
6. Jenkins updates rise-k8s manifest (QA)
   ↓
7. ArgoCD syncs to QA cluster
   ↓ ~2-5 minutes
8. Feature runs in QA
   ↓
9. Testing/validation
   ↓
10. Promote manifest to stage (rise-k8s/stage/)
    ↓
11. ArgoCD syncs to Stage cluster
    ↓ ~2-5 minutes
12. Feature runs in Stage
    ↓
13. Validation
    ↓
14. Promote manifest to prod (rise-k8s/prod/)
    ↓
15. ArgoCD syncs to Prod cluster
    ↓ ~2-5 minutes
16. Feature runs in Production
```

**Total Time**: Minutes for code commit → QA, hours/days for QA → Prod (includes testing)

### Flow 2: Infrastructure and Service Co-deployment

**Scenario**: New service requires new AWS resources (RDS database).

```
1. Create Terraform config for RDS
   ↓
2. PR to terraform repo (target: qa)
   ↓
3. Atlantis plan runs
   ↓
4. Review and comment 'atlantis apply'
   ↓ ~10-20 minutes (RDS creation)
5. RDS database created
   ↓
6. Merge Terraform PR
   ↓
7. Create service configuration in argo-registry
   ↓ (Include database connection details)
   ↓
8. Commit to argo-registry/main
   ↓
9. ArgoCD creates service application
   ↓ ~2-5 minutes
10. Service deployed and connects to RDS
```

**Coordination Required**: Terraform must complete before service deployment

### Flow 3: Jenkins Pipeline Update with New CI Image

**Scenario**: Update pipeline to use new CI tool.

```
1. Add tool to docker-images/rise-ci/Dockerfile
   ↓
2. Bump docker-images/rise-ci/Tag
   ↓
3. Commit and push to main
   ↓
4. Jenkins builds new image
   ↓ ~5-10 minutes
5. New image tagged and pushed
   ↓
6. Update jenkins-seed-jobs agent config
   ↓ (Reference new image tag)
   ↓
7. Commit to jenkins-seed-jobs/main
   ↓
8. Jenkins Seed Job runs
   ↓ ~1-2 minutes
9. Agent configuration updated
   ↓
10. Update pipeline to use new tool (jenkins-library or Jenkinsfile)
    ↓
11. Commit to respective repo
    ↓ Immediate (jenkins-library) or ~1-2 min (jenkins-seed-jobs)
12. Next pipeline run uses new image and tool
```

**Total Time**: ~30 minutes (includes waits for builds and updates)

## Common Pitfalls

### Pitfall 1: Merging Terraform PR Before Apply

**Problem**: PR merged before Atlantis apply completes
**Result**: main branch doesn't reflect actual infrastructure state
**Prevention**: Always wait for both plan AND apply to succeed

### Pitfall 2: Breaking jenkins-library Change

**Problem**: Committing breaking change to jenkins-library
**Result**: All pipelines immediately affected
**Prevention**:
- Test changes thoroughly in a feature branch
- Consider versioning for major changes
- Coordinate with team before breaking changes

### Pitfall 3: Forgetting to Update Jenkins Agent

**Problem**: Updated docker-images but didn't update Jenkins agent config
**Result**: Jobs still use old image
**Prevention**: Always update both repos together

### Pitfall 4: Concurrent Terraform Applies

**Problem**: Multiple PRs trying to apply to same Terraform directory
**Result**: Atlantis locks prevent simultaneous applies, PRs get blocked
**Prevention**:
- Coordinate large infrastructure changes
- Use separate directories for independent changes
- Check for existing locks before starting work

### Pitfall 5: ArgoCD Sync Issues

**Problem**: Manifest syntax errors or misconfigurations
**Result**: ArgoCD can't sync, service not deployed
**Prevention**:
- Test manifests locally with `helm template` or `kubectl dry-run`
- Check ArgoCD UI for detailed error messages
- Use ArgoCD sync waves for dependencies

## Rollback Procedures

### Rolling Back a Service Deployment

**Quick rollback via rise-k8s**:
```bash
# Revert commit in rise-k8s
cd rise-k8s
git revert <commit-hash>
git push origin main

# ArgoCD syncs automatically (~1-2 minutes)
```

**Via ArgoCD UI**:
1. Navigate to application in ArgoCD
2. Click "History and Rollback"
3. Select previous revision
4. Click "Rollback"

### Rolling Back Infrastructure Changes

**Terraform rollback**:
```bash
# Revert the terraform change
cd terraform
git revert <commit-hash>
git push origin <branch>

# Create PR
# Wait for atlantis plan
# Comment 'atlantis apply'
# Wait for apply to complete
# Merge PR
```

**Note**: Some infrastructure changes can't be cleanly reverted (e.g., destroyed resources)

### Rolling Back Jenkins Configuration

**Pipeline definition rollback**:
```bash
cd jenkins-seed-jobs
git revert <commit-hash>
git push origin main

# Seed job runs automatically
```

**Library function rollback**:
```bash
cd jenkins-library
git revert <commit-hash>
git push origin main

# Changes immediate on next pipeline run
```

## Monitoring Change Propagation

### ArgoCD

Monitor deployments in ArgoCD UI:
- QA: https://argocd.qa.rise.ctct.io/
- Stage: https://argocd.stage.rise.ctct.io/
- Prod: https://argocd.prod.rise.ctct.io/

Check:
- Application sync status
- Last sync time
- Health status
- Sync operation details

### Jenkins

Monitor pipeline execution:
- QA: https://jenkins.qa.tools.ctct.io/
- Stage: https://jenkins.stage.tools.ctct.io/
- Prod: https://jenkins.prod.tools.ctct.io/

Check:
- Build status
- Console output
- Build history
- Seed job execution logs

### Atlantis

Monitor Terraform applies:
- QA: https://atlantis.qa.qed.ctct.io/

Check:
- PR comments for plan/apply output
- Atlantis UI for current locks
- Apply status and logs

### Grafana

Monitor system health:
- QA: https://grafana.qa.rise.ctct.io/
- Stage: https://grafana.stage.rise.ctct.io/
- Prod: https://grafana.prod.rise.ctct.io/

Check:
- Deployment metrics
- Error rates
- Service health
- Resource utilization

## Best Practices

### 1. Test Locally First

Before committing:
- **Terraform**: Run `terraform plan` locally
- **Helm/ArgoCD**: Run `helm template` to validate
- **Jenkins**: Test pipeline changes in a branch if possible

### 2. Use Feature Branches

- Create branches for experimental changes
- Test in QA before promoting
- Merge only after validation

### 3. Coordinate Large Changes

- Communicate with team before major updates
- Schedule infrastructure changes during low-traffic periods
- Have rollback plan ready

### 4. Monitor After Changes

- Watch ArgoCD sync status
- Check application logs
- Monitor metrics in Grafana
- Validate functionality

### 5. Document Unusual Changes

- Add comments to PRs explaining complex changes
- Update runbooks for new procedures
- Document dependencies between changes

## Additional Resources

- [Repository Relationships](./repository-relationships.md) - Detailed repo documentation
- [Common Operations](./common-operations.md) - Step-by-step operation guides
- [ArgoCD Documentation](https://argo-cd.readthedocs.io/)
- [Atlantis Documentation](https://www.runatlantis.io/docs/)

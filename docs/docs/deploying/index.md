---
title: Deploying
sidebar_position: 1
---

## Steps for deployment day:

:::note
All times are in EST.
:::

- Create an MR (Maintenance Request) story in Jira by cloning and updating the previous MR.

10:00 am:

- Jenkins will automatically cut a release candidate (ending in `rc-.1`) and deploy it to stage.
- If any critical fixes need to be added to the release after this point, they will need to be merged to both `main` and the respective `release/X.Y` branch. A new release candidate cut will automatically be created upon merging.

2:30 pm:

- Jenkins will automatically create the final cut (ending in `.0`) and deploy it to stage.

3:00 pm:

- Notify [#rise-release](https://constantcontact.enterprise.slack.com/archives/C080LLWS15K) and [#deploy-prod](https://constantcontact.enterprise.slack.com/archives/C01UM8JDRE3) Slack channels you are deploying by posting a message like `Deploying <MR story link> to production`
- Push official cuts to prod by running the Jenkins deploy job (see [Production](#production)). If you need to rollback, see [Canary Rollback](#canary-rollback).
- Confirm [Grafana logs](/pages/rise/rise-wiki/docs/observability/monitor)
- Validate prod is up
- Perform any Statsig changes
- Notify [#rise-release](https://constantcontact.enterprise.slack.com/archives/C080LLWS15K) and [#deploy-prod](https://constantcontact.enterprise.slack.com/archives/C01UM8JDRE3) Slack channels you are finished deploying. Please send a new message like `<MR story link> deploy to production complete`. Do not reply as a thread so that our stakeholders can receive a channel notification.
- Close your MR story

:::note
If the deploy must be skipped, follow the steps outlined under [Skipping deploys](#skipping-deploys).
:::

## Cutting the version

The Rise applications are built using [Jenkins](https://jenkins.qa.tools.ctct.io/) and follow the [Rise versioning strategy](development/versioning). To build a new release, open the [Jenkins Rise release job](https://jenkins.qa.tools.ctct.io/job/rise/job/rise-release/build), select the branch to build from, give it a tag and run a build. When building from main, you should always be building a release candidate (`-rc.X` suffix) and you should not push this directly to the production container registry.

![Rise Release: build a project](/img/deploy/build-from-main.png)

:::tip
To know what version tag to use, check the latest tags ([adapter](https://github.roving.com/rise/rise-adapter/tags), [gateway](https://github.roving.com/rise/rise-gateway/tags), [ui](https://github.roving.com/rise/rise-ui/tags)) and add 1 to the latest release candidate version.
:::

Once there is a stable release candidate, a build should be run from the tag to make an official release. In this case, the `-rc.X` suffix should be dropped and `CreateGithubRelease` should be checked.

![Rise Release: building a release](/img/deploy/build-from-tag.png)

## Deploying

:::warning
Deployments introduce change and instability into a system. It is critical that during the time of a deployment to be vigilant and observe the state of the application during the deployment. See the [monitoring](observability/monitor) instructions for more details.
:::

### Stage

:::tip[Remember]
Before deploying to stage, ensure you post in [#deploy-stage](https://constantcontact.enterprise.slack.com/archives/C01V20SN3BL) and [#rise-release](https://constantcontact.enterprise.slack.com/archives/C080LLWS15K) to keep everyone informed that a deploy is occurring.
:::

:::info[Links]

- [Jenkins Canary Job](https://jenkins.stage.tools.ctct.io/job/rise/job/rise-canary/build?delay=0sec)
- [Argo](https://argocd.stage.rise.ctct.io/applications)
  :::

To deploy a release to stage, launch the [Rise canary deploy job](https://jenkins.stage.tools.ctct.io/job/rise/job/rise-canary/build?delay=0sec) and the three versions (one version each for the ui, adapter, and gateway) you'd like to deploy. If you aren't able to locate the version that you cut, please select the `StageCharts` option, it allows you to view additional versions. Please only select `StageCharts` if you cannot find the version you are looking for.

![Rise Deploy: canary deploy to stage](/img/deploy/deploy-to-stage.png)

The Stage environment is setup to automatically sync with ArgoCD so the deploy will be available after the pipeline is complete. To see the running instance, checkout the [Stage ArgoCD rise adapter deployment](https://argocd.stage.rise.ctct.io/applications).

### Production

:::tip[Remember]
Before deploying to production, ensure you have the required [maintenance request](https://ctct.atlassian.net/jira/software/c/projects/MR/boards/144) or [#rush-change](https://constantcontact.enterprise.slack.com/archives/C03L18EKSMA) approvals. Ensure you post in [#deploy-prod](https://constantcontact.enterprise.slack.com/archives/C01UM8JDRE3) and [#rise-release](https://constantcontact.enterprise.slack.com/archives/C080LLWS15K) to keep everyone informed that a deploy is occurring.
:::

:::info[Links]

- [Jenkins Canary Job](https://jenkins.prod.tools.ctct.io/job/rise/job/rise-canary/build?delay=0sec)
- [Argo](https://argocd.prod.rise.ctct.io/applications)
  :::

To deploy a release to production, launch the [Rise canary deploy job](https://jenkins.prod.tools.ctct.io/job/rise/job/rise-canary/build?delay=0sec) just like stage and the three versions (one version each for the ui, adapter, and gateway) you'd like to deploy. If you aren't able to locate the version that you cut, please select the `StageCharts` option, it allows you to view additional versions. Please only select `StageCharts` if you cannot find the version you are looking for.

![Rise Deploy: canary deploy to production](/img/deploy/deploy-to-prod.png)

The canary deploy will automatically sync the deployment and shift traffic from the stable to the release version.

## Rolling back

In the event something goes wrong with a deployment due to a bug that was previously not present, the quickest way to fix the issue is to roll back to an older, stable version. This process can be done by simply following the deploy instructions for the desired end environment but selecting the older version.

### Canary rollback

A dedicated pipeline has not yet been defined. In the meantime, to quickly roll back a canary deployment, revert the ArgoCD state to the last successful state:

1. Stop the current canary deployment pipeline.
2. Open the last successful canary deployment.
3. In the Deploy Canary stage, replay the rise deploy jobs for rise-ui and rise-adapter.
4. In the Promoting Canary stage, replay the rise-gateway deploy pipeline.

![Canary Deploy Rollback Step 1](/img/deploy/canary-deploy-rollback-1.jpg)

![Canary Deploy Rollback Step 2](/img/deploy/canary-deploy-rollback-2.jpg)

### Emergency rollback

In the event of an emergency, when speed is a priority, we can use the [Emergency Restore job](https://jenkins.prod.tools.ctct.io/job/rise/job/rise-emergency-restore/build) to quickly revert the deployment to a known good state.

:::warning
Before running, make sure no canary deployments are running.
:::

- You must manually type in the version numbers for the rollback. Refer to the MR to find which version we should revert to.
- This job cannot be run at the same time as the canary pipeline, otherwise the canary job will eventually overwrite the revert. Abort any active canary builds before starting this job.

![Emergency Restore](/img/deploy/emergency-restore.jpg)


## Skipping deploys

If a deploy must be skipped (e.g., critical issues or other blockers unresolved by 5:00 pm), complete the following steps:

- Schedule a patch to be deployed the following morning, or schedule an investigation if needed.
- Notify the [#rise-release](https://constantcontact.enterprise.slack.com/archives/C080LLWS15K) Slack channel that the deploy will be skipped and include any planned next steps. 
  - For example: `Deploy <MR story link> will be skipped. Planning a patch deploy tomorrow morning.` 
  - Send a new message instead of replying in a thread so that our stakeholders can receive a channel notification.
- Close the MR story with a note that it was not deployed.

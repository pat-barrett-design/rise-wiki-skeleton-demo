---
title: Deploying
sidebar_position: 1
---

## Steps for deployment day:

10:00 am:

- Notify the [#rise-release](https://constantcontact.enterprise.slack.com/archives/C080LLWS15K) and [#deploy-stage](https://constantcontact.enterprise.slack.com/archives/C01V20SN3BL) Slack channels you are cutting and deploying by posting a message like `Cutting and deploying <MR story link> to stage`
- Cut deploys for related services
- Push cuts to stage by running the Jenkins deploy job
- Notify the [#rise-release](https://constantcontact.enterprise.slack.com/archives/C080LLWS15K) and [#deploy-stage](https://constantcontact.enterprise.slack.com/archives/C01V20SN3BL) Slack channels you have completed cutting and deploying. Please send a new message like `<MR story link> deploy to stage complete`. Do not reply as a thread so that our stakeholders can receive a channel notification.
- Notify the [#rise-qe](https://constantcontact.enterprise.slack.com/archives/C08HQGD4H5F) Slack channel that the new changes are now available on stage to be tested.

4:00 pm:

- Notify the [#rise-release](https://constantcontact.enterprise.slack.com/archives/C080LLWS15K) and [#deploy-stage](https://constantcontact.enterprise.slack.com/archives/C01V20SN3BL) Slack channels you are cutting and deploying by posting a message like `Deploying final version of <MR story link> to stage`
- Cut official releases version
- Push official cuts to stage by running the Jenkins deploy job
- Notify the [#rise-release](https://constantcontact.enterprise.slack.com/archives/C080LLWS15K) and [#deploy-stage](https://constantcontact.enterprise.slack.com/archives/C01V20SN3BL) Slack channels you are cutting and deploying. Please send a new message like `<MR story link> deploy to stage complete`. Do not reply as a thread so that our stakeholders can receive a channel notification.

9:00 pm:

- Notify [#rise-release](https://constantcontact.enterprise.slack.com/archives/C080LLWS15K) and [#deploy-prod](https://constantcontact.enterprise.slack.com/archives/C01UM8JDRE3) Slack channels you are deploying by posting a message like `Deploying <MR story link> to production`
- Push official cuts to prod by running the Jenkins deploy job (if you need to rollback, see [Canary Rollback](#canary-rollback))
- Confirm Grafana logs
- Validate prod is up
- Perform any Statsig changes
- Notify [#rise-release](https://constantcontact.enterprise.slack.com/archives/C080LLWS15K) and [#deploy-prod](https://constantcontact.enterprise.slack.com/archives/C01UM8JDRE3) Slack channels you are finished deploying. Please send a new message like `<MR story link> deploy to production complete`. Do not reply as a thread so that our stakeholders can receive a channel notification.
- Close your MR story

## Cutting the version

The Rise applications are built using [Jenkins](https://jenkins.qa.tools.ctct.io/) and follow the [Rise versioning strategy](development/versioning). To build a new release, open the [Jenkins Rise release job](https://jenkins.qa.tools.ctct.io/job/rise/job/rise-release/), select the branch to build from, give it a tag and run a build. When building from main, you should always be building a release candidate (`-rc.X` suffix) and you should not push this directly to the production container registry.

![Rise Release: build a project](/img/deploy/build-from-main.png)

:::tip
To know what version tag to use, check the latest tags ([adapter](https://github.roving.com/rise/rise-adapter/tags), [gateway](https://github.roving.com/rise/rise-gateway/tags), [ui](https://github.roving.com/rise/rise-ui/tags)) and add 1 to the latest release candidate version.
:::

Once there is a stable release candidate, a build should be run from the tag to make an official release. In this case, the `-rc.X` suffix should be dropped and the `CreateGithubRelease` and `PushToProdEcr` commands should be run.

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

- [Jenkins](https://jenkins.stage.tools.ctct.io/job/rise/job/rise-deploy/)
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

- [Jenkins](https://jenkins.prod.tools.ctct.io/job/rise/job/rise-deploy/)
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

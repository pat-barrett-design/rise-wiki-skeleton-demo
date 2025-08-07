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
- Switch your context to prod by running `kubectl config use-context ctct-rise-prod` in your terminal
- Push official cuts to prod by running the Jenkins deploy job
- Check the ArgoCD deployment is in "Suspended" mode
- Bring up the Argo Rollout dashboard by running `kubectl argo rollouts dashboard` in your terminal
- Perform the Argo Rollout synchronously
- Confirm Grafana logs
- Validate prod is up
- Perform any Statsig changes
- Notify [#rise-release](https://constantcontact.enterprise.slack.com/archives/C080LLWS15K) and [#deploy-prod](https://constantcontact.enterprise.slack.com/archives/C01UM8JDRE3) Slack channels you are finished deploying. Please send a new message like `<MR story link> deploy to production complete`. Do not reply as a thread so that our stakeholders can receive a channel notification.
- Switch your context back to QA by running `kubectl config use-context ctct-rise-qa` in your terminal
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

There are two options to deploy:
1. Regular deploy: To deploy a release to stage, launch the [Rise deploy job](https://jenkins.stage.tools.ctct.io/job/rise/job/rise-deploy/) selecting the app you wish to deploy as the `project`, and your desired version as the `version`. If you aren't able to locate the version that you cut, please select the `StageCharts` option, it allows you to view additional versions. Please only select `StageCharts` if you cannot find the version you are looking for.
2. Canary deploy: To deploy a release to stage, launch the [Rise canary deploy job](https://jenkins.stage.tools.ctct.io/job/rise/job/rise-canary/build?delay=0sec) and the three versions (one version each for the ui, adapter, and gateway) you'd like to deploy. If you aren't able to locate the version that you cut, please select the `StageCharts` option, it allows you to view additional versions. Please only select `StageCharts` if you cannot find the version you are looking for.

![Rise Deploy: deploying the adapter to QA](/img/deploy/deploy-to-qa.png)

The Stage environment is setup to automatically sync with ArgoCD so the deploy will be available after the pipeline is complete. To see the running instance, checkout the [Stage ArgoCD rise adapter deployment](https://argocd.stage.rise.ctct.io/applications).

### Production

:::tip[Remember]
Before deploying to production, ensure you have the required [maintenance request](https://ctct.atlassian.net/jira/software/c/projects/MR/boards/144) or [#rush-change](https://constantcontact.enterprise.slack.com/archives/C03L18EKSMA) approvals. Ensure you post in [#deploy-prod](https://constantcontact.enterprise.slack.com/archives/C01UM8JDRE3) and [#rise-release](https://constantcontact.enterprise.slack.com/archives/C080LLWS15K) to keep everyone informed that a deploy is occurring.
:::

:::info[Links]

- [Jenkins](https://jenkins.prod.tools.ctct.io/job/rise/job/rise-deploy/)
- [Argo](https://argocd.prod.rise.ctct.io/applications)
  :::

Deploying to production uses the same deployment process as QA and Stage except it does not automatically sync so it requires a few extra steps to complete the rollout in ArgoCD.

Follow these steps in order to achieve the smallest amount of down time.

##### Running the deploy job

Start by deploying the target version using the [Jenkins deploy job](https://jenkins.prod.tools.ctct.io/job/rise/job/rise-deploy/). Using the same instructions we followed for [stage](#stage)

![Rise Deploy: deploying an application to production](/img/deploy/deploy-to-prod.png)

Wait for the `Update rise-k8s repo` step to complete before moving on. If the row completes but turns yellow and the last step has an "Unstable Build" status this is okay and you can still proceed to the next step.

#### Sync ArgoCD

Go to the [ArgoCD deployment](https://argocd.prod.rise.ctct.io/applications) for the repos you are deploying and run "Sync" on them.

If you are deploying rise-ui or rise-adapter the app health will be "Suspended" which means you can go on to the next step.

For the other repos you should see the app health as "Healthy" which means the deploy is complete.

![Rise Deploy: sync the application](/img/deploy/argo-rise-ui.png)

##### Argo Rollouts (Blue Green Deploy)

Both the `rise-ui` and `rise-adapter` use a [Blue Green deployment strategy](https://argo-rollouts.readthedocs.io/en/stable/features/bluegreen/). This means that they will spin up all the new versions of the application and require you to manually promote the version to the next release for the deploy to be completed. In order to complete the deployment, you need to promote the rollout using the rollout dashboard.

:::tip[Accessing argo rollouts]
To access the production ArgoCD rollouts dashboard, set your local kubernetes configuration to point to `ctct-rise-prod` and then run the following command to activate the dashboard locally at http://localhost:3100/rollouts/

```sh
kubectl config use-context ctct-rise-prod
kubectl argo rollouts dashboard
```

If you do not have this command installed, you can install it with this command

```sh
brew install argoproj/tap/kubectl-argo-rollouts
```

:::

For each application you want to promote, you will need to follow the steps below.

**1. Open the rollout dashboard for the application.**

![Rise Deploy: rollout dashboard](/img/deploy/pre-blue-green.png)

This dashboard will show green pods on both the latest version you just synced and the past version. In order to start the blue/green deploy you will want to click the `promote` button.

**2. Click "Promote"**

If you do not see the process start (you can tell when the old version does not recieve a timer) then you should refresh and try the promote again. Please try this a few times if release does not kick off, the button is sticky and does not always kick off when selected.

![Rise Deploy: rollout promote](/img/deploy/promote.png)

**3. Wait for the timer to finish**

Once this happens you will see the pods beginning to switch over.

![Rise Deploy: mid rollout promote](/img/deploy/mid-promote.png)

**4. Wait for all the pods to switch over**

This means the blue green deploy is now finished.

![Rise Deploy: finished rollout promote](/img/deploy/finished-promote.png)

**5. Check that argo is now healthy**

Go back to the [ArgoCD deployment](https://argocd.prod.rise.ctct.io/applications) and confirm that the app health is now "Healthy"

## Rolling back

In the event something goes wrong with a deployment due to a bug that was previously not present, the quickest way to fix the issue is to roll back to an older, stable version. This process can be done by simply following the deploy instructions for the desired end environment but selecting the older version.

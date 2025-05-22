---
title: Deploying
sidebar_position: 1
---

## An Overview of the Order of Steps
10:00 am: 
- Notify the [#rise-release](https://constantcontact.enterprise.slack.com/archives/C080LLWS15K) and [#deploy-stage](https://constantcontact.enterprise.slack.com/archives/C01V20SN3BL) Slack channels you are cutting and deploying
- Cut deploys for related services
- Push cuts to stage by running the Jenkins deploy job
- Notify the [#rise-release](https://constantcontact.enterprise.slack.com/archives/C080LLWS15K) and [#deploy-stage](https://constantcontact.enterprise.slack.com/archives/C01V20SN3BL) Slack channels you have completed cutting and deploying

4:00 pm:
- Notify the [#rise-release](https://constantcontact.enterprise.slack.com/archives/C080LLWS15K) and [#deploy-stage](https://constantcontact.enterprise.slack.com/archives/C01V20SN3BL) Slack channels you are cutting and deploying
- Cut official releases version
- Push official cuts to stage by running the Jenkins deploy job
- Notify the [#rise-release](https://constantcontact.enterprise.slack.com/archives/C080LLWS15K) and [#deploy-stage](https://constantcontact.enterprise.slack.com/archives/C01V20SN3BL) Slack channels you are cutting and deploying

9:00 pm:
- Notify [#rise-release](https://constantcontact.enterprise.slack.com/archives/C080LLWS15K) and [#deploy-prod](https://constantcontact.enterprise.slack.com/archives/C01UM8JDRE3) Slack channels you are deploying
- Switch your context to prod by running `kubectl config use-context ctct-rise-prod` in your terminal
- Push official cuts to prod by running the Jenkins deploy job
- Check the ArgoCD deployment is in "Suspended" mode
- Bring up the Argo Rollout dashboard by running `kubectl argo rollouts dashboard` in your terminal
- Perform the Argo Rollout synchronously
- Confirm Grafana logs
- Validate prod is up
- Perform any Statsig changes
- Notify [#rise-release](https://constantcontact.enterprise.slack.com/archives/C080LLWS15K) and [#deploy-prod](https://constantcontact.enterprise.slack.com/archives/C01UM8JDRE3) Slack channels you are finished deploying
- Switch your context back to QA by running `kubectl config use-context ctct-rise-qa` in your terminal
- Close your MR story

## Building

The Rise applications are built using [Jenkins](https://jenkins.qa.tools.ctct.io/) and follow the [Rise versioning strategy](development/versioning). To build a new release, open the [Jenkins Rise release job](https://jenkins.qa.tools.ctct.io/job/rise/job/rise-release/), select the branch to build from, give it a tag and run a build. When building from main, you should always be building a release candidate (`-rc.X` suffix) and you should not push this directly to the production container registry.

![Rise Release: build a project](/img/deploy/build-from-main.png)

:::tip
To know what version tag to use, check the latest tags ([adapter](https://github.roving.com/rise/rise-adapter/tags), [gateway](https://github.roving.com/rise/rise-gateway/tags), [ui](https://github.roving.com/rise/rise-ui/tags)) and add 1 to the latest release candidate version.
:::

Once there is a stable release candidate, a build should be run from the tag to make an official release. In this case, the `-rc.X` suffix should be dropped and the `CreateGithubRelease` and `PushToProdEcr` commands should be run.

![Rise Release: building a release](/img/deploy/build-from-tag.png)

## Deploying

:::info
Deployments introduce change and instability into a system. It is critical that during the time of a deployment to be vigilant and observe the state of the application during the deployment. See the [monitoring](observability/monitor) instructions for more details.
:::

Deploying

### QA and Stage

:::info
Before deploying to stage, ensure you post in [#deploy-stage](https://constantcontact.enterprise.slack.com/archives/C01V20SN3BL) and [#rise-release](https://constantcontact.enterprise.slack.com/archives/C080LLWS15K) to keep everyone informed that a deploy is occurring.
:::

:::important
Here are the important links:
* QA
  * [Jenkins](https://jenkins.qa.tools.ctct.io/job/rise/job/rise-deploy/)
  * [Argo](https://argocd.qa.rise.ctct.io/applications)
* Stage
  * [Jenkins](https://jenkins.stage.tools.ctct.io/job/rise/job/rise-deploy/)
  * [Argo](https://argocd.stage.rise.ctct.io/applications)
:::

:::tip
QA will deploy automatically on merge to main so you should rarely need to use this section
:::

To deploy a release to stage or qa, launch the [Rise deploy job](https://jenkins.qa.tools.ctct.io/job/rise/job/rise-deploy/) selecting the app you wish to deploy as the `project`, and your desired version as the `version`. If you aren't able to locate the version that you cut, please select the `StageCharts` option, it allows you to view additional versions. Please only select `StageCharts` if you cannot find the version you are looking for.

![Rise Deploy: deploying the adapter to QA](/img/deploy/deploy-to-qa.png)

The QA and Stage environment are setup to automatically sync with ArgoCD so the deploy will be available after the pipeline is complete. To see the running instance, checkout the [QA ArgoCD rise adapter deployment](https://argocd.qa.rise.ctct.io/applications) or the [Stage ArgoCD rise adapter deployment](https://argocd.stage.rise.ctct.io/applications)


### Production

:::info
Before deploying to production, ensure you have the required [maintenance request](https://ctct.atlassian.net/jira/software/c/projects/MR/boards/144) or [#rush-change](https://constantcontact.enterprise.slack.com/archives/C03L18EKSMA) approvals. Ensure you post in [#deploy-prod](https://constantcontact.enterprise.slack.com/archives/C01UM8JDRE3) and [#rise-release](https://constantcontact.enterprise.slack.com/archives/C080LLWS15K) to keep everyone informed that a deploy is occurring.
:::

Deploying to stage and production uses the same process with different links. Before deploying to production, release deploys jobs are found in the following links:

:::important
Here are the important links:
* Production
  * [Jenkins](https://jenkins.prod.tools.ctct.io/job/rise/job/rise-deploy/)
  * [Argo](https://argocd.prod.rise.ctct.io/applications)
:::

Deploying to production uses the same deployment job as QA except it does not automatically sync so it requires a few extra steps to complete the rollout in ArgoCD.

Follow these steps in order to achieve the smallest amount of down time.

#### Running the deploy job

Start by deploying the target version using the [Jenkins deploy job](https://jenkins.prod.tools.ctct.io/job/rise/job/rise-deploy/). Set the project to be the target application you are deploying. The environment field will already be filled in with the current environment you are running on (for Jenkins on stage, it will be stage, for Jenkins in production, it will be prod). Lastly, select the version you want to deploy. These versions are pulled from the available versions in Artifactory based on what versions have been released. After changing the application name, it may take a moment to update the versions list. If you aren't able to locate the version that you cut, please select the `StageCharts` option, it allows you to view additional versions. Please only select `StageCharts` if you cannot find the version you are looking for.

Please wait for the `Update rise-k8s repo` job to complete before moving onto the next step (the third `Check Deployment` step will monitor the deployment). If the row completes but turns yellow and the last step has an "Unstable Build" status this is okay and you can still proceed to the next step.

![Rise Deploy: deploying an application to production](/img/deploy/deploy-to-prod.png)

The final step is to sync the ArgoCD deployment for the [`rise-ui` deployment](https://argocd.prod.rise.ctct.io/applications/rise-ui). Ensure that the step is "Suspended" before continuing with the Blue/Green deployment.

![Rise Deploy: sync the application](/img/deploy/argo-rise-ui.png)

The application deploy is complete when the deployment returns to a healthy state. If you are deploying the `rise-ui` or `rise-adapter` there is 1 more step.

##### Argo Rollouts

Both the `rise-ui` and `rise-adapter` use a [Blue Green deployment strategy](https://argo-rollouts.readthedocs.io/en/stable/features/bluegreen/). This means that they will spin up all the new versions of the application and require you to manually promote the version to the next release for the deploy to be completed. In order to complete the deployment, you need to promote the rollout using the rollout dashboard.

* [QA rollout dashboard](https://argo-rollouts.qa.rise.ctct.io/rollouts/)
* [Stage rollout dashboard](https://argo-rollouts.stage.rise.ctct.io/rollouts/)
* [Production rollout dashboard that is run locally](http://localhost:3100/rollouts/)

:::important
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

First, open the application dashboard.

![Rise Deploy: rollout dashboard](/img/deploy/pre-blue-green.png)

This dashboard will show green pods on both the latest version you just synced and the past version. In order to start the blue/green deploy you will want to click the `promote` button. If you do not see the process start (you can tell when the old version does not recieve a timer) then you should refresh and try the promote again. Please try this a few times if release does not kick off, the button is sticky and does not always kick off when selected.

![Rise Deploy: rollout promote](/img/deploy/promote.png)

This will start a timer on the old version. Once that timer has run out you will see the pods start to switch over.

![Rise Deploy: mid rollout promote](/img/deploy/mid-promote.png)

The deploy is complete when all the pods have moved from the old version to the new version.

![Rise Deploy: finished rollout promote](/img/deploy/finished-promote.png)

### Final Steps
1. Check the Grafana logs to ensure we have not introduced any new problems. Please monitor the next few minutes.
2. Change any Statsig settings.
3. Log into the website and ensure the website is still running.
4. Switch your context back to QA so you don't accidentally delete production when you test your local code.
5. Post in the rise-release and deploy-prod Slack channels that the deploy is complete.
6. Close your MR story.

### Rolling back

In the event something goes wrong with a deployment due to a bug that was previously not present, the quickest way to fix the issue is to roll back to an older, stable version. This process can be done by simply following the deploy instructions for the desired end environment but selecting the older version. If the older version was already deployed previously, you do not need to copy any charts to production as they will already be present.

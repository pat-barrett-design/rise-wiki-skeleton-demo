---
title: Deploying
sidebar_position: 1
---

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

### QA

:::tip
QA will deploy automatically on merge to main so you should rarely need to use this section
:::

To deploy a release to stage (L1), launch the [Rise deploy job](https://jenkins.qa.tools.ctct.io/job/rise/job/rise-deploy/) selecting the app you wish to deploy as the `project`, and your desired version as the `version`.

![Rise Deploy: deploying the adapter to QA](/img/deploy/deploy-to-qa.png)

The QA environment is setup to automatically sync with ArgoCD so the deploy will be available after the pipeline is complete. To see the running instance, checkout the [ArgoCD rise adapter deployment](https://argocd.qa.rise.ctct.io/applications)


### Stage & Production

Deploying to stage and production uses the same process with different links. Before deploying to production, release deploys are

:::important
Here are the important links:

* Stage
  * [Jenkins](https://jenkins.stage.tools.ctct.io/job/rise/job/rise-deploy/)
  * [Argo](https://argocd.stage.rise.ctct.io/applications)
* Production
  * [Jenkins](https://jenkins.prod.tools.ctct.io/job/rise/job/rise-deploy/)
  * [Argo](https://argocd.prod.rise.ctct.io/applications)
:::

Deploying to production uses the same deployment job as QA except it does not automatically sync so it requires a few extra steps to complete the rollout in ArgoCD.

:::info
Before deploying to production, ensure you have the required [maintenance request](https://ctct.atlassian.net/jira/software/c/projects/MR/boards/144) or [#rush-change](https://constantcontact.enterprise.slack.com/archives/C03L18EKSMA) approvals. Ensure you post in [#deploy-prod](https://constantcontact.enterprise.slack.com/archives/C01UM8JDRE3) and [#rise-release](https://constantcontact.enterprise.slack.com/archives/C080LLWS15K) to keep everyone informed that a deploy is occurring.
:::

Follow these steps in order to achieve the smallest amount of down time.

#### Running the deploy job

:::important
All of the links in this guide point to stage URLs. You can substitute the link in the environment to be `prod` instead of `stage` to deploy to production. The steps are the same in both cases
:::

Start by deploying the target version using the [Jenkins deploy job](https://jenkins.stage.tools.ctct.io/job/rise/job/rise-deploy/). Set the project to be the target application you are deploying. The environment field will already be filled in with the current environment you are running on (for Jenkins on stage, it will be stage, for Jenkins in production, it will be prod). Lastly, select the version you want to deploy. These versions are pulled from the available versions in Artifactory based on what versions have been released. After changing the application name, it may take a moment to update the versions list.

![Rise Deploy: deploying an application to production](/img/deploy/deploy-to-prod.png)

Next, go to the `rise-services` job in [ArgoCD](https://argocd.stage.rise.ctct.io/applications/rise-services) and click "Refresh". This will update the manifest for all Rise services.

![Rise Deploy: refresh rise services](/img/deploy/argo-services.png)

The final step is to sync the ArgoCD deployment for the [`rise-ui-svc` deployment](https://argocd.stage.rise.ctct.io/applications/rise-ui-svc). The job should say "Out of sync" at this point. You now just need to click "Sync" to actually deploy the new version.

![Rise Deploy: sync the application](/img/deploy/argo-rise-ui.png)

The application deploy is complete when the deployment returns to a healthy state. If you are deploying the `rise-ui` or `rise-adapter` there is 1 more step.

##### Argo Rollouts

Both the `rise-ui` and `rise-adapter` use a [Blue Green deployment strategy](https://argo-rollouts.readthedocs.io/en/stable/features/bluegreen/). This means that they will spin up all the new versions of the application and require you to manually promote the version to the next release for the deploy to be completed. In order to complete the deployment, you need to promote the rollout using the rollout dashboard.

* [QA rollout dashboard](https://argo-rollouts.qa.rise.ctct.io/rollouts/)
* [Stage rollout dashboard](https://argo-rollouts.stage.rise.ctct.io/rollouts/)
* Production rollout dashboard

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

This dashboard will show green pods on both the latest version you just synced and the past version. In order to start the blue/green deploy you will want to click the `promote` button.

![Rise Deploy: rollout promote](/img/deploy/promote.png)

This will start a timer on the old version. Once that timer has run out you will see the pods start to switch over.

![Rise Deploy: mid rollout promote](/img/deploy/mid-promote.png)

The deploy is complete when all the pods have moved from the old version to the new version.

![Rise Deploy: finished rollout promote](/img/deploy/finished-promote.png)

### Rolling back

In the event something goes wrong with a deployment due to a bug that was previously not present, the quickest way to fix the issue is to roll back to an older, stable version. This process can be done by simply following the deploy instructions for the desired end environment but selecting the older version. If the older version was already deployed previously, you do not need to copy any charts to production as they will already be present.

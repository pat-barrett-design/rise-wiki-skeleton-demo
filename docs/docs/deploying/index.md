---
title: Deploying
sidebar_position: 1
---

## Building

The Rise Adapter is built using [Jenkins](https://jenkins.qa.qed.ctct.io/) and follows the [Rise versioning strategy](development/versioning). To build a new release, open the [Jenkins Rise release job](https://jenkins.qa.qed.ctct.io/job/rise/job/rise-release), select the branch to build from, give it a tag and run a build. When building from main, you should always be building a release candidate (`-rc.X` suffix) and you should not push this directly to the production container registry.

![Rise Release: build the adapter](/img/rise-adapter/build-from-main.png)

:::tip
To know what version tag to use, check the latest tags ([adapter](https://github.roving.com/rise/rise-adapter/tags), [gateway](https://github.roving.com/rise/rise-gateway/tags), [ui](https://github.roving.com/rise/rise-ui/tags)) and add 1 to the latest release candidate version.
:::

Once there is a stable release candidate, a build should be run from the tag to make an official release. In this case, the `-rc.X` suffix should be dropped and the `CreateGithubRelease` and `PushToProdEcr` commands should be run.

![Rise Release: building a release](/img/rise-adapter/build-from-tag.png)

### Pushing charts to production

:::warning
Pushing charts to production is currently a manual process and requires direct access to the production cluster. Please exercise caution when performing this task. If you are uncertain, please reach out to [Matt Maynes](https://constantcontact.enterprise.slack.com/archives/D06GTSGDHE3) for assistance.
:::

The process of pushing a chart from Jenkins into production is a temporary solution while we do not have a development cluster. The process requires pulling a built chart from the QA [Chart Museum](https://chartmuseum.com/) and pushing the chart to production Chart Museum.

:::info
This process requires the following two helm repositories to be configured. First run a port forward of the production chart museum in the background

```sh
kubectl port-forward svc/chartmuseum -n chartmuseum 7052:8385 --context rise-prod
```

Then add the two repositories

```sh
helm repo add rise-qa https://chartmuseum.qa.qed.ctct.io
helm repo add rise-prod http://localhost:7052
```

You should now have two repos

```sh
$ helm repo list
NAME            URL
rise-qa         https://chartmuseum.qa.qed.ctct.io
rise-prod       http://localhost:7052
```

:::

To publish a chart to production, you first need a port forward running to the production chart museum in the background.

```sh
kubectl port-forward svc/chartmuseum -n chartmuseum 7052:8385 --context rise-prod
```

Update the version in the following script with the version you just created and replace the `APP` with the app you are publishing (`rise-adapter`, `rise-ui`, `rise-gateway`). Then run the following steps to publish.

```sh
version="0.5.0"
helm repo update
helm fetch rise-qa/APP --version "$version"
helm cm-push "APP-$version.tgz" rise-prod
```

## Deploying

:::info
Deployments introduce change and instability into a system. It is critical that during the time of a deployment to be vigilent and observe the state of the application during the deployment. See the [monitoring](observability/monitor) instructions for more details.
:::

### QA

:::tip
QA will deploy automatically on merge to main so you should rarely need to use this section
:::

To deploy a release to stage (L1), launch the [Rise deploy job](https://jenkins.qa.qed.ctct.io/job/rise/job/rise-deploy/) selecting the app you wish to deploy as the `project`, `qa` as the `environment` and your desired version as the `version`.

![Rise Deploy: deploying the adapter to QA](/img/rise-adapter/deploy-to-qa.png)

The stage environment is setup to automatically sync with ArgoCD so the deploy will be available after the pipeline is complete. To see the running instance, checkout the [ArgoCD rise adapter deployment](https://argocd.qa.qed.ctct.io/applications/rise-adapter-svc)

:::note
For access to the QA ArgoCD cluster, you can use the shared admin username and password below:

- Username: `qed-qa`
- Password: `8QcaKVZc`
  :::

### Stage

:::warning
There is currently no stage environment configured for Rise. This is a work in progress. Check back later for updates.
:::

### Production

Deploying to production uses the same deployment job as QA except it does not automatically sync so it requires a few extra steps to complete the rollout in ArgoCD.

:::info
Before deploying to production, ensure you have the required [maintenance request](https://ctct.atlassian.net/jira/software/c/projects/MR/boards/144) or [#rush-change](https://constantcontact.enterprise.slack.com/archives/C03L18EKSMA) approvals. Ensure you post in [#deploy-prod](https://constantcontact.enterprise.slack.com/archives/C01UM8JDRE3) and [#rise-release](https://constantcontact.enterprise.slack.com/archives/C080LLWS15K) to keep everyone informed that a deploy is occurring.
:::

:::warning
Only non-release candidates should be deployed to production and an extra chart synchronization step is currently required. This process currently requires access to the production Kubernetes cluster so that you can push charts. See the [pushing charts to production](#pushing-charts-to-production) section above for more details.
:::

Follow these steps in order to achieve the smallest amount of down time.

#### Gateway

Start by deploying the target version using the [Jenkins deploy job](https://jenkins.qa.qed.ctct.io/job/rise/job/rise-deploy/). Set the project to be `rise-gateway`, the environment to `prod` and the version to be the desired version.

![Rise Deploy: deploying the Gateway to production](/img/rise-gateway/deploy-to-prod.png)

:::tip
Access to ArgoCD is restricted. Please reach out to [Matt Maynes](https://constantcontact.enterprise.slack.com/archives/D06GTSGDHE3) if you need to deploy to production.
:::

Next, go to the `rise-services` job in [ArgoCD](https://argocd.prod.rise.ctct.io/applications/rise-services) and click "Refresh". This will update the manifest for the `rise-gateway-svc` job with the version you are intending to deploy.

![Rise Deploy: refresh rise services](/img/deploy/argo-services.png)

The final step is to sync the ArgoCD deployment for the [`rise-gateway-svc` deployment](https://argocd.prod.rise.ctct.io/applications/rise-gateway-svc). The job should say "Out of sync" at this point. You now just need to click "Sync" to actually deploy the new version.

![Rise Deploy: sync the rise Gateway](/img/deploy/argo-rise-gateway.png)

The rise-gateway deploy is complete when the deployment returns to a healthy state.

#### UI

Start by deploying the target version using the [Jenkins deploy job](https://jenkins.qa.qed.ctct.io/job/rise/job/rise-deploy/). Set the project to be `rise-ui`, the environment to `prod` and the version to be the desired version.

![Rise Deploy: deploying the UI to production](/img/rise-ui/deploy-to-prod.png)

Next, go to the `rise-services` job in [ArgoCD](https://argocd.prod.rise.ctct.io/applications/rise-services) and click "Refresh". This will update the manifest for the `rise-ui-svc` job with the version you are intending to deploy.

![Rise Deploy: refresh rise services](/img/deploy/argo-services.png)

Next, sync the ArgoCD deployment for the [`rise-ui-svc` deployment](https://argocd.prod.rise.ctct.io/applications/rise-ui-svc). The job should say "Out of sync" at this point. You now just need to click "Sync" to actually deploy the new version.

![Rise Deploy: sync the rise UI](/img/deploy/argo-rise-ui.png)

The final step is to do the blue/green deploy of the ui. In your console you will need to run the following commands while signed into AWS

```sh
kubectl config use-context rise-prod
kubectl argo rollouts dashboard
```

This will launch a dashboard at http://localhost:3100/rollouts/rollout/rise/rise-ui

![Rise Deploy: rollout dashboard](/img/deploy/pre-blue-green.png)

This dashboard will show green pods on both the latest version you just synced and the past version. In order to start the blue/green deploy you will want to click the `promote` button.

![Rise Deploy: rollout promote](/img/deploy/promote.png)

This will start a timer on the old version. Once that timer has run out you will see the pods start to switch over.

![Rise Deploy: mid rollout promote](/img/deploy/mid-promote.png)

The rise-ui deploy is complete when all the pods have moved from the old version to the new version.

![Rise Deploy: finished rollout promote](/img/deploy/finished-promote.png)

#### Adapter

Start by deploying the target version using the [Jenkins deploy job](https://jenkins.qa.qed.ctct.io/job/rise/job/rise-deploy/). Set the project to be `rise-adapter`, the environment to `prod` and the version to be the desired version.

![Rise Deploy: deploying the adapter to production](/img/rise-adapter/deploy-to-prod.png)

Next, go to the `rise-services` job in [ArgoCD](https://argocd.prod.rise.ctct.io/applications/rise-services) and click "Refresh". This will update the manifest for the `rise-adapter-svc` job with the version you are intending to deploy.

![Rise Deploy: refresh rise services](/img/deploy/argo-services.png)

The final step is to sync the ArgoCD deployment for the [`rise-adapter-svc` deployment](https://argocd.prod.rise.ctct.io/applications/rise-adapter-svc). The job should say "Out of sync" at this point. You now just need to click "Sync" to actually deploy the new version.

![Rise Deploy: sync the rise adapter](/img/deploy/argo-rise-adapter.png)

The rise-adapter deploy is complete when the deployment returns to a healthy state.

### Rolling back

In the event something goes wrong with a deployment due to a bug that was previsouly not present, the quickest way to fix the issue is to roll back to an older, stable version. This process can be done by simply following the deploy instructions for the desired end environment but selecting the older version. If the older version was already deployed previously, you do not need to copy any charts to production as they will already be present.

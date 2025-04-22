---
title: Setup
sidebar_position: 2
---

All services in the [Rise project](https://github.roving.com/rise) run in Kubernetes as Docker containers. Most development activities can be performed locally according to the instructions in the README of the corresponding repository. However, in some cases you may need to access the remote deployments for testing or debugging.

## Setup

### Google groups

In order to access any of the shared infrastructure, you must be added to these groups:

- [aws-sso-provisioning@constantcontact.com](https://groups.google.com/a/constantcontact.com/g/aws-sso-provisioning)
    - Request access in the [#help-cloudteam](https://constantcontact.enterprise.slack.com/archives/C02A6R4BZLK) Slack channel
- [aws-qed-team@constantcontact.com](https://groups.google.com/a/constantcontact.com/g/aws-qed-team)
    - Request access in the [#rise-dev](https://constantcontact.enterprise.slack.com/archives/C07N09S3KFS) Slack channel

:::tip
Do this first, since it will take ~2 hours to sync.
:::

### Dependencies

Rise components are designed to be cloud first and run in containers. You will need Docker and Kubernetes tools to build and test these components. Below is a list of dependencies you need to install to fully develop in Rise.

- [Homebrew for macOS](https://brew.sh/)
- [Docker](https://www.docker.com/)

  :::info
  We do not have a Docker Desktop license so a third-party container engine is required. We recommend [colima](https://github.com/abiosoft/colima) but [Rancher](https://ranchermanager.docs.rancher.com/) is also an option.
  :::

  - Run the following:

    ```
    brew install docker docker-compose docker-credential-helper colima
    ```

  - Make sure your credsStore is set to ‘osxkeychain’ in `~/.docker/config.json`

    ```
    {
      "auths": {
        "artifactory.roving.com": {}
      },
      "credsStore": "osxkeychain", <--- fix this!
      "currentContext": "colima"
    }
    ```

  - For more details, see the [Confluence guide](https://ctct.atlassian.net/wiki/spaces/ProdDel/pages/11542823005/Replacing+Docker+Desktop+with+Lima+and+Colima)

- [kubectl](https://kubernetes.io/docs/reference/kubectl/)
  ```
  brew install kubectl
  ```

- [helm](https://helm.sh/)
  ```
  brew install helm
  ```

- [azure-cli](https://learn.microsoft.com/en-us/cli/azure/)
  ```
  brew install azure-cli
  ```

- [kube-login](https://azure.github.io/kubelogin/install.html)
  ```
  brew install Azure/kubelogin/kubelogin
  ```


### EKS authentication

To access the Kubernetes clusters that Rise runs on, you need to first setup the required authentication commands.

Start by downloading [`kube-config.yaml`](/assets/kube-config.yaml) and putting it in a directory.

:::important
We are currently using special, non-CTCT accounts to access the Rise clusters. To access these clusters, you need an Azure account under the `@dykhoffmhotmail.onmicrosoft.com` domain. If you do not have one of these accounts, please reach out to [Matt Maynes](https://constantcontact.enterprise.slack.com/archives/D06GTSGDHE3) on Slack.
:::

Next, we can run these commands in that directory to setup authentication.

:::note
You will need the Azure CLI installed to run the next ste of commands. You can install it directly with brew using the following command.

```bash
brew update
brew install azure-cli
brew install Azure/kubelogin/kubelogin
```
:::

When you run the following commands, you will be asked to pick a subscription, select the following

```
Select subscription/Tenant:  9173e107-2425-4cab-bb85-af79e926065a  9173e107-2425-4cab-bb85-af79e926065a
```

```bash
login_to_azure() {
  az login --allow-no-subscriptions \
    --tenant 9173e107-2425-4cab-bb85-af79e926065a
}

update_kube_config() {
  default_kubeconfig=~/.kube/config
  default_kubeconfig_backup="${default_kubeconfig}-bak-$(date +%Y%m%d%H%M%S)"
  new_kube_config='kube-config.yaml'

  echo "creating backup on ${default_kubeconfig_backup}"
  cp "${default_kubeconfig}" "${default_kubeconfig_backup}" || true

  export KUBECONFIG=${new_kube_config}:${default_kubeconfig_backup}
  kubectl config view --flatten >"${default_kubeconfig}"

  kubectl config use-context ctct-qa-rise
  kubectl config set-context --current --namespace rise
}

login_to_azure
update_kube_config
```

With this authentication set up, you should have access to the following clusters.

```bash
kubectl config get-contexts
```

```txt
CURRENT   NAME               CLUSTER             AUTHINFO          NAMESPACE
          ctct-rise-prod     ctct-rise-prod      ctct-azure-user
*         ctct-rise-qa       ctct-rise-qa        ctct-azure-user   rise
          ctct-rise-stage    ctct-rise-stage     ctct-azure-user
          ctct-tools-prod    ctct-tools-prod     ctct-azure-user
          ctct-tools-qa      ctct-tools-qa       ctct-azure-user
          ctct-tools-stage   ctct-tools-stage    ctct-azure-user
```

:::warning
Production access is granted as part of this setup but must only be used for emergency purposes. Always ensure that you are pointed at the appropriate cluster before running a destructive command such as `kubectl delete` or `helm uninstall`.
:::

You may notice that there are `rise` and `tools` clusters for each tier `qa`, `stage`, and `prod`. The `rise` clusters are used for application runtimes, while the `tools` clusters are reserved for development tooling such as Jenkins and ArgoCD. Additionally, each tier is isolated from the other tiers so that connections and data are not transferred between the tiers.

## Next steps

Now you can run rise-adapter, rise-gateway and rise-ui by following the steps in their respective README files:

- [rise-ui](https://github.roving.com/rise/rise-ui/blob/main/README.md)
- [rise-gateway](https://github.roving.com/rise/rise-gateway/blob/main/README.md)
- [rise-adapter](https://github.roving.com/rise/rise-adapter/blob/main/README.md)

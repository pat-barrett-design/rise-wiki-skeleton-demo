---
title: Setup
sidebar_position: 2
---

All services in the [Rise project](https://github.roving.com/rise) run in Kubernetes as Docker containers. Most development activities can be performed locally according to the instructions in the README of the corresponding repository. However, in some cases you may need to access the remote deployments for testing or debugging.

## Setup

### Microsoft Entra groups

In order to access any of the shared infrastructure, you must be added to the Microsoft Entra group `aws-eks-dev-app-team`. You can request to be added to this group in the [#help-cloudteam](https://constantcontact.enterprise.slack.com/archives/C02A6R4BZLK) Slack channel.

:::tip
Do this first, as it may take up to 2 hours to sync.
:::

### OpenSSL Certificate Store vs MacOS System Keychain

MacOS manages its certificates using its own keychain system, and these certificates can be viewed by opening the `Keychain Access` application. Unfortunately, these certificates are not in-sync with those used by OpenSSL. OpenSSL has its own certificate store which does not integrate with MacOS's keychain certificate store. This can cause issues where despite having the required certificate authorities installed using `Keychain Access`, tools which use OpenSSL will fail to verify certificates which reference those certificate authorities.

To address this issue, install [osx-ca-certs](https://github.com/raggi/openssl-osx-ca), a tool which periodically syncs trusted certificates from MacOS's keychain to OpenSSL.

```sh
brew tap raggi/ale
brew install openssl-osx-ca
brew services start openssl-osx-ca
```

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

    ```json
    {
      "auths": {
        "artifactory.roving.com": {}
      },
      "credsStore": "osxkeychain", <--- fix this!
      "currentContext": "colima"
    }
    ```

  - For more details, see the [Confluence guide](https://ctct.atlassian.net/wiki/spaces/ProdDel/pages/11542823005/Replacing+Docker+Desktop+with+Lima+and+Colima)

  :::warning[Corporate Network Certificate Issues]
  If you're behind a corporate proxy/firewall that performs SSL inspection, you may encounter certificate verification errors when Docker tries to pull images:

  ```
  Get "https://registry.example.com/v2/...": tls: failed to verify certificate: x509: certificate signed by unknown authority
  ```

  **For Colima users on macOS:**

  1. Find the registry hostname in your error message (it's the domain after `https://` and before the first `/`), then extract the corporate CA certificate:

      ```shell
      REGISTRY_HOST="docker-images-prod.6aa30f8b08e16409b46e0173d6de2f56.r2.cloudflarestorage.com"
      openssl s_client -connect ${REGISTRY_HOST}:443 -showcerts < /dev/null 2>&1 | \
        sed -n '/BEGIN CERTIFICATE/,/END CERTIFICATE/p' | \
        tail -n +$(openssl s_client -connect ${REGISTRY_HOST}:443 -showcerts < /dev/null 2>&1 | \
        sed -n '/BEGIN CERTIFICATE/,/END CERTIFICATE/p' | grep -n 'BEGIN CERTIFICATE' | tail -1 | cut -d: -f1) \
        > /tmp/corporate-ca.crt
      ```

  2. Install the certificate in Colima VM:

      ```shell
      cat /tmp/corporate-ca.crt | colima ssh -- sudo tee /usr/local/share/ca-certificates/corporate-ca.crt
      colima ssh -- sudo update-ca-certificates
      colima ssh -- sudo systemctl restart docker
      ```

  3. Verify it works:

      ```shell
      docker pull python:3.11-bookworm
      ```

  **Note:** You'll need to repeat these steps if you recreate/delete your Colima VM.
  :::

- Install the following dependencies
    - [kubectl](https://kubernetes.io/docs/reference/kubectl/)
    - [helm](https://helm.sh/)
    - [azure-cli](https://learn.microsoft.com/en-us/cli/azure/)
    - [kube-login](https://azure.github.io/kubelogin/install.html)

  ```sh
  brew install kubectl helm azure-cli Azure/kubelogin/kubelogin
  ```


### EKS authentication

To access the Kubernetes clusters that Rise runs on, you need to first setup the required authentication commands.

Start by downloading [`kube-config.yaml`](/assets/kube-config.yaml) and putting it in a directory and run the following in the same directory.

```bash
update_kube_config() {
  default_kubeconfig=~/.kube/config
  default_kubeconfig_backup="${default_kubeconfig}-bak-$(date +%Y%m%d%H%M%S)"
  new_kube_config='kube-config.yaml'

  touch "${default_kubeconfig}"

  echo "creating backup of ${default_kubeconfig_backup}"
  cp "${default_kubeconfig}" "${default_kubeconfig_backup}"

  export KUBECONFIG=${new_kube_config}:${default_kubeconfig_backup}
  kubectl config view --flatten >"${default_kubeconfig}"

  kubectl config use-context ctct-rise-qa
  kubectl config set-context --current --namespace rise
}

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

Do a final test by running the following

```bash
kubectl get pods
```

This should launch your browser where you can use your `@constantcontact.com` email address to login via SSO. Note that the prompt to login will go through a Microsoft login flow, complete the flow to access the cluster.

:::warning
Production access is granted as part of this setup but must only be used for emergency purposes. Always ensure that you are pointed at the appropriate cluster before running a destructive command such as `kubectl delete` or `helm uninstall`.
:::

You may notice that there are `rise` and `tools` clusters for each tier `qa`, `stage`, and `prod`. The `rise` clusters are used for application runtimes, while the `tools` clusters are reserved for development tooling such as Jenkins and ArgoCD. Additionally, each tier is isolated from the other tiers so that connections and data are not transferred between the tiers.

## Next steps

Now you can run rise-adapter, rise-gateway and rise-ui by following the steps in their respective README files:

- [rise-ui](https://github.roving.com/rise/rise-ui/blob/main/README.md)
- [rise-gateway](https://github.roving.com/rise/rise-gateway/blob/main/README.md)
- [rise-adapter](https://github.roving.com/rise/rise-adapter/blob/main/README.md)

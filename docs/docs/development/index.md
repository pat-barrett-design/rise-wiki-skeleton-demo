---
title: Local Development
sidebar_class_name: hidden
pagination_next: null
pagination_prev: null
---

How to run [rise-ui](../rise-ui/index.md), [rise-gateway](../rise-gateway/index.md), and [rise-adapter](../rise-adapter/index.md) for local development.

## Setup

### Google Groups

You must be added to these groups:

- [aws-sso-provisioning@constantcontact.com](https://groups.google.com/a/constantcontact.com/g/aws-sso-provisioning)
- [aws-qed-team@constantcontact.com](https://groups.google.com/a/constantcontact.com/g/aws-qed-team)

Request access in the [#rise-dev](https://constantcontact.enterprise.slack.com/archives/C07N09S3KFS) Slack channel.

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

- [eksctl](https://eksctl.io/)

  ```
  brew tap weaveworks/tap
  brew install weaveworks/tap/eksctl
  ```

- [aws-sso-util](https://github.com/benkehoe/aws-sso-util)
- [helm](https://helm.sh/)
  ```
  brew install helm
  ```
- [kubectl](https://kubernetes.io/docs/reference/kubectl/)
  ```
  brew install kubectl
  ```

### AWS Auth

1. Add this to `~/.aws/config`

   ```shell
   [profile systemsteam-sso]
   sso_start_url = https://constantcontactsso.awsapps.com/start
   sso_region = us-east-1
   sso_account_id = 431055993173
   sso_role_name = QEDTeam
   region = us-east-1
   credential_process = aws-sso-util credential-process --profile systemsteam-sso

   [profile ctct-qa]
   role_arn=arn:aws:iam::381491917101:role/developer
   region=us-east-1
   source_profile=systemsteam-sso
   ```

2. Add the following to your shell profile `~/.zshrc`

   ```shell
   alias rise-login='aws-sso-util login --profile systemsteam-sso; \
           aws --profile ctct-qa ecr get-login-password --region us-east-1 \
           | docker login --username AWS --password-stdin 381491917101.dkr.ecr.us-east-1.amazonaws.com'
   ```

3. Run the following

   ```
   colima start

   rise-login

   eksctl utils write-kubeconfig --profile ctct-qa --cluster EKS-QA

   # You should replace the `rise-dev` namespace with a namespace you reserve for yourself.
   # See the canvas in the #rise-dev slack channel for available namespaces.
   kubectl config set-context --current --namespace=rise-dev
   ```

Now you can run rise-adapter, rise-gateway and rise-ui by following the steps in their respective README files:

- [rise-ui](https://github.roving.com/rise/rise-ui/blob/main/README.md)
- [rise-gateway](https://github.roving.com/rise/rise-gateway/blob/main/README.md)
- [rise-adapter](https://github.roving.com/rise/rise-adapter/blob/main/README.md)

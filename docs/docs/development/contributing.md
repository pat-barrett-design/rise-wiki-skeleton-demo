---
title: Contributing
sidebar_position: 1
---

Rise follows an [inner source](https://en.wikipedia.org/wiki/Inner_source) contribution model. Contributions are welcomed in all parts of the codebases!

## Etiquette

We allow and encourage code contributions to all parts of the Rise codebases. We expect certain processes to be followed in order to productively contribute to our collective product.

Before you start making changes to code that another team owns, it is courteous to make sure they are aware and generally agree with the change. They need to sign off on the change anyways and it will be much easier if they have the context of the change ahead of time so they can easily review and approve.

:::info
If someone invited you into their house and said "make yourself feel at home", you wouldn't start rearranging the furniture without asking first! 😉
:::

### Reviewing code

When you have completed a change and are ready to merge it into main, the code needs to be reviewed by a team that will ultimately own the longevity of the code. In order to manage code ownership, [codeowners](#codeowners) are automatically assigned as required approvers for code changes. You need to work with the owning team to get the approval to merge this code.

Pull requests are automatically posted in a Slack channel matching the repository it was created for. The name of the channel will follow the pattern of `rise-prs-<repo>`. For example [#rise-prs-ui](https://constantcontact.enterprise.slack.com/archives/C06UWMZ3MA8).

### Broken code

Despite our best intentions, sometimes broken code can make its way into main. If this happens, the default approach is to [revert](https://git-scm.com/docs/git-revert) this change. After being reverted, the broken change can be put up for code review again with necessary fixes.

## Codeowners

To ensure that the appropriate teams are informed of changes to the code that they maintain, [teams](https://github.roving.com/orgs/rise/teams) are allocated to parts of the codebases for approvals using codeowners files. This means that if you are to contribute to an area of code that say the User Intent team owns, you will need approval from someone on that team in order to merge that change.

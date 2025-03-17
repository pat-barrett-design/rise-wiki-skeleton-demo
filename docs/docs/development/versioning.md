---
title: Versioning
sidebar_position: 3
---

Rise follows [semantic versioning](https://semver.org/spec/v2.0.0-rc.1.html) using release candidates. Releases are generally cut from the `main` development branch unless a patch is required. Patches are typically cut from special release branches to avoid having unexpected changes leak into the build.

While general development is progressing, release candidates are built using the next expected release version as the semantic base and incrementing the release candidate number for each build.

![Release candidates](/img/overview/release-candidates.png)

When a stable build is ready with all required functionality, a release tag is created by re-tagging the stable release candidate.

:::tip
Releases should be a re-tag of a tested stable release candidate instead of a rebuild. This ensures that the executable that was tested is the one that gets deployed and no dependencies slip during the build process.
:::

After a release is created, main should continue to progress with new commits and new versions. In general, the next release should be a minor version bump unless a breaking change is planned.

![Versioning main](/img/overview/versioning-main.png)

In the event a patch is required on a stable version without releasing any of the features that are actively being developed a release branch should be created from the last release tag. Release branches must follow the format of `release/<major>.<minor>`. These branches should be treated like `main` with extra precautions that this branch is intended for surgical patch fixes only.

![Release branches](/img/overview/release-branches.png)

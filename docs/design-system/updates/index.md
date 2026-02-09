---
title: System Updates
---

## Overview

This page highlights consumer-relevant updates to the design system libraries (`ui-core` and `ui-extended`) as they land in the monorepo. Updates are organized by pull request, with individual entries for each affected component. Each entry includes a brief summary, a risk assessment, and links to supporting documentation where applicable.

## February 2026

<PullRequestSummary title="Update Stepper API and internals" pr={4072} />

<ChangeSummary scope="Stepper" risk="high" docs="components/stepper">
  - Rename `items` prop to `steps`
  - Within `StepItem` type (formerly `StepContentItem`):
    - Rename `step` to `indicator`
    - Make `indicator` and `color` optional
    - Default indicator to array index position if `indicator` is not provided for a step
</ChangeSummary>

---

<PullRequestSummary title="Add `axis` prop to Carousel component" pr={4014} />

<ChangeSummary scope="Carousel" risk="low" docs="components/carousel" change="Add new `axis` prop to allow for horizontal or vertical layout of carousel" />

---

<PullRequestSummary title="Add loading state and custom icons to Stepper" pr={4037} />

<ChangeSummary scope="Stepper" risk="low" docs="components/stepper">
  - Add `isLoading` prop to `StepContentItem` type
  - Allow rendering of custom icon components for step indicator
</ChangeSummary>

## January 2026

<PullRequestSummary title="Refactor for clarity and structure" pr={4003} />

<ChangeSummary scope="Callouts" risk="high" docs="components/callouts">
  - Update `CalloutItem` API for clarity
  - Add responsive rendering of items in `Callouts`
  - Add semantic structure to callout items
</ChangeSummary>

---

<PullRequestSummary title="Create tags on `onBlur` event" pr={3965} />

<ChangeSummary scope="TagInput" change="Create tags when `onBlur` event fires on `TagInput`" risk="low" docs="components/taginput" />

---

<PullRequestSummary title="Rename boolean prop" pr={3943} />

<ChangeSummary scope="GridGalleryItemContent" change="Rename `indicatorOutline` to `hasIndicatorOutline`" risk="high" docs="components/gridgallery" />

---

<PullRequestSummary title="Add responsive positioning of indicator" pr={3947} />

<ChangeSummary scope="GridGalleryItemContent" change="Add `r-@container` class" risk="medium" docs="components/gridgallery" />

---

<PullRequestSummary title="Introduce i18n" pr={3728} />

<ChangeSummary scope="PerformanceChart" change="Export `PerformanceChartTooltipField` and `PerformanceChartTooltipProps`" risk="low" />

<ChangeSummary scope="Stepper" change="Export `StepperProps`" risk="low" />

---

<PullRequestSummary title="Limit copying into a single target account" pr={3849} />

<ChangeSummary scope="DataTable" change="Add `enableMultiRowSelection` prop" risk="low" docs="components/datatable" />

---

<PullRequestSummary title="Hub design fixes" pr={3848} />

<ChangeSummary scope="Callouts" change="Revise styling" risk="low" />

---

<PullRequestSummary title="Various improvements to mweb contact list selection process" pr={3855} />

<ChangeSummary scope="GridGallery" risk="low" docs="components/gridgallery">
  - Add `hasOutline` prop to `GridGalleryIndicator`
  - Add `indicatorOutline` prop to `GridGalleryItemContent`
</ChangeSummary>

---

<PullRequestSummary title="Add option to show value/trend only" pr={3854} />

<ChangeSummary scope="MetricCard" risk="low" docs="components/metriccard">
  - Add `changeDisplay` prop to `MetricValue`
  - Don't show currency value as blue if it's not actionable
</ChangeSummary>

---

<PullRequestSummary title="Update `r-ai-gradient-border` style" pr={3831} />

<ChangeSummary scope="rds.css" risk="low">
  - Add new `--ai-border-to` theme variable
  - Add support for `input` and `textarea`
</ChangeSummary>

---

<PullRequestSummary title="Add Button loading state" pr={3742} />

<ChangeSummary scope="Button" change="Add new `isLoading` prop" risk="low" docs="components/button" />

---

<PullRequestSummary title="Allow mouse scrolling in TagBox" pr={3795} />

<ChangeSummary scope="TagBox" change="Enable mouse scrolling within `TagBox`" risk="medium" docs="components/tagbox" />

---

<PullRequestSummary title="Update contact fields and combobox" pr={3829} />

<ChangeSummary scope="Combobox" change="Add new `hasError` and `ref` props" risk="low" docs="components/combobox" />

---

<PullRequestSummary title="Remove `hello-pangea/dnd`" pr={3813} />

<ChangeSummary scope="DraggableList" change="Migrate to `dnd-kit` and introduce new API contract" risk="high" docs="components/draggablelist" />

---

<PullRequestSummary title="Dashboard Experiment Campaign List" pr={3744} />

<ChangeSummary scope="SheetContent" change="Update to accept and forward generic `style` while preserving theme vars" risk="low" docs="components/sheet" />

---

<PullRequestSummary title="Add `PerformanceChart`" pr={3664} />

<ChangeSummary scope="PerformanceChart" change="Add new `PerformanceChart` component to `ui-extended` library" risk="low" />

---

<PullRequestSummary title="Misc UX updates" pr={3719} />

<ChangeSummary scope="rds.css" change="Update `--top-nav-height` value to be responsive" risk="medium" />

---

<PullRequestSummary title="Add `hideTidioChat` to AI Assistant" pr={3551} />

<ChangeSummary scope="useTidioChatVisibility.ts" change="Harden handling of delayed API readiness" risk="low" />
